import { NextResponse, after } from 'next/server';
import { sendMail } from '@/lib/mailer';
import { WORKSHOP_PRICE_RUPEES, getWorkshopPage, type WorkshopPage } from '@/data/landing-pages';
import { sendGa4Purchase, unpackGaIds } from '@/lib/landing-pages/ga4';
import { fetchRazorpayOrder, verifyWebhookSignature } from '@/lib/landing-pages/razorpay';
import { sendCapiEvent } from '@/lib/landing-pages/meta-capi';
import { appendWorkshopPaymentToSheet, workshopPaymentRecorded, type WorkshopPaymentRow } from '@/lib/google-sheets';
import { pushLeadToTeleCRM, type TeleCRMExtraFields } from '@/lib/telecrm';
import { getTemplatedEmail } from '@/lib/email-utils';

type Notes = Record<string, string>;

interface PaymentEntity {
    id: string;
    amount: number;
    method?: string;
    order_id?: string;
    error_code?: string;
    error_description?: string;
    error_reason?: string;
    error_step?: string;
}

interface RazorpayEvent {
    event: string;
    payload?: {
        payment?: { entity?: PaymentEntity };
        order?: { entity?: { id: string; amount_paid: number; notes?: Notes } };
        dispute?: {
            entity?: { id: string; amount: number; reason_code?: string; reason_description?: string; respond_by?: number; phase?: string };
        };
    };
}

const now = () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

const SUPPORT_EMAIL = 'contact@cinutedigital.com';

const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

function sheetRow(input: {
    status: string;
    orderId: string;
    payment: PaymentEntity;
    amountInr: number;
    workshop: WorkshopPage;
    notes: Notes;
    details?: string;
}): Partial<WorkshopPaymentRow> {
    const { notes } = input;
    return {
        paid_at: now(),
        status: input.status,
        order_id: input.orderId,
        payment_id: input.payment.id,
        amount_inr: String(input.amountInr),
        method: input.payment.method || '',
        workshop_track: input.workshop.trackName,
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
        details: input.details || '',
    };
}

function crmFields(
    row: Partial<WorkshopPaymentRow>,
    payment_status: TeleCRMExtraFields['payment_status'],
): TeleCRMExtraFields {
    return {
        lead_type: 'Workshop',
        workshop_topic: row.workshop_track,
        payment_status,
        payment_amount: row.amount_inr,
        payment_method: row.method,
        payment_id: row.payment_id,
        order_id: row.order_id,
        payment_date: payment_status === 'Paid' ? row.paid_at : '',
        payment_failure_reason: row.details,
        page_slug: row.page_slug,
        // Razorpay notes cut long URLs at 250 characters; checkout already saved the full one.
        landing_page_url: (row.landing_page_url || '').length < 250 ? row.landing_page_url : '',
        utm_source: row.utm_source,
        utm_medium: row.utm_medium,
        utm_campaign: row.utm_campaign,
        utm_content: row.utm_content,
    };
}

/**
 * Razorpay calls this for every account event ticked in its dashboard. Handled: order.paid,
 * payment.failed and payment.dispute.created, for workshop orders only (the ISTQB flow may share
 * the account). Anything else gets a 200 and is ignored. Work runs after the reply, so Razorpay's
 * few-second timeout never triggers a retry; retries that do arrive are skipped by the sheet check.
 */
export async function POST(request: Request) {
    const rawBody = await request.text();
    const signature = request.headers.get('x-razorpay-signature') || '';
    if (!verifyWebhookSignature(rawBody, signature)) {
        return NextResponse.json({ ok: false }, { status: 400 });
    }

    let event: RazorpayEvent;
    try {
        event = JSON.parse(rawBody);
    } catch {
        return NextResponse.json({ ok: false }, { status: 400 });
    }

    if (event.event === 'order.paid') after(() => handleOrderPaid(event));
    else if (event.event === 'payment.failed') after(() => handlePaymentFailed(event));
    else if (event.event === 'payment.dispute.created') after(() => handleDispute(event));

    return NextResponse.json({ ok: true });
}

async function handleOrderPaid(event: RazorpayEvent) {
    const payment = event.payload?.payment?.entity;
    const order = event.payload?.order?.entity;
    const notes = order?.notes || {};
    const workshop = getWorkshopPage(notes.workshop_track || '');
    if (!payment || !order || !workshop) return;

    if (await workshopPaymentRecorded('299_paid', order.id)) {
        console.log('Razorpay order.paid already recorded, skipping', order.id);
        return;
    }

    const amountInr = order.amount_paid / 100;
    const row = sheetRow({ status: '299_paid', orderId: order.id, payment, amountInr, workshop, notes });
    const [sheet] = await Promise.allSettled([
        appendWorkshopPaymentToSheet(row),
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
            transactionId: payment.id,
            value: amountInr || WORKSHOP_PRICE_RUPEES,
            itemId: workshop.slug,
            itemName: `${workshop.trackName} Workshop`,
        }),
        pushLeadToTeleCRM({
            fullName: notes.full_name || '',
            email: notes.email,
            phone: notes.whatsapp_number || '',
            source: `Workshop 299_paid - ${workshop.trackName}`,
            extra: crmFields(row, 'Paid'),
        }),
        sendBookingConfirmation({ notes, workshop, paymentId: payment.id, amountInr }),
    ]);

    const sheetSaved = sheet.status === 'fulfilled' && sheet.value;
    await notifyAdmin({
        subject: `[WORKSHOP PAID] ${notes.full_name} - ${workshop.trackName}`,
        type: 'Workshop Payment',
        status: '299_paid',
        notes,
        workshop,
        lines: [
            `Paid: ₹${amountInr}`,
            `Razorpay order: ${order.id}`,
            `Razorpay payment: ${payment.id}`,
            campaignLine(notes),
            sheetSaved ? '' : 'NOTE: this payment could not be written to the Workshop Payments sheet.',
        ],
    }).catch((error) => console.error('Workshop payment email failed', error));
}

/** A failed attempt is a warm lead: record it once per order so sales can follow up, unless the order was paid after all. */
async function handlePaymentFailed(event: RazorpayEvent) {
    const payment = event.payload?.payment?.entity;
    if (!payment?.order_id) return;

    const order = await fetchRazorpayOrder(payment.order_id);
    const notes = order?.notes || {};
    const workshop = getWorkshopPage(notes.workshop_track || '');
    if (!order || !workshop || order.status === 'paid') return;
    if (await workshopPaymentRecorded('payment_failed', order.id)) return;

    const reason = [payment.error_description, payment.error_reason && `(${payment.error_reason})`].filter(Boolean).join(' ');
    const row = sheetRow({
        status: 'payment_failed',
        orderId: order.id,
        payment,
        amountInr: payment.amount / 100,
        workshop,
        notes,
        details: reason,
    });
    await Promise.allSettled([
        appendWorkshopPaymentToSheet(row),
        pushLeadToTeleCRM({
            fullName: notes.full_name || '',
            email: notes.email,
            phone: notes.whatsapp_number || '',
            source: `Workshop payment failed - ${workshop.trackName}`,
            extra: crmFields(row, 'Failed'),
        }),
    ]);
}

/** Chargebacks have a response deadline; missing it loses the money, so the team gets an email straight away. */
async function handleDispute(event: RazorpayEvent) {
    const dispute = event.payload?.dispute?.entity;
    const payment = event.payload?.payment?.entity;
    if (!dispute || !payment?.order_id) return;

    const order = await fetchRazorpayOrder(payment.order_id);
    const notes = order?.notes || {};
    const workshop = getWorkshopPage(notes.workshop_track || '');
    if (!order || !workshop) return;
    if (await workshopPaymentRecorded('dispute', payment.id)) return;

    const respondBy = dispute.respond_by
        ? new Date(dispute.respond_by * 1000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
        : 'see the Razorpay dashboard';
    const reason = dispute.reason_description || dispute.reason_code || 'not given';

    const [sheet] = await Promise.allSettled([
        appendWorkshopPaymentToSheet(
            sheetRow({
                status: 'dispute',
                orderId: order.id,
                payment,
                amountInr: dispute.amount / 100,
                workshop,
                notes,
                details: `Dispute ${dispute.id}: ${reason}. Respond by ${respondBy}`,
            }),
        ),
    ]);

    await notifyAdmin({
        subject: `[PAYMENT DISPUTE] Respond by ${respondBy} - ${notes.full_name} - ${workshop.trackName}`,
        type: 'Payment Dispute',
        status: 'dispute',
        notes,
        workshop,
        lines: [
            `A buyer has disputed this workshop payment with their bank. Respond in the Razorpay dashboard (Disputes) before ${respondBy}, or the amount is lost.`,
            `Disputed amount: ₹${dispute.amount / 100}`,
            `Reason: ${reason}`,
            `Dispute ID: ${dispute.id}`,
            `Razorpay order: ${order.id}`,
            `Razorpay payment: ${payment.id}`,
            sheet.status === 'fulfilled' && sheet.value ? '' : 'NOTE: this dispute could not be written to the Workshop Payments sheet.',
        ],
    }).catch((error) => console.error('Dispute email failed', error));
}

const campaignLine = (notes: Notes) =>
    `Campaign: ${[notes.utm_source, notes.utm_campaign, notes.utm_content].filter(Boolean).join(' / ') || '(no UTM)'}`;

/** Tells the payer the seat is booked, even if they never got back to the site from their UPI app. */
async function sendBookingConfirmation(input: { notes: Notes; workshop: WorkshopPage; paymentId: string; amountInr: number }) {
    const to = input.notes.email;
    if (!to) return;
    const name = escapeHtml(input.notes.full_name || 'there');
    const workshopName = escapeHtml(`${input.workshop.trackName} workshop`);
    const rows: Array<[string, string]> = [
        ['Workshop', workshopName],
        ['Amount paid', `₹${input.amountInr}`],
        ['Payment ID', escapeHtml(input.paymentId)],
    ];
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">
<p>Hi ${name},</p>
<p><strong>Your seat is booked.</strong> We have received your payment for the ${workshopName}.</p>
<table style="border-collapse:collapse;margin:16px 0">${rows
        .map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#64748b">${label}</td><td style="padding:4px 0;font-weight:bold">${value}</td></tr>`)
        .join('')}</table>
<p>Our team will contact you on your WhatsApp number or email with the next steps.</p>
<p>Something doesn't look right? Email us at <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a> with your payment ID.</p>
<p>Cinute Digital</p>
</div>`;
    await sendMail({
        from: process.env.SMTP_FROM_EMAIL,
        to,
        replyTo: SUPPORT_EMAIL,
        subject: `Your seat is booked: ${input.workshop.trackName} workshop`,
        html,
    });
}

async function notifyAdmin(input: {
    subject: string;
    type: string;
    status: string;
    notes: Notes;
    workshop: WorkshopPage;
    lines: string[];
}) {
    const to = process.env.ADMIN_EMAIL;
    if (!to || !process.env.SMTP_HOST) return;

    const { notes, workshop } = input;
    const html = await getTemplatedEmail('admin-notification.html', {
        fullName: notes.full_name || '',
        email: notes.email || '',
        phone: notes.whatsapp_number || '',
        source: `Workshop - ${workshop.trackName}`,
        type: input.type,
        interest: `${workshop.trackName} Workshop`,
        timeline: notes.slot_preference || '',
        currentStatus: input.status,
        message: input.lines.filter(Boolean).join('\n'),
        year: String(new Date().getFullYear()),
    });

    await sendMail({
        from: process.env.SMTP_FROM_EMAIL,
        to,
        cc: process.env.CC_EMAIL || undefined,
        subject: input.subject,
        html,
    });
}
