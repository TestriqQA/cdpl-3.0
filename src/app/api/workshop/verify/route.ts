import { NextResponse } from 'next/server';
import { z } from 'zod';
import { BOOKED_COOKIE, BOOKED_COOKIE_MAX_AGE, signBookedToken, verifyPaymentSignature } from '@/lib/landing-pages/razorpay';

const VerifySchema = z.object({
    razorpay_order_id: z.string().min(1).max(60),
    razorpay_payment_id: z.string().min(1).max(60),
    razorpay_signature: z.string().min(1).max(200),
});

/**
 * Confirms the checkout handler's result so the browser can show the thank-you page.
 * Fulfilment (sheet, CRM, email, Purchase via CAPI) happens in the webhook, which
 * still runs if the visitor closes the tab before this call.
 */
export async function POST(request: Request) {
    const parsed = VerifySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;
    const ok = verifyPaymentSignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    const response = NextResponse.json({ ok }, { status: ok ? 200 : 400 });
    const token = ok ? signBookedToken(razorpay_order_id) : null;
    if (token) {
        response.cookies.set(BOOKED_COOKIE, token, {
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            path: '/workshop',
            maxAge: BOOKED_COOKIE_MAX_AGE,
        });
    }
    return response;
}
