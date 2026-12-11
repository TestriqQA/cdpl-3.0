import { NextResponse, after } from 'next/server';
import nodemailer from 'nodemailer';
import { WORKSHOP_PRICE_RUPEES, getWorkshopPage } from '@/data/landing-pages';
import { sendGa4Purchase, unpackGaIds } from '@/lib/landing-pages/ga4';
import { verifyWebhookSignature } from '@/lib/landing-pages/razorpay';
import { sendCapiEvent } from '@/lib/landing-pages/meta-capi';
import { appendWorkshopPaymentToSheet } from '@/lib/google-sheets';
import { pushLeadToTeleCRM } from '@/lib/telecrm';
import { getTemplatedEmail } from '@/lib/email-utils';

interface OrderPaidEvent {
    event: string;
    payload?: {
        payment?: { entity?: { id: string; amount: number; method?: string; order_id: string } };
        order?: { entity?: { id: string; amount_paid: number; notes?: Record<string, string> } };
    };
}

export async function POST(request: Request) {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature') || '';
    if (!verifyWebhookSignature(rawBody, signature)) {
        return NextResponse.json({ ok: false }, { status: 400 });
    }

    let event: OrderPaidEvent;
    try {
        event = JSON.parse(rawBody);
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 });
    }

    if (event.event !== 'order.paid') return NextResponse.json({ ok: true });

    const payment = event.payload?.payment?.entity;
    const order = event.payload?.order?.entity;
    const notes = order?.notes || {};
    const workshop = getWorkshopPage(notes.workshop_track || '');
    if (!payment || !order || !workshop) {
        console.error('Razorpay order.paid without workshop notes', order?.id);
        return NextResponse.json({ ok: true });
    }

    const amountInr = order.amount_paid / 100;
    const paidAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    after(async () => {
        const [sheet] = await Promise.allSettled([
            appendWorkshopPaymentToSheet({
                paid_at: paidAt,
                status: '299_paid',
                order_id: order.id,
                payment_id: payment.id,
                amount_inr: String(amountInr),
                method: payment.method || '',
                workshop_track: workshop.trackName,
                slot_preference: notes.slot_preference || '',
                full_name: notes.full_name || '',
                whatsapp_number: notes.whatsapp_number || '',
                email: notes.email || '',
                page_slug: notes.page_slug || '',
                utm_source: notes.utm_source || '',
                utm_medium: notes.utm_medium || '',
                utm_campaign: notes.utm_campaign || '',
                utm_content: notes.utm_content || '',
                landing_page_url: notes.landing_page_url || '',
            }),
            sendCapiEvent({
                eventName: 'Purchase',
                eventId: `purchase-${order.id}`,
                eventSourceUrl: notes.landing_page_url,
                phone: notes.whatsapp_number,
                email: notes.email,
                fullName: notes.full_name,
                fbc: notes.fbc,
                fbp: notes.fbp,
                clientIp: notes.client_ip,
                userAgent: notes.user_agent,
                customData: { value: amountInr || WORKSHOP_PRICE_RUPEES, currency: 'INR', content_name: `${workshop.trackName} Workshop` },
            }),
            sendGa4Purchase({
                ...unpackGaIds(notes.ga),
                transactionId: order.id,
                value: amountInr || WORKSHOP_PRICE_RUPEES,
                itemId: workshop.slug,
                itemName: `${workshop.trackName} Workshop`,
            }),
            pushLeadToTeleCRM({
                fullName: notes.full_name || '',
                email: notes.email,
                phone: notes.whatsapp_number || '',
                source: `Workshop 299_paid - ${workshop.trackName}${notes.slot_preference ? ` - ${notes.slot_preference}` : ''}`,
            }),
        ]);
        const sheetSaved = sheet.status === 'fulfilled' && sheet.value;
        await notifyAdmin({ notes, trackName: workshop.trackName, amountInr, orderId: order.id, paymentId: payment.id, sheetSaved }).catch(
            (error) => console.error('Workshop payment email failed', error),
        );
    });

    return NextResponse.json({ ok: true });
}

async function notifyAdmin(input: {
    notes: Record<string, string>;
    trackName: string;
    amountInr: number;
    orderId: string;
    paymentId: string;
    sheetSaved: boolean;
}) {
    const to = process.env.ADMIN_EMAIL;
    if (!to || !process.env.SMTP_HOST) return;

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    });

    const { notes } = input;
    const message = [
        `Paid: ₹${input.amountInr}`,
        `Razorpay order: ${input.orderId}`,
        `Razorpay payment: ${input.paymentId}`,
        `Campaign: ${[notes.utm_source, notes.utm_campaign, notes.utm_content].filter(Boolean).join(' / ') || '(no UTM)'}`,
        input.sheetSaved ? '' : 'NOTE: this payment could not be written to the Workshop Payments sheet.',
    ]
        .filter(Boolean)
        .join('\n');

    const html = await getTemplatedEmail('admin-notification.html', {
        fullName: notes.full_name || '',
        email: notes.email || '',
        phone: notes.whatsapp_number || '',
        source: `Workshop - ${input.trackName}`,
        type: 'Workshop Payment',
        interest: `${input.trackName} Workshop`,
        timeline: notes.slot_preference || '',
        currentStatus: '299_paid',
        message,
        year: String(new Date().getFullYear()),
    });

    await transporter.sendMail({
        from: process.env.SMTP_FROM_EMAIL,
        to,
        cc: process.env.CC_EMAIL || undefined,
        subject: `[WORKSHOP PAID] ${notes.full_name} - ${input.trackName}`,
        html,
    });
}
