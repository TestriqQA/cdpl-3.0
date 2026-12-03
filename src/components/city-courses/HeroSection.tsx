"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Award, ChevronRight, Home, MapPin } from "lucide-react";

import CityCourseLeadFormSkeleton from "@/components/skeletons/CityCourseLeadFormSkeleton";
import { CARD, GRID_GAP } from "@/components/course-page/parts/Section";
import { buttonClass } from "@/components/course-page/parts/CtaButtons";
import { Rich } from "@/components/ui/Rich";
import type { CourseData } from "@/types/course-data";

const EnrollModal = dynamic(() => import("@/components/EnrollModal"), { ssr: false });
const CityCourseLeadForm = dynamic(
    () => import("@/components/city-courses/CityCourseLeadForm"),
    {
        loading: () => <CityCourseLeadFormSkeleton />,
        ssr: false, // Defer to client-side to prioritize initial HTML for LCP (H1)
    }
);

interface HeroSectionProps {
    data: CourseData;
}

/**
 * Highlights the course name in the H1 in brand orange, like the [[accent]]
 * in course-page headings: "<course> Course" when the title has it, else the
 * bare course name. A title that contains neither renders in one colour.
 */
function renderHeroTitle(title: string, courseName: string): React.ReactNode {
    const phrase = [`${courseName} Course`, courseName].find((p) => p && title.includes(p));
    if (!phrase) return title;
    const at = title.indexOf(phrase);
    return (
        <>
            {title.slice(0, at)}
            <span className="text-brand">{phrase}</span>
            {title.slice(at + phrase.length)}
        </>
    );
}

const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
    const { heroContent, location } = data;

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const crumbs = useMemo(() => {
        if (data.breadcrumbs?.length) return data.breadcrumbs;
        return [
            { label: "Home", href: "/" },
            { label: "Courses", href: "/courses" },
            { label: data.courseName, href: `/courses/${data.slug}` },
            { label: location },
        ];
    }, [data.breadcrumbs, data.courseName, data.slug, location]);

    return (
        <section id="hero" className="relative overflow-hidden bg-white">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
                <div className="absolute -right-24 top-32 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 md:pb-16 lg:px-8">
                <nav aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                        {crumbs.map((c, i) => {
                            const last = i === crumbs.length - 1;
                            return (
                                <li key={i} className="flex items-center gap-1.5">
                                    {i === 0 ? (
                                        <Home className="h-4 w-4" aria-hidden="true" />
                                    ) : (
                                        <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                                    )}
                                    {c.href ? (
                                        <Link
                                            href={c.href}
                                            className={`transition-colors hover:text-brand ${last ? "font-semibold text-slate-800" : ""}`}
                                            aria-current={last ? "page" : undefined}
                                        >
                                            {c.label}
                                        </Link>
                                    ) : (
                                        <span className={last ? "font-semibold text-slate-800" : ""} aria-current={last ? "page" : undefined}>
                                            {c.label}
                                        </span>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div className="mt-8 grid grid-cols-1 items-start gap-x-10 gap-y-6 md:grid-cols-12">
                    <div className="md:col-span-7 lg:col-span-8">
                        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                            <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                            {location}, {data.state}
                        </span>

                        {/* BLG-089: no inline fontFamily; the H1 uses the site's Inter font. */}
                        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-4xl xl:text-5xl">
                            {renderHeroTitle(heroContent.title, data.courseName)}
                        </h1>

                        {/* Mobile form */}
                        <div className="mt-6 md:hidden">
                            <CityCourseLeadForm
                                tracks={data.specializations}
                                courseName={data.courseName}
                                cityName={location}
                                source={`(${location} ${data.courseName}) - Hero Section - Mobile Form`}
                            />
                        </div>

                        <p className="mt-6 text-base font-semibold leading-relaxed text-slate-800 sm:text-lg md:mt-4">
                            <Rich text={heroContent.subtitle} />
                        </p>

                        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
                            <Rich text={heroContent.description} />
                        </p>

                        <dl className={`mt-8 grid grid-cols-2 ${GRID_GAP} lg:grid-cols-4`}>
                            {heroContent.stats.map((stat, idx) => (
                                <div key={idx} className={`${CARD} p-4 transition-colors hover:border-orange-200`}>
                                    <dt className="sr-only">{stat.label}</dt>
                                    <dd>
                                        <span className="block text-2xl font-extrabold tracking-tight text-brand">
                                            <Rich text={stat.number} />
                                        </span>
                                        <span className="mt-1 block text-sm font-semibold text-slate-900">{stat.label}</span>
                                        <span className="mt-0.5 block text-xs text-slate-500">
                                            <Rich text={stat.description} />
                                        </span>
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-8">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Certifications & Benefits
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {heroContent.certifications.map((cert, i) => (
                                    <li
                                        key={i}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-medium text-slate-800"
                                    >
                                        <Award className="h-4 w-4 text-brand" aria-hidden="true" />
                                        {cert}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <button type="button" onClick={() => setIsPopupOpen(true)} className={buttonClass("brand")}>
                                Enroll Now
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {/* Desktop form */}
                    <aside className="hidden md:col-span-5 md:block lg:col-span-4">
                        <CityCourseLeadForm
                            tracks={data.specializations}
                            courseName={data.courseName}
                            cityName={location}
                            source={`(${location} ${data.courseName}) - Hero Section - Desktop Form`}
                        />
                    </aside>
                </div>

                {heroContent.landmarks?.length ? (
                    <div className="mt-12 border-t border-slate-200 pt-8">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Serving {location}</p>
                        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {heroContent.landmarks.map((lm, i) => (
                                <li
                                    key={i}
                                    className={`${CARD} flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-medium text-slate-700`}
                                >
                                    <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                                    {lm}
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>

            {isMounted && (
                <EnrollModal
                    isOpen={isPopupOpen}
                    onClose={() => setIsPopupOpen(false)}
                    courseName={data.courseName}
                    location={location}
                    source={`(${location} ${data.courseName}) - Hero Section - Enroll Now`}
                />
            )}
        </section>
    );
};

export default HeroSection;
