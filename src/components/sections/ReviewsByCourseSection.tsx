"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MessageSquareQuote } from "lucide-react";
import { COURSE_REVIEWS, type CourseReview, type CourseReviewGroup } from "@/data/reviews";
import { REVIEW_PROFILES } from "@/lib/seo-config";

const FILTERS: { id: "all" | CourseReviewGroup; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "testing", label: "Software Testing" },
  { id: "data", label: "Data & Analytics" },
  { id: "ai", label: "AI & Machine Learning" },
];

function ReviewCard({ review }: { review: CourseReview }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange-100 text-base font-bold uppercase text-brand"
          >
            {review.name.replace(/[^a-z]/gi, "").charAt(0)}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900">{review.name}</h3>
            <p className="text-xs font-medium text-slate-500">Google review</p>
          </div>
        </div>
        <Image src="/slider_logos/google.svg" width={48} height={16} alt="Google" className="h-4 w-auto shrink-0 opacity-70" />
      </div>

      {review.group !== "general" && (
        <span className="mt-4 self-start rounded-md bg-orange-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-orange-700 ring-1 ring-orange-100">
          {review.course}
        </span>
      )}

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">&ldquo;{review.quote}&rdquo;</p>
    </article>
  );
}

/** Google reviews that name a course, filterable by course area. */
export default function ReviewsByCourseSection() {
  const [active, setActive] = useState<(typeof FILTERS)[number]["id"]>("all");

  const shown = useMemo(
    () => (active === "all" ? COURSE_REVIEWS : COURSE_REVIEWS.filter((r) => r.group === active)),
    [active]
  );

  return (
    <section id="all-reviews" aria-labelledby="course-reviews-heading" className="scroll-mt-20 bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-brand">
            <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
            Reviews by Course
          </span>
          <h2 id="course-reviews-heading" className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            What learners say about <span className="text-brand">each course</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Reviews our learners posted on Google, grouped by the course they took.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter reviews by course">
          {FILTERS.map((f) => {
            const on = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                aria-pressed={on}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 ${
                  on ? "border-brand bg-brand text-white shadow-md" : "border-slate-200 bg-white text-slate-700 hover:border-brand hover:text-brand"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {shown.length} reviews
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={REVIEW_PROFILES.google}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm transition-colors duration-300 hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
          >
            Read all reviews on Google
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
