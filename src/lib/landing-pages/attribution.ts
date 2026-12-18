'use client';

export interface Attribution {
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_content: string;
    utm_term: string;
    landing_page_url: string;
    referrer_url: string;
    page_type: string;
    fbclid: string;
    _fbc: string;
    _fbp: string;
}

const STORAGE_KEY = 'cdpl_lp_attribution';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

function readCookie(name: string): string {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : '';
}

/**
 * First touch wins within a tab session, so a visitor who clicks the ad, then
 * moves from the course page to the workshop page, keeps the ad's UTMs.
 */
export function captureAttribution(pageType: string): Attribution {
    const params = new URLSearchParams(window.location.search);
    let stored: Partial<Attribution> = {};
    try {
        stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
        stored = {};
    }

    const hasNewCampaign = UTM_KEYS.some((key) => params.get(key)) || params.get('fbclid');
    const base: Partial<Attribution> = hasNewCampaign ? {} : stored;

    const fbclid = params.get('fbclid') || base.fbclid || '';
    const attribution: Attribution = {
        utm_source: params.get('utm_source') || base.utm_source || '',
        utm_medium: params.get('utm_medium') || base.utm_medium || '',
        utm_campaign: params.get('utm_campaign') || base.utm_campaign || '',
        utm_content: params.get('utm_content') || base.utm_content || '',
        utm_term: params.get('utm_term') || base.utm_term || '',
        landing_page_url: base.landing_page_url || window.location.href,
        referrer_url: base.referrer_url || document.referrer || '',
        page_type: pageType,
        fbclid,
        _fbc: readCookie('_fbc') || base._fbc || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : ''),
        _fbp: readCookie('_fbp') || base._fbp || '',
    };

    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
    } catch {
        // sessionStorage can be blocked (private mode); the form still posts what it has.
    }
    return attribution;
}

/** Re-reads the Meta cookies at submit time: fbevents.js may have set them after page load. */
export function refreshMetaCookies(attribution: Attribution): Attribution {
    return {
        ...attribution,
        _fbc: readCookie('_fbc') || attribution._fbc,
        _fbp: readCookie('_fbp') || attribution._fbp,
    };
}

const PREFILL_KEY = 'cdpl_lp_prefill';

/** Name and phone travel to the workshop page here, not in the URL, to keep them out of analytics and logs. */
export function savePrefill(data: { full_name: string; whatsapp_number: string; email?: string }) {
    try {
        sessionStorage.setItem(PREFILL_KEY, JSON.stringify(data));
    } catch {
        // Prefill is a convenience only.
    }
}

export function readPrefill(): { full_name: string; whatsapp_number: string; email?: string } | null {
    try {
        const raw = sessionStorage.getItem(PREFILL_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

/** GA4's own client and session IDs, so a server-side purchase joins the visitor's GA session. */
export function readGaIds(): { ga_client_id: string; ga_session_id: string } {
    const clientId = readCookie('_ga').split('.').slice(2).join('.');
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';
    const session = measurementId ? readCookie(`_ga_${measurementId.replace(/^G-/, '')}`) : '';
    const sessionId = session.match(/^GS1\.\d+\.(\d+)/)?.[1] || session.match(/^GS2\.\d+\.s(\d+)/)?.[1] || '';
    return { ga_client_id: clientId, ga_session_id: sessionId };
}

export const SUPPORT_EMAIL = 'contact@cinutedigital.com';

const POST_REGISTRATION_KEY = 'cdpl_lp_post_registration';

export function markPostRegistration() {
    try {
        sessionStorage.setItem(POST_REGISTRATION_KEY, '1');
    } catch {}
}

export function isPostRegistration(): boolean {
    try {
        return sessionStorage.getItem(POST_REGISTRATION_KEY) === '1';
    } catch {
        return false;
    }
}

const PENDING_PAYMENT_KEY = 'cdpl_ws_pending_payment';
const PENDING_PAYMENT_TTL_MS = 60 * 60 * 1000;

export interface PendingPayment {
    orderId: string;
    track: string;
    startedAt: number;
    gaServerPurchase?: boolean;
    redirects?: number;
}

/** In localStorage because a payer can come back from the UPI app to a new or reloaded tab. */
export function savePendingPayment(data: PendingPayment) {
    try {
        localStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify(data));
    } catch {}
}

export function readPendingPayment(): PendingPayment | null {
    try {
        const raw = localStorage.getItem(PENDING_PAYMENT_KEY);
        const pending: PendingPayment | null = raw ? JSON.parse(raw) : null;
        return pending && Date.now() - pending.startedAt < PENDING_PAYMENT_TTL_MS ? pending : null;
    } catch {
        return null;
    }
}

export function clearPendingPayment() {
    try {
        localStorage.removeItem(PENDING_PAYMENT_KEY);
    } catch {}
}

const BOOKING_KEY = 'cdpl_ws_booking';

export interface WorkshopBooking {
    track: string;
    fullName: string;
    whatsapp: string;
    email: string;
    paymentId?: string;
}

export function saveBooking(data: WorkshopBooking) {
    try {
        sessionStorage.setItem(BOOKING_KEY, JSON.stringify(data));
    } catch {
        // The booked page falls back to a generic message.
    }
}

export function readBooking(): WorkshopBooking | null {
    try {
        const raw = sessionStorage.getItem(BOOKING_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function gaEvent(name: string, params: Record<string, unknown> = {}) {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.('event', name, params);
}

type Fbq = (...args: unknown[]) => void;

export function trackPixel(event: string, params: Record<string, unknown> = {}, eventId?: string) {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (!fbq) return;
    if (eventId) fbq('track', event, params, { eventID: eventId });
    else fbq('track', event, params);
}

export function newEventId(prefix: string): string {
    const random =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return `${prefix}-${random}`;
}
