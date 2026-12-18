import { NextResponse, after } from 'next/server';
import { z } from 'zod';
import { WORKSHOP_PRICE_RUPEES, WORKSHOP_SLOT_OPTIONS, getWorkshopPage } from '@/data/landing-pages';
import { normalizeIndianMobile } from '@/lib/landing-pages/phone';
import { validateEmail, validateFullName } from '@/lib/form-validation';
import { createRazorpayOrder, note, razorpayConfigured } from '@/lib/landing-pages/razorpay';
import { sendCapiEvent } from '@/lib/landing-pages/meta-capi';
import { pushLeadToTeleCRM } from '@/lib/telecrm';
import { ga4ServerConfigured, packGaIds } from '@/lib/landing-pages/ga4';

const text = (max: number) => z.string().trim().max(max).optional().default('');

const OrderSchema = z.object({
    page_slug: z.string().max(60),
    workshop_track: z.string().max(60),
    slot_preference: z.string().max(60).optional(),
    full_name: z.string().trim().min(2).max(60),
    whatsapp_number: z.string().max(20),
    email: z.string().trim().max(100),
    event_id: z.string().min(8).max(80),
    event_source_url: text(2000),
    website: text(200),
    utm_source: text(200),
    utm_medium: text(200),
    utm_campaign: text(200),
    utm_content: text(200),
    landing_page_url: text(2000),
    _fbc: text(600),
    _fbp: text(200),
    ga_client_id: text(100),
    ga_session_id: text(40),
});

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
    }

    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    const data = parsed.data;
    if (data.website) return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });

    const workshop = getWorkshopPage(data.workshop_track);
    const slot = WORKSHOP_SLOT_OPTIONS.find((o) => o.value === data.slot_preference)?.label;
    const phone = normalizeIndianMobile(data.whatsapp_number);
    if (!workshop || !phone || validateFullName(data.full_name) || validateEmail(data.email)) {
        return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    }

    if (!razorpayConfigured()) {
        console.error('Razorpay keys missing. Cannot create workshop order.');
        return NextResponse.json({ message: 'Online payment is not available right now.' }, { status: 503 });
    }

    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '';
    const userAgent = request.headers.get('user-agent') || '';

    let order;
    try {
        order = await createRazorpayOrder({
            amountPaise: WORKSHOP_PRICE_RUPEES * 100,
            receipt: `ws-${workshop.slug}-${Date.now()}`.slice(0, 40),
            notes: {
                full_name: note(data.full_name),
                whatsapp_number: phone,
                email: note(data.email),
                workshop_track: workshop.slug,
                ga: note(packGaIds(data.ga_client_id, data.ga_session_id)),
                page_slug: note(data.page_slug),
                utm_source: note(data.utm_source),
                utm_medium: note(data.utm_medium),
                utm_campaign: note(data.utm_campaign),
                utm_content: note(data.utm_content),
                landing_page_url: note(data.landing_page_url || data.event_source_url),
                fbc: note(data._fbc),
                fbp: note(data._fbp),
                client_ip: note(clientIp),
                user_agent: note(userAgent),
            },
        });
    } catch (error) {
        console.error('Workshop order failed', error);
        return NextResponse.json({ message: "We couldn't start the payment. Please try again." }, { status: 502 });
    }

    after(async () => {
        await Promise.allSettled([
            sendCapiEvent({
                eventName: 'InitiateCheckout',
                eventId: data.event_id,
                eventSourceUrl: data.event_source_url,
                phone,
                email: data.email,
                fullName: data.full_name,
                fbc: data._fbc,
                fbp: data._fbp,
                clientIp,
                userAgent,
                customData: { value: WORKSHOP_PRICE_RUPEES, currency: 'INR', content_name: `${workshop.trackName} Workshop` },
            }),
            pushLeadToTeleCRM({
                fullName: data.full_name,
                email: data.email,
                phone,
                source: `Workshop checkout - ${workshop.trackName}${slot ? ` - ${slot}` : ''}`,
                extra: {
                    lead_type: 'Workshop',
                    workshop_topic: workshop.trackName,
                    payment_status: 'Checkout started',
                    payment_amount: String(WORKSHOP_PRICE_RUPEES),
                    order_id: order.id,
                    page_slug: data.page_slug,
                    landing_page_url: data.landing_page_url || data.event_source_url,
                    utm_source: data.utm_source,
                    utm_medium: data.utm_medium,
                    utm_campaign: data.utm_campaign,
                    utm_content: data.utm_content,
                },
            }),
        ]);
    });

    return NextResponse.json({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
        gaServerPurchase: ga4ServerConfigured() && Boolean(data.ga_client_id),
    });
}
