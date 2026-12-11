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

/** Purchase via the GA4 Measurement Protocol, tied to the visitor's own GA client so it keeps their ad attribution. */
export async function sendGa4Purchase(input: {
    clientId: string;
    sessionId?: string;
    transactionId: string;
    value: number;
    itemId: string;
    itemName: string;
}): Promise<void> {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    const apiSecret = process.env.GA4_API_SECRET;
    if (!measurementId || !apiSecret || !input.clientId) return;

    const body = {
        client_id: input.clientId,
        events: [
            {
                name: 'purchase',
                params: {
                    transaction_id: input.transactionId,
                    value: input.value,
                    currency: 'INR',
                    ...(input.sessionId ? { session_id: input.sessionId } : {}),
                    engagement_time_msec: 1,
                    items: [{ item_id: input.itemId, item_name: input.itemName, price: input.value, quantity: 1 }],
                },
            },
        ],
    };

    try {
        const res = await fetch(
            `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`,
            { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
        );
        if (!res.ok) console.error('GA4 purchase failed', res.status);
    } catch (error) {
        console.error('GA4 purchase request failed', error);
    }
}
