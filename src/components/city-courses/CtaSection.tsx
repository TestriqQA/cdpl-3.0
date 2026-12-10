"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, Phone, Zap } from "lucide-react";
import EnrollModal from "@/components/EnrollModal";
import { GRID_GAP, SPACE, TONE_BG } from "@/components/course-page/parts/Section";
import { buttonClass } from "@/components/course-page/parts/CtaButtons";

interface CTASectionProps {
  data: {
    courseName?: string;
    location?: string;
    ctaContent: {
      title: string;
      subtitle: string;
      description: string;
      benefits?: string[];
      contactInfo: {
        phone: string;
        email: string;
        address: string;
      };
    };
  };
}

/**
 * Closing band in the course pages' two tones: an orange top with the ask and
 * the benefits, and a black base with the phone, email and address.
 */
const CtaSection: React.FC<CTASectionProps> = ({ data }) => {
  const { ctaContent } = data;
  const courseName = data.courseName || "Course";
  const id = "cta-section";

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupSource, setPopupSource] = useState("");

  const sourcePrefix = `(${data.location || "City"} ${data.courseName || "Course"}) - CTA Section`;
  const openPopup = (source: string) => {
    setPopupSource(source);
    setIsPopupOpen(true);
  };

  const contacts = [
    { Icon: Phone, label: "Phone", value: ctaContent.contactInfo.phone, href: `tel:${ctaContent.contactInfo.phone.replace(/[^+\d]/g, "")}` },
    { Icon: Mail, label: "Email", value: ctaContent.contactInfo.email, href: `mailto:${ctaContent.contactInfo.email}` },
    { Icon: MapPin, label: "Location", value: ctaContent.contactInfo.address },
  ];

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-32 ${TONE_BG.muted}`}>
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${SPACE.section}`}>
        <div className="overflow-hidden rounded-3xl text-white shadow-lg">
          {/* Orange top: the ask */}
          <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 px-6 py-10 sm:px-10 lg:py-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-amber-300/30 blur-2xl" />

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                <Zap className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                Limited Time: 20% Discount Available!
              </span>
              <h2 id={`${id}-heading`} className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {ctaContent.title}
              </h2>
              <p className="mt-3 text-lg font-semibold text-white">{ctaContent.subtitle}</p>
              <p className="mt-3 text-base leading-relaxed text-white/90">{ctaContent.description}</p>

              {ctaContent.benefits && ctaContent.benefits.length > 0 && (
                <ul className="mx-auto mt-6 grid max-w-2xl gap-2.5 text-left sm:grid-cols-2">
                  {ctaContent.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm font-semibold text-white sm:text-base">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-orange-600" aria-hidden="true">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button type="button" onClick={() => openPopup(`${sourcePrefix} - Enroll Now`)} className={buttonClass("band")}>
                  Enroll Now
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => openPopup(`${sourcePrefix} - Get Free Demo`)} className={buttonClass("band", false)}>
                  Get Free Demo
                </button>
              </div>
            </div>
          </div>

          {/* Black base: how to reach us */}
          <ul className={`grid ${GRID_GAP} bg-slate-950 px-6 py-8 sm:grid-cols-3 sm:px-10`}>
            {contacts.map(({ Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
                  {href ? (
                    <Link href={href} className="mt-0.5 block break-words text-sm font-semibold text-white hover:text-orange-300">
                      {value}
                    </Link>
                  ) : (
                    <p className="mt-0.5 text-sm font-semibold text-white">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <EnrollModal
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        source={popupSource}
        courseName={courseName}
        location={data.location}
      />
    </section>
  );
};

export default CtaSection;
