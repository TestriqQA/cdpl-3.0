import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getWorkshopPage } from '@/data/landing-pages';
import {
    BOOKED_COOKIE,
    BOOKED_COOKIE_OPTIONS,
    fetchCapturedPaymentId,
    fetchRazorpayOrder,
    signBookedToken,
} from '@/lib/landing-pages/razorpay';

const StatusSchema = z.object({
    order_id: z.string().regex(/^order_[A-Za-z0-9]+$/).max(60),
});

/**
 * Lets the checkout page finish a booking when the visitor comes back from a UPI app
 * and the Razorpay window never reported the payment (tab reloaded, app did not return).
 */
export async function POST(request: Request) {
    const parsed = StatusSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ paid: false }, { status: 400 });

    const order = await fetchRazorpayOrder(parsed.data.order_id);
    const track = order?.notes?.workshop_track;
    if (!order || order.status !== 'paid' || !track || !getWorkshopPage(track)) {
        return NextResponse.json({ paid: false });
    }

    const response = NextResponse.json({ paid: true, track, paymentId: await fetchCapturedPaymentId(order.id) });
    const token = signBookedToken(order.id);
    if (token) response.cookies.set(BOOKED_COOKIE, token, BOOKED_COOKIE_OPTIONS);
    return response;
}
