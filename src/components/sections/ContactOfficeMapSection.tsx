"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Mail, Navigation, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS_INFO, SITE_CONFIG, SOCIAL_PROFILES } from "@/lib/seo-config";
import { WHATSAPP_URL } from "@/lib/campus-info";
import { CAMPUS_ADDRESS, PHONE_DISPLAY, openingHours } from "@/lib/campus-info";

type Office = {
  id: "mumbai" | "pune" | "bengaluru";
  label: string;
  headOffice: string;
  phone: string;
  phoneDisplay: string;
  whatsapp?: string;
  email: string;
  hours: string;
  mapSrc: string;
  directions: string;
};

const OFFICES: Office[] = [
  {
    id: "mumbai",
    label: "Mumbai",
    headOffice: CAMPUS_ADDRESS,
    phone: `tel:${BUSINESS_INFO.phone}`,
    phoneDisplay: PHONE_DISPLAY,
    whatsapp: WHATSAPP_URL,
    email: `mailto:${BUSINESS_INFO.email}`,
    hours: openingHours()
      .filter((r) => r.time !== "Closed")
      .map((r) => `${r.days} • ${r.time}`)
      .join(" · "),
    mapSrc: BUSINESS_INFO.maps.embed,
    directions: BUSINESS_INFO.maps.directions,
  },
];

export function ContactOfficeMapSection() {
  const [active] = useState<Office>(OFFICES[0]);

  return (
    <section className="relative bg-white dark:[color-scheme:light]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 40% at 10% 0%, rgba(56,189,248,0.10), transparent 60%), radial-gradient(50% 40% at 90% 0%, rgba(167,139,250,0.10), transparent 60%)",
          willChange: "transform",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-slate-900">
            Visit <span className="text-brand">Cinute Digital</span> - Ed-Tech Campuses in India
          </h2>
          <p className="mt-6 text-lg text-slate-600">
            Explore our modern training centers for <strong>Software Testing courses</strong>,{" "}
            <strong>Data Science &amp; AI programs</strong>, and <strong>Full-Stack Development</strong>. Get{" "}
            <strong>job-ready training</strong>, hands-on labs, and <strong>placement assistance</strong>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Info */}
          <div className="relative">
            <div
              aria-hidden
              className="absolute inset-0 -m-0.5 rounded-3xl bg-gradient-to-br from-sky-400/40 via-indigo-400/30 to-fuchsia-400/20 blur-[2px]"
            />
            <div className="relative rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-bold text-2xl text-slate-900">{active.label}</h3>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-[13px] text-slate-700">
                  Walk-in Friendly
                </span>
              </div>

              <div className="mt-4 grid gap-3 text-sm text-slate-700">
                {/* Address block (single parent wrapper) */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="font-bold text-lg text-brand">Address</div>

                  <div className="mt-2">
                    <div className="font-bold text-lg text-slate-900">
                      Head Office (<span className="text-brand">CDPL</span>)
                    </div>
                    <Link href={BUSINESS_INFO.maps.place} title="View Head Office on Google Maps" className="text-base text-slate-800 hover:text-brand transition">{active.headOffice}</Link>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="font-medium text-lg text-slate-900">Office Hours</div>
                  <div className="mt-1 text-base">{active.hours}</div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <Link
                    href={active.phone}
                    title={`Call ${active.label} Office`}
                    className="flex items-center gap-3 rounded-xl border border-purple-200 bg-purple-50 p-3 text-sm shadow-sm hover:shadow-md transition"
                    aria-label={`Call ${active.label} office`}
                  >
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-purple-600 text-white"><Phone className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <div className="font-medium text-base text-slate-900">Admissions Helpline</div>
                      <div className="mt-1 text-[14px] text-slate-700">{active.phoneDisplay}</div>
                    </div>
                  </Link>

                  <Link
                    href={active.email}
                    title={`Email ${active.label} Office`}
                    className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm shadow-sm hover:shadow-md transition"
                    aria-label={`Email ${active.label} office`}
                  >
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-indigo-600 text-white"><Mail className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <div className="font-medium text-base text-slate-900">Email</div>
                      <div className="mt-1 break-words text-[14px] text-slate-700">
                        {active.email.replace("mailto:", "")}
                      </div>
                    </div>
                  </Link>

                  {active.whatsapp && (
                    <Link
                      href={active.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Chat with CDPL on WhatsApp"
                      className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm shadow-sm hover:shadow-md transition"
                      aria-label={`WhatsApp ${active.label} office`}
                    >
                      <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#25D366] text-white"><FaWhatsapp className="h-6 w-6" /></span>
                      <div className="min-w-0">
                        <div className="font-medium text-base text-emerald-800">WhatsApp</div>
                        <div className="mt-1 text-emerald-700">Instant Responses</div>
                      </div>
                    </Link>
                  )}

                  <Link
                    href={active.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Get Directions to ${active.label} Office`}
                    className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3 text-sm shadow-sm hover:shadow-md transition"
                    aria-label={`Get directions to ${active.label}`}
                  >
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sky-600 text-white"><Navigation className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <div className="font-medium text-base text-sky-800">Get Directions</div>
                      <div className="mt-1 text-sky-700">Open in Google Maps</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Map: fixed height on small screens, matches the info card from lg */}
          <div className="relative flex flex-col">
            <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl lg:min-h-[400px] lg:flex-1">
              <div className="absolute inset-x-0 top-0 z-10 p-3">
                <div className="mx-auto w-fit rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] text-slate-600 shadow-sm backdrop-blur">
                  {active.label} • Live Location
                </div>
              </div>
              <iframe
                className="block h-80 w-full sm:h-96 lg:absolute lg:inset-0 lg:h-full"
                src={active.mapSrc}
                title={`${active.label} - Cinute Digital`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Tip: For campus tours and lab access, book a slot with our admissions counselor.
            </p>
          </div>
        </div>
      </div>

      <Script id="org-local-seo" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: "https://www.cinutedigital.com",
          sameAs: [
            SOCIAL_PROFILES.facebook,
            SOCIAL_PROFILES.instagram,
            SOCIAL_PROFILES.linkedin,
            SOCIAL_PROFILES.twitter,
            SOCIAL_PROFILES.youtube,
          ],
          contactPoint: OFFICES.map((o) => ({
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: o.phone.replace("tel:", ""),
            email: o.email.replace("mailto:", ""),
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          })),
          address: { "@type": "PostalAddress", ...BUSINESS_INFO.address },
        })}
      </Script>
    </section>
  );
}
