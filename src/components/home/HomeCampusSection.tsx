import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Navigation, Phone, TrainFront } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/seo-config';
import { CAMPUS_ADDRESS, PHONE_ALT_DISPLAY, PHONE_DISPLAY, openingHours } from '@/lib/campus-info';

const PHONES = [
  { label: 'Call or WhatsApp', tel: BUSINESS_INFO.phoneAlt, text: PHONE_ALT_DISPLAY },
  { label: 'Call', tel: BUSINESS_INFO.phone, text: PHONE_DISPLAY },
];

/** HomeCampusSection - one panel: campus details on the left, map on the right. */
export default function HomeCampusSection() {
  return (
    <section className="bg-white py-14 lg:py-20" aria-labelledby="home-campus-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 shadow-lg shadow-navy/10 lg:grid-cols-[1fr_1.15fr]">
          <div className="bg-[#eff5fc] p-6 sm:p-10">
            <h2 id="home-campus-heading" className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Visit Our <span className="text-brand">Campus</span>
            </h2>

            <p className="mt-5 flex gap-3 leading-relaxed text-slate-700">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              {CAMPUS_ADDRESS}
            </p>
            <p className="mt-3 flex gap-3 font-semibold text-navy">
              <TrainFront className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              Under a 5-minute walk from Mira Road station
            </p>

            <dl className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
              {openingHours().map(({ days, time }) => (
                <div key={days} className="rounded-xl bg-white px-2 py-3 text-center shadow-sm">
                  <dt className="text-sm font-bold text-slate-900">{days}</dt>
                  <dd className="mt-0.5 text-xs text-slate-600 sm:text-[13px]">{time.replace(/:00/g, '')}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-3">
              {PHONES.map(({ label, tel, text }) => (
                <li key={label}>
                  <a href={`tel:${tel}`} className="group flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-white transition-colors group-hover:bg-brand" aria-hidden="true">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-xs text-slate-500">{label}</span>
                      <span className="block whitespace-nowrap text-sm font-bold text-slate-900">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={BUSINESS_INFO.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
              </a>
              <Link href="/mira-road-campus" className="inline-flex items-center gap-1.5 font-bold text-navy underline-offset-4 hover:underline">
                About the campus <ArrowRight className="h-4 w-4 text-brand" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <iframe
            title="CDPL Mira Road campus on Google Maps"
            src={BUSINESS_INFO.maps.embed}
            className="h-72 w-full lg:h-full lg:min-h-[480px]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
