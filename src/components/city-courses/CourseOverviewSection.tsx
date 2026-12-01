"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import type { CourseData } from "@/types/course-data";
import CourseCard from "@/components/courses/CourseCard";
import { CARD, CourseSection, IconTile, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { buttonClass } from "@/components/course-page/parts/CtaButtons";

interface CourseOverviewSectionProps {
  data: CourseData;
}

interface Module {
  name: string;
  description: string;
  icon: string;
  duration?: string;
  level?: string;
  studentsEnrolled?: number;
  features?: string[];
  trending?: boolean;
  topics?: string[];
  link: string;
}

const CourseOverviewSection: React.FC<CourseOverviewSectionProps> = ({ data }) => {
  const { courseOverviewContent } = data;
  const id = "course-overview";

  return (
    <CourseSection id={id} tone="muted">
      <SectionHeader id={id} eyebrow="Course Structure" heading={courseOverviewContent.title} intro={courseOverviewContent.description} />
      {courseOverviewContent.subtitle && (
        <p className="mt-3 text-center text-sm text-slate-500 sm:text-base">{courseOverviewContent.subtitle}</p>
      )}

      {/* City Career Hub - localized insight */}
      {data.localJobMarketInsight && (
        <div className={`${SPACE.body} ${CARD} flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center`}>
          <IconTile className="bg-brand text-white" size="lg">
            <Sparkles className="h-6 w-6" />
          </IconTile>
          <div>
            <h3 className="flex flex-wrap items-center gap-2 text-lg font-bold text-slate-900">
              City Career Hub: {data.location}
              <span className="rounded-full bg-orange-50 px-2 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-orange-200">
                Localized Insight
              </span>
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">{data.localJobMarketInsight}</p>
          </div>
        </div>
      )}

      {/* The homepage course card, in the homepage's grid. */}
      <div className={`${SPACE.body} mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3`}>
        {courseOverviewContent.modules.map((mod: Module, idx) => (
          <CourseCard
            key={idx}
            index={idx}
            subgrid
            location={data.location}
            source={`${data.location ? data.location + " City " : ""}${data.courseName || "Course"} Page - ${mod.name} - Course Overview Section - Download Brochure Button`}
            course={{
              title: mod.name,
              description: mod.description,
              icon: mod.icon,
              duration: mod.duration ?? "6–8 weeks",
              level: mod.level ?? "Beginner",
              students: `${(typeof mod.studentsEnrolled === "number" ? mod.studentsEnrolled : 2200 + idx * 17).toLocaleString()}+`,
              features: Array.isArray(mod.features) && mod.features.length ? mod.features : (mod.topics ?? []).slice(0, 4),
              popular: !!mod.trending,
              link: mod.link ?? "#",
            }}
          />
        ))}
      </div>

      <div className={`${SPACE.block} text-center`}>
        <p className="text-slate-600">Ready to explore all modules in detail?</p>
        <button
          type="button"
          onClick={() => document.getElementById("curriculum-section")?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className={`${buttonClass("neutral")} mt-4`}
        >
          View Full Curriculum
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
    </CourseSection>
  );
};

export default CourseOverviewSection;
