"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Check, Download, Sparkles } from "lucide-react";
import { COURSE_CARD_ICONS, type CourseCardData, type CourseCardIcon } from "@/components/courses/CourseCard";
import { DownloadFormButton } from "@/components/DownloadForm";
import { aiTagFor } from "@/data/courses/ai-tags";

/** Course card for the category pages: white, with navy and orange accents. */
export default function HubCourseCard({
  course,
  popular,
  source,
}: {
  course: CourseCardData;
  popular: boolean;
  /** Lead source for the syllabus form. */
  source: string;
}) {
  const Icon = COURSE_CARD_ICONS[(course.icon ?? "BookOpen") as CourseCardIcon] ?? BookOpen;
  const aiTag = aiTagFor(course.link);
  const learners = course.students && /\d/.test(course.students) ? `${course.students} learners` : "";
  const facts = [course.duration, course.level, learners].filter(Boolean);

  return (
    <article className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-md transition-transform duration-300 hover:-translate-y-1 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e1ecfa] text-navy transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug text-slate-900">{course.title}</h3>
          {(aiTag || popular) && (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {aiTag && (
                <span className="inline-flex items-center gap-1 rounded-md bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {aiTag}
                </span>
              )}
              {popular && (
                <span className="rounded-md bg-[#e1ecfa] px-2 py-0.5 text-xs font-semibold text-navy">Popular</span>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">{course.description}</p>

      <ul className="mb-5 mt-4 space-y-1.5">
        {course.features.slice(0, 3).map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t border-slate-200 pt-4">
        {facts.length > 0 && <p className="mb-3 text-sm font-semibold text-slate-700">{facts.join(" · ")}</p>}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <Link
            href={course.link}
            title={course.linkTitle || course.title}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
          >
            {/* The hidden course name gives each link its own anchor text. */}
            <span>
              View Course Details<span className="sr-only">: {course.title}</span>
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <DownloadFormButton
            courseTitle={course.title}
            syllabusLink={course.syllabusLink}
            source={source}
            buttonText={
              <span className="flex items-center gap-1.5">
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  <span className="sr-only">Download </span>Syllabus
                </span>
              </span>
            }
            buttonClassName="flex items-center py-2.5 text-sm font-semibold text-navy transition-colors hover:text-brand"
            onSubmit={() => {}}
          />
        </div>
      </div>
    </article>
  );
}
