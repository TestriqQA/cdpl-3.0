import { createHash } from 'crypto';

const sha256 = (value: string) => createHash('sha256').update(value.trim().toLowerCase()).digest('hex');

export interface CapiEvent {
    eventName: 'ViewContent' | 'Lead' | 'InitiateCheckout' | 'Purchase';
    eventId: string;
    eventSourceUrl?: string;
    /** E.164 phone, e.g. +919876543210. */
    phone?: string;
    email?: string;
    fullName?: string;
    fbc?: string;
    fbp?: string;
    clientIp?: string;
    userAgent?: string;
    customData?: Record<string, unknown>;
}

/**
 * Server-side twin of the browser Pixel event. Meta deduplicates the pair on
 * event_name + event_id. Silently skipped until the access token is configured.
 */
export async function sendCapiEvent(event: CapiEvent): Promise<void> {
    const pixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
    if (!pixelId || !accessToken) {
        console.warn('Meta CAPI not configured. Skipping', event.eventName);
        return;
    }

    const [firstName, ...rest] = (event.fullName || '').trim().split(/\s+/);
    const lastName = rest.join(' ');
    const user_data: Record<string, unknown> = {};
    if (event.phone) user_data.ph = [sha256(event.phone.replace(/\D/g, ''))];
    if (event.email) user_data.em = [sha256(event.email)];
    if (firstName) user_data.fn = [sha256(firstName)];
    if (lastName) user_data.ln = [sha256(lastName)];
    user_data.country = [sha256('in')];
    if (event.fbc) user_data.fbc = event.fbc;
    if (event.fbp) user_data.fbp = event.fbp;
    if (event.clientIp) user_data.client_ip_address = event.clientIp;
    if (event.userAgent) user_data.client_user_agent = event.userAgent;

    const body: Record<string, unknown> = {
        data: [
            {
                event_name: event.eventName,
                event_time: Math.floor(Date.now() / 1000),
                event_id: event.eventId,
                action_source: 'website',
                event_source_url: event.eventSourceUrl,
                user_data,
                custom_data: event.customData,
            },
        ],
    };
    if (process.env.META_CAPI_TEST_EVENT_CODE) body.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

    const version = process.env.META_GRAPH_API_VERSION || 'v23.0';
    try {
        const res = await fetch(`https://graph.facebook.com/${version}/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        if (!res.ok) console.error('Meta CAPI error', event.eventName, res.status, await res.text());
    } catch (error) {
        console.error('Meta CAPI request failed', event.eventName, error);
    }
}
