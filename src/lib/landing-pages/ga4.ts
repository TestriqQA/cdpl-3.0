/** Old names on purpose: the browser now sends ws_*_purchase, so these never double-count it. */
const SERVER_BOOKING_EVENTS: Record<string, string | undefined> = {
    'data-science': 'ws_ds_lead',
    'software-testing': 'ws_st_lead',
};

type Ga4Event = { name: string; params: Record<string, unknown> };

export function ga4ServerConfigured(): boolean {
    return Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && process.env.GA4_API_SECRET);
}

/** Packs the browser's GA client and session IDs into one Razorpay note: notes are capped at 15 keys. */
export function packGaIds(clientId: string, sessionId: string): string {
    return clientId ? `${clientId}|${sessionId}` : '';
}

export function unpackGaIds(value: string | undefined): { clientId: string; sessionId: string } {
    const [clientId = '', sessionId = ''] = (value || '').split('|');
    return { clientId, sessionId };
}

/** Events via the GA4 Measurement Protocol, tied to the visitor's own GA client so it keeps their attribution. */
async function sendGa4Events(clientId: string, sessionId: string | undefined, events: Ga4Event[]): Promise<void> {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    const apiSecret = process.env.GA4_API_SECRET;
    if (!measurementId || !apiSecret || !clientId) return;

    const body = {
        client_id: clientId,
        events: events.map(({ name, params }) => ({
            name,
            params: { ...params, ...(sessionId ? { session_id: sessionId } : {}), engagement_time_msec: 1 },
        })),
    };
    const names = events.map((event) => event.name).join(', ');

    try {
        const res = await fetch(
            `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
            { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
        );
        if (!res.ok) console.error(`GA4 ${names} failed`, res.status);
    } catch (error) {
        console.error(`GA4 ${names} request failed`, error);
    }
}

export function sendGa4Purchase(input: {
    clientId: string;
    sessionId?: string;
    transactionId: string;
    value: number;
    itemId: string;
    itemName: string;
}): Promise<void> {
    const sale = { transaction_id: input.transactionId, value: input.value, currency: 'INR' };
    const events: Ga4Event[] = [
        {
            name: 'purchase',
            params: {
                ...sale,
                items: [{ item_id: input.itemId, item_name: input.itemName, price: input.value, quantity: 1 }],
            },
        },
    ];
    const bookingEvent = SERVER_BOOKING_EVENTS[input.itemId];
    if (bookingEvent) {
        events.push({ name: bookingEvent, params: { ...sale, page_location: `https://www.cinutedigital.com/workshop/${input.itemId}` } });
    }
    return sendGa4Events(input.clientId, input.sessionId, events);
}
