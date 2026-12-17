'use client';

import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { SUPPORT_EMAIL, readBooking, readPrefill, type WorkshopBooking } from '@/lib/landing-pages/attribution';

function formatPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(-10);
    return digits.length === 10 ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : value;
}

export default function BookingDetails({ slug, workshopName }: { slug: string; workshopName: string }) {
    const [booking, setBooking] = useState<WorkshopBooking | null>(null);

    useEffect(() => {
        const saved = readBooking();
        if (saved?.track === slug) {
            setBooking(saved);
            return;
        }
        const prefill = readPrefill();
        if (prefill?.full_name && prefill.whatsapp_number) {
            setBooking({ track: slug, fullName: prefill.full_name, whatsapp: prefill.whatsapp_number, email: prefill.email || '' });
        }
    }, [slug]);

    const rows: Array<[string, string]> = [
        ['Workshop', workshopName],
        ...(booking
            ? ([
                  ['Name', booking.fullName],
                  ['WhatsApp', formatPhone(booking.whatsapp)],
                  ...(booking.email ? [['Email', booking.email]] : []),
                  ...(booking.paymentId ? [['Payment ID', booking.paymentId]] : []),
              ] as Array<[string, string]>)
            : []),
    ];

    const subject = `Workshop booking: ${workshopName}${booking?.paymentId ? ` (${booking.paymentId})` : ''}`;

    return (
        <>
            <dl className="mt-8 divide-y divide-slate-100 rounded-2xl text-left ring-1 ring-slate-200">
                {rows.map(([label, value]) => (
                    <div key={label} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:items-baseline sm:gap-4">
                        <dt className="w-28 shrink-0 text-sm text-slate-500">{label}</dt>
                        <dd className="break-all font-semibold text-slate-900">{value}</dd>
                    </div>
                ))}
            </dl>

            <p className="mt-5 text-left leading-relaxed text-slate-600">Our team will contact you on these details with the next steps.</p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#193d6d]/[0.06] p-5 text-left ring-1 ring-[#193d6d]/15">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#193d6d]" aria-hidden />
                <p className="leading-relaxed text-slate-700">
                    <span className="block font-semibold text-slate-900">Something doesn&apos;t look right?</span>
                    Email us at{' '}
                    <a
                        href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`}
                        className="font-semibold text-[#193d6d] underline decoration-brand decoration-2 underline-offset-2 hover:text-brand"
                    >
                        {SUPPORT_EMAIL}
                    </a>
                    {booking?.paymentId ? ' with your payment ID' : ''} and we will fix it.
                </p>
            </div>
        </>
    );
}
