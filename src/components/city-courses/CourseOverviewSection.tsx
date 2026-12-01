"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  CheckCircle2,
  Clock,
  Download,
  Gauge,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { CourseData } from "@/types/course-data";
import { DownloadFormButton } from "@/components/DownloadForm";
import { useSiteStats } from "@/components/stats/SiteStatsProvider";
import { CARD, CourseSection, GRID_GAP, IconTile, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { buttonClass } from "@/components/course-page/parts/CtaButtons";
import { tileColour } from "@/components/course-page/parts/icons";

interface CourseOverviewSectionProps {
  data: CourseData;
}

interface Module {
  name: string;
  description: string;
  icon: string;
  rating?: number;
  duration?: string;
  level?: string;
  studentsEnrolled?: number;
  features?: string[];
  trending?: boolean;
  topics?: string[];
  link: string;
}

const MODULE_ICONS: Record<string, LucideIcon> = {
  BookOpen,
  CheckCircle,
  Zap,
  Gauge,
  Shield,
  Smartphone,
};

type Card = {
  title: string;
  description: string;
  iconName: string;
  duration: string;
  level: string;
  studentsEnrolled: number;
  features: string[];
  trending: boolean;
  link: string;
};

function ModuleCard({ card, index, location, courseName }: { card: Card; index: number; location?: string; courseName?: string }) {
  const siteStats = useSiteStats();
  const Icon = MODULE_ICONS[card.iconName] ?? BookOpen;

  return (
    <article className={`${CARD} flex h-full flex-col p-6 transition-colors hover:border-orange-200`}>
      <div className="flex items-start justify-between gap-3">
        <IconTile className={tileColour(index)} size="lg">
          <Icon className="h-6 w-6" />
        </IconTile>
        <span
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
          aria-label={`Rating ${siteStats.text.ratingValue} out of 5`}
        >
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
          {siteStats.text.ratingValue}
        </span>
      </div>

      {card.trending && (
        <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
          <Zap className="h-3 w-3" aria-hidden="true" />
          TRENDING
        </span>
      )}

      <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900">{card.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
          <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          {card.duration}
        </span>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{card.level}</span>
      </div>

      <p className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700">
        <Users className="h-4 w-4 text-slate-500" aria-hidden="true" />
        {card.studentsEnrolled.toLocaleString()}+ students enrolled
      </p>

      <ul className="mt-4 flex-1 space-y-2">
        {card.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3">
        <Link href={card.link} aria-label={card.title} className={`${buttonClass("neutral")} w-full`}>
          View Course Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>

        <DownloadFormButton
          courseTitle={card.title}
          buttonText={
            <span className="flex cursor-pointer items-center justify-center gap-2">
              <Download className="h-5 w-5" />
              <span>Download Brochure</span>
            </span> as unknown as string
          }
          buttonClassName={`${buttonClass("neutral", false)} w-full`}
          location={location}
          source={`${location ? location + " City " : ""}${courseName || "Course"} Page - ${card.title} - Course Overview Section - Download Brochure Button`}
          onSubmit={(values) => {
            console.log("Download form submitted:", { ...values, course: card.title });
          }}
        />
      </div>
    </article>
  );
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

      <div className={`${SPACE.body} grid grid-cols-1 ${GRID_GAP} sm:grid-cols-2 lg:grid-cols-3`}>
        {courseOverviewContent.modules.map((mod: Module, idx) => (
          <ModuleCard
            key={idx}
            index={idx}
            location={data.location}
            courseName={data.courseName}
            card={{
              title: mod.name,
              description: mod.description,
              iconName: mod.icon,
              duration: mod.duration ?? "6–8 weeks",
              level: mod.level ?? "Beginner",
              studentsEnrolled: typeof mod.studentsEnrolled === "number" ? mod.studentsEnrolled : 2200 + idx * 17,
              features: Array.isArray(mod.features) && mod.features.length ? mod.features : (mod.topics ?? []).slice(0, 4),
              trending: !!mod.trending,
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
