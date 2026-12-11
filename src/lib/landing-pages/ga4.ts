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

/** One event via the GA4 Measurement Protocol, tied to the visitor's own GA client so it keeps their attribution. */
async function sendGa4Event(clientId: string, sessionId: string | undefined, name: string, params: Record<string, unknown>): Promise<void> {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    const apiSecret = process.env.GA4_API_SECRET;
    if (!measurementId || !apiSecret || !clientId) return;

    const body = {
        client_id: clientId,
        events: [{ name, params: { ...params, ...(sessionId ? { session_id: sessionId } : {}), engagement_time_msec: 1 } }],
    };

    try {
        const res = await fetch(
            `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
            { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
        );
        if (!res.ok) console.error(`GA4 ${name} failed`, res.status);
    } catch (error) {
        console.error(`GA4 ${name} request failed`, error);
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
    return sendGa4Event(input.clientId, input.sessionId, 'purchase', {
        transaction_id: input.transactionId,
        value: input.value,
        currency: 'INR',
        items: [{ item_id: input.itemId, item_name: input.itemName, price: input.value, quantity: 1 }],
    });
}
