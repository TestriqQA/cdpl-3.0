'use client';

import { useEffect } from 'react';
import { WORKSHOP_PRICE_RUPEES } from '@/data/landing-pages';
import { clearPendingPayment, readPendingPayment, trackPixel } from '@/lib/landing-pages/attribution';
import { WORKSHOP_BOOKING_EVENTS } from '@/lib/landing-pages/ga-events';

type TrackingWindow = { fbq?: unknown; gtag?: (...args: unknown[]) => void };

/** Reports the purchase once, using the order this tab just paid for. The server already checked the payment. */
export default function BookedPurchaseTracker({ slug, workshopName }: { slug: string; workshopName: string }) {
    useEffect(() => {
        const pending = readPendingPayment();
        if (!pending || pending.track !== slug) return;
        const w = window as unknown as TrackingWindow;
        const paymentId = new URLSearchParams(window.location.search).get('payment_id');
        const sale = { transaction_id: paymentId || pending.orderId, value: WORKSHOP_PRICE_RUPEES, currency: 'INR' };
        const fire = () => {
            trackPixel('Purchase', { value: WORKSHOP_PRICE_RUPEES, currency: 'INR', content_name: workshopName }, `purchase-${pending.orderId}`);
            if (!pending.gaServerPurchase) {
                w.gtag?.('event', 'purchase', {
                    ...sale,
                    items: [{ item_id: slug, item_name: workshopName, price: WORKSHOP_PRICE_RUPEES, quantity: 1 }],
                });
                const bookingEvent = WORKSHOP_BOOKING_EVENTS[slug];
                if (bookingEvent) w.gtag?.('event', bookingEvent, { ...sale, page_location: `${window.location.origin}/workshop/${slug}` });
            }
            clearPendingPayment();
        };
        const ready = () => Boolean(w.fbq) && (pending.gaServerPurchase || Boolean(w.gtag));
        if (ready()) {
            fire();
            return;
        }
        let tries = 0;
        const timer = window.setInterval(() => {
            tries += 1;
            if (ready() || tries >= 25) {
                window.clearInterval(timer);
                fire();
            }
        }, 200);
        return () => window.clearInterval(timer);
    }, [slug, workshopName]);
    return null;
}
