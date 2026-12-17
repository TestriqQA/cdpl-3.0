import { createHmac, timingSafeEqual } from 'crypto';

const API = 'https://api.razorpay.com/v1';

export function razorpayConfigured(): boolean {
    return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export interface RazorpayOrder {
    id: string;
    amount: number;
    currency: string;
    receipt: string;
    status: string;
    notes: Record<string, string>;
}

export async function createRazorpayOrder(input: {
    amountPaise: number;
    receipt: string;
    notes: Record<string, string>;
}): Promise<RazorpayOrder> {
    const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
    const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
        body: JSON.stringify({
            amount: input.amountPaise,
            currency: 'INR',
            receipt: input.receipt,
            notes: input.notes,
        }),
    });
    if (!res.ok) throw new Error(`Razorpay order failed: ${res.status} ${await res.text()}`);
    return res.json();
}

/** Order lookup, used by webhooks whose payload carries the payment but not the order's notes. */
export async function fetchRazorpayOrder(orderId: string): Promise<RazorpayOrder | null> {
    if (!orderId || !razorpayConfigured()) return null;
    const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
    try {
        const res = await fetch(`${API}/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: `Basic ${auth}` } });
        if (!res.ok) {
            console.error('Razorpay order lookup failed', orderId, res.status);
            return null;
        }
        return res.json();
    } catch (error) {
        console.error('Razorpay order lookup failed', orderId, error);
        return null;
    }
}

/** ID of the captured payment on an order, if any. */
export async function fetchCapturedPaymentId(orderId: string): Promise<string | null> {
    if (!orderId || !razorpayConfigured()) return null;
    const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
    try {
        const res = await fetch(`${API}/orders/${encodeURIComponent(orderId)}/payments`, { headers: { Authorization: `Basic ${auth}` } });
        if (!res.ok) return null;
        const body: { items?: Array<{ id: string; status: string }> } = await res.json();
        return body.items?.find((p) => p.status === 'captured')?.id ?? null;
    } catch {
        return null;
    }
}

function safeEqualHex(expected: string, received: string): boolean {
    const a = Buffer.from(expected, 'utf8');
    const b = Buffer.from(received, 'utf8');
    return a.length === b.length && timingSafeEqual(a, b);
}

/** Checkout handler signature: HMAC-SHA256 of "order_id|payment_id" with the key secret. */
export function verifyPaymentSignature(orderId: string, paymentId: string, signature: string): boolean {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) return false;
    const expected = createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
    return safeEqualHex(expected, signature);
}

export const BOOKED_COOKIE = 'cdpl_ws_booked';
export const BOOKED_COOKIE_MAX_AGE = 60 * 60;
export const BOOKED_COOKIE_OPTIONS = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/workshop',
    maxAge: BOOKED_COOKIE_MAX_AGE,
} as const;

function bookedSignature(payload: string, secret: string): string {
    return createHmac('sha256', secret).update(`booked|${payload}`).digest('hex');
}

/** Short-lived proof that this browser just completed a verified payment; gates the booked page. */
export function signBookedToken(orderId: string): string | null {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) return null;
    const payload = `${orderId}.${Math.floor(Date.now() / 1000) + BOOKED_COOKIE_MAX_AGE}`;
    return `${payload}.${bookedSignature(payload, secret)}`;
}

export function verifyBookedToken(token: string | undefined): boolean {
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret || !token) return false;
    const [orderId, expires, signature] = token.split('.');
    if (!orderId || !expires || !signature || Number(expires) < Date.now() / 1000) return false;
    return safeEqualHex(bookedSignature(`${orderId}.${expires}`, secret), signature);
}

/** Webhook signature: HMAC-SHA256 of the raw request body with the webhook secret. */
export function verifyWebhookSignature(rawBody: string, signature: string): boolean {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) return false;
    const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
    return safeEqualHex(expected, signature);
}

/** Razorpay note values are capped at 256 characters. */
export const note = (value: string | undefined) => (value || '').slice(0, 250);
