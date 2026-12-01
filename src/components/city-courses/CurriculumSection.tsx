"use client";

import React, { useState } from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";
import type { CourseData } from "@/types/course-data";
import { CARD, CourseSection, SPACE, SectionHeader } from "@/components/course-page/parts/Section";

interface Track {
  id?: number | string;
  title: string;
  weeks: Week[];
}

interface Week {
  number?: string | number;
  title: string;
  description: string;
  deliverables?: string[];
}

interface CurriculumSectionProps {
  data: CourseData;
}

const CurriculumSection: React.FC<CurriculumSectionProps> = ({ data }) => {
  const { curriculumContent } = data;
  const id = "curriculum-section";

  const tracks = (curriculumContent?.tracks ?? []) as Track[];
  const [activeTrack, setActiveTrack] = useState<number>(0);
  const current = tracks[activeTrack];
  const totalWeeks = current?.weeks?.length ?? 0;

  return (
    <CourseSection id={id} tone="white">
      <SectionHeader
        id={id}
        eyebrow="Curriculum Matrix"
        heading={curriculumContent.title}
        intro={tracks.length > 1 ? curriculumContent.subtitle : undefined}
      />

      <div className={SPACE.body}>
        <div role="tablist" aria-label="Curriculum tracks" className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {tracks.map((t: Track, i: number) => {
            const active = i === activeTrack;
            return (
              <button
                key={t.id ?? i}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`track-panel-${t.id ?? i}`}
                id={`track-tab-${t.id ?? i}`}
                onClick={() => setActiveTrack(i)}
                title={t.title}
                className={`max-w-full cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold leading-tight transition focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 sm:px-5 sm:py-2.5 ${
                  active
                    ? "bg-brand text-white shadow-md shadow-orange-200"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:text-slate-900"
                }`}
              >
                {t.title}
              </button>
            );
          })}
        </div>

        {current && (
          <p className="mt-5 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600">
              <BookOpen className="h-4 w-4 text-slate-500" aria-hidden="true" />
              {totalWeeks} {totalWeeks === 1 ? "Module" : "Modules"}
            </span>
          </p>
        )}
      </div>

      <div className="mt-8">
        {/* key remounts the panel on tab switch */}
        {current ? (
          <ol
            key={current.id ?? activeTrack}
            id={`track-panel-${current.id ?? activeTrack}`}
            role="tabpanel"
            aria-labelledby={`track-tab-${current.id ?? activeTrack}`}
            className="space-y-4"
          >
            {current.weeks.map((w: Week, idx: number) => (
              <li key={idx} className={`${CARD} grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12`}>
                <div className="flex gap-4 lg:col-span-8">
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-lg font-bold text-orange-600 ring-1 ring-orange-100"
                    aria-hidden="true"
                  >
                    {w.number || String(idx + 1)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">{w.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{w.description}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-4">
                  <p className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Key Takeaways
                  </p>
                  {Array.isArray(w.deliverables) && w.deliverables.length > 0 ? (
                    <ul className="mt-3 space-y-2.5">
                      {w.deliverables.map((d: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                          <span className="leading-snug">{d}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm italic text-slate-400">No specific deliverables listed.</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className={`${CARD} p-8 text-center text-slate-600`}>
            <p className="text-lg font-medium">Select a track to view its detailed curriculum.</p>
          </div>
        )}
      </div>
    </CourseSection>
  );
};

export default CurriculumSection;
