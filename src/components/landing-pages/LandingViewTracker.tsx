'use client';

import { useEffect } from 'react';
import { captureAttribution, gaEvent, newEventId, trackPixel } from '@/lib/landing-pages/attribution';

export default function LandingViewTracker({
    contentName,
    pageType,
    gaItem,
}: {
    contentName: string;
    pageType: string;
    gaItem?: { item_id: string; item_name: string; price: number };
}) {
    const itemId = gaItem?.item_id;
    const itemName = gaItem?.item_name;
    const itemPrice = gaItem?.price;

    useEffect(() => {
        captureAttribution(pageType);
        trackPixel('ViewContent', { content_name: contentName, content_category: pageType }, newEventId('view'));
        if (itemId)
            gaEvent('view_item', {
                currency: 'INR',
                value: itemPrice,
                items: [{ item_id: itemId, item_name: itemName, price: itemPrice, quantity: 1 }],
            });
    }, [contentName, pageType, itemId, itemName, itemPrice]);
    return null;
}
