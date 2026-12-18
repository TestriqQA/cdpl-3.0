import { NextResponse, type NextRequest } from 'next/server';
import { WORKSHOP_PAGES, WORKSHOP_PRICE_RUPEES, getWorkshopPage } from '@/data/landing-pages';
import { BOOKED_COOKIE, BOOKED_COOKIE_OPTIONS, fetchRazorpayOrder, signBookedToken, verifyPaymentSignature } from '@/lib/landing-pages/razorpay';

const FALLBACK_TRACK = Object.keys(WORKSHOP_PAGES)[0];

/**
 * Razorpay redirect mode (used in Instagram/Facebook in-app browsers, where the in-page handler
 * often never runs). Razorpay POSTs the result here as a form. A verified payment goes to the
 * booked page; anything else goes back to the checkout. The webhook still does the fulfilment.
 */
export async function POST(request: NextRequest) {
    const form = await request.formData().catch(() => null);
    const field = (name: string) => {
        const value = form?.get(name);
        return typeof value === 'string' ? value : '';
    };
    const orderId = field('razorpay_order_id');
    const paymentId = field('razorpay_payment_id');
    const signature = field('razorpay_signature');

    let track = request.nextUrl.searchParams.get('track') || '';
    const verified = Boolean(orderId && paymentId && signature) && verifyPaymentSignature(orderId, paymentId, signature);
    if (verified && !getWorkshopPage(track)) {
        track = (await fetchRazorpayOrder(orderId))?.notes?.workshop_track || '';
    }
    if (!getWorkshopPage(track)) track = FALLBACK_TRACK;

    if (!verified) {
        if (orderId || field('error[code]')) console.log('Workshop redirect payment not verified', orderId, field('error[code]'), field('error[reason]'));
        return NextResponse.redirect(new URL(`/workshop/${track}?step=payment-failed#workshop-checkout`, request.url), 303);
    }

    const query = new URLSearchParams({ payment_id: paymentId, price: String(WORKSHOP_PRICE_RUPEES) });
    const response = NextResponse.redirect(new URL(`/workshop/${track}/booked?${query}`, request.url), 303);
    const token = signBookedToken(orderId);
    if (token) response.cookies.set(BOOKED_COOKIE, token, BOOKED_COOKIE_OPTIONS);
    return response;
}

export function GET(request: NextRequest) {
    const track = request.nextUrl.searchParams.get('track') || '';
    return NextResponse.redirect(new URL(`/workshop/${getWorkshopPage(track) ? track : FALLBACK_TRACK}`, request.url), 303);
}
