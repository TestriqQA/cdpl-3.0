"use client";

import React, { useState } from "react";
import { ArrowRight, Briefcase, Target, TrendingUp } from "lucide-react";
import EnrollModal from "@/components/EnrollModal";
import { CARD, CourseSection, GRID_GAP, IconTile, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { buttonClass } from "@/components/course-page/parts/CtaButtons";
import { tileColour } from "@/components/course-page/parts/icons";

interface CareerPath {
  role: string;
  description: string;
  trending: boolean;
  salaryRange: string;
  skills: string[];
  opportunities: string[];
}

interface CareerPathSectionProps {
  data: {
    courseName?: string;
    location?: string;
    careerPathContent: {
      title: string;
      description: string;
      subtitle: string;
      paths: CareerPath[];
    };
  };
}

const CareerPathSection: React.FC<CareerPathSectionProps> = ({ data }) => {
  const { careerPathContent } = data;
  const id = "career-path";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState("");

  const sourcePrefix = `(${data.location || "City"} ${data.courseName || "Course"}) - Career Path Section`;
  const openModal = (source: string) => {
    setModalSource(source);
    setIsModalOpen(true);
  };

  return (
    <CourseSection id={id} tone="muted">
      <SectionHeader id={id} eyebrow="Your Future Awaits" heading={careerPathContent.title} intro={careerPathContent.description} />
      {careerPathContent.subtitle && (
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-base font-medium text-slate-700">
          <Target className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          {careerPathContent.subtitle}
        </p>
      )}

      <ul className={`${SPACE.body} grid grid-cols-1 ${GRID_GAP} md:grid-cols-2`}>
        {careerPathContent.paths.map((path, index) => (
          <li key={index} className={`${CARD} flex flex-col p-6 transition-colors hover:border-orange-200 sm:p-7`}>
            <div className="flex items-start gap-4">
              <IconTile className={tileColour(index)}>
                <Briefcase className="h-5 w-5" />
              </IconTile>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 sm:text-xl">{path.role}</h3>
                  {path.trending && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                      Hot
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{path.description}</p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Salary Range</p>
              <p className="mt-1 text-xl font-bold text-emerald-700">{path.salaryRange}</p>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Core Skills</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {path.skills.map((skill, i) => (
                  <li key={i} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Career Opportunities</p>
              <ul className="mt-2 space-y-2">
                {path.opportunities.map((opportunity, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                    <span className="leading-relaxed">{opportunity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => openModal(`${sourcePrefix} - Explore Career Path`)}
              className={`${buttonClass("neutral")} mt-6 w-full`}
            >
              Explore Career Path
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {/* Closing ask */}
      <div className={`${SPACE.block} relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-center text-white shadow-lg sm:px-10`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300">Start Today</span>
          <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Ready to Launch Your Dream Career?</h3>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Join our comprehensive program with expert mentorship, real-world projects, and dedicated job placement support. Your future starts now.
          </p>
          <button type="button" onClick={() => openModal(`${sourcePrefix} - Enroll Now`)} className={`${buttonClass("brand")} mt-8`}>
            Enroll Now & Transform Your Future
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
        </div>
      </div>

      <EnrollModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        source={modalSource}
        courseName={data.courseName || "Course"}
      />
    </CourseSection>
  );
};

export default CareerPathSection;
