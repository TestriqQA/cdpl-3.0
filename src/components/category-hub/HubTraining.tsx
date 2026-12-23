import type { CSSProperties } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { Heading, Rich } from "@/components/ui/Rich";
import ContentBlocks from "@/components/course-page/parts/ContentBlocks";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { TONE_BG } from "@/components/course-page/parts/Section";
import { ICONS } from "@/components/course-page/parts/icons";
import type { SectionProps } from "@/components/course-page/types";
import CarouselControls from "./CarouselControls";
import ToolChips from "./ToolChips";
import type { HubCourses, HubTraining as Training } from "@/types/category-hub";

const CREDENTIALS = [
  { src: "/images/ISO-9001.png", alt: "ISO 9001 Certified", width: 153, height: 77 },
  { src: "/images/Skill-India-Color.svg", alt: "Skill India", width: 158, height: 130 },
  { src: "/images/msme.png", alt: "MSME Registered", width: 140, height: 160 },
];

/**
 * What the category teaches. On wide screens the section locks in place while
 * the topics slide past and light up in turn (.cdpl-tour in globals.css). On
 * phones it is a one-card carousel; without scroll timelines or with reduced motion,
 * a plain grid.
 */
export default function HubTraining({
  id,
  tone = "white",
  data,
  courses,
  sourceName,
}: SectionProps<Training> & { courses: HubCourses["items"] }) {
  const count = data.cards.length;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${TONE_BG[tone]}`}>
      <div className="cdpl-tour" style={{ "--count": count } as CSSProperties}>
        <div className="cdpl-tour-stage mx-auto max-w-7xl py-8 sm:py-12 md:py-16">
          <div className="cdpl-tour-intro px-4 text-center sm:px-6 lg:px-8">
            {data.eyebrow && <p className="mb-3 text-sm font-semibold text-slate-600">{data.eyebrow}</p>}
            <h2
              id={`${id}-heading`}
              className="text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl xl:text-5xl xl:leading-[1.1]"
            >
              <Heading text={data.heading} />
            </h2>
            {data.intro && (
              <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                <Rich text={data.intro} />
              </p>
            )}
          </div>

          <div className="cdpl-tour-window">
            <ul
              id={`${id}-topics`}
              className="cdpl-tour-track relative mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 sm:scroll-px-6 sm:px-6 lg:grid lg:grid-cols-3 lg:gap-6 lg:px-8"
            >
              {data.cards.map(({ icon, title, description, points, tools, course }, i) => {
                const Icon = ICONS[icon];
                const taughtIn = courses.find((c) => c.link === course);
                return (
                  <li
                    key={title}
                    className="cdpl-tour-card flex w-full shrink-0 snap-start snap-always lg:w-auto"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <div className="cdpl-tour-face flex w-full flex-col rounded-3xl bg-navy p-5 text-white lg:bg-[#e1ecfa] lg:p-8 lg:text-navy">
                      <div className="flex items-center justify-between" aria-hidden="true">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand lg:h-14 lg:w-14 lg:rounded-2xl">
                          <Icon className="h-5 w-5 lg:h-7 lg:w-7" />
                        </span>
                        <span className="text-3xl font-black lg:text-5xl tabular-nums opacity-25">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl font-bold leading-snug lg:mt-6 lg:text-2xl">{title}</h3>
                      {description && (
                        <p className={`mt-3 text-base leading-relaxed opacity-90 ${points ? "max-lg:hidden" : ""}`}>
                          <Rich text={description} />
                        </p>
                      )}
                      {points && (
                        <ul className="mt-3 space-y-2 lg:mt-4">
                          {points.map((p) => (
                            <li key={p} className="flex items-start gap-2 text-sm font-medium leading-snug">
                              <Check className="mt-px h-4 w-4 shrink-0 text-brand" strokeWidth={3} aria-hidden="true" />
                              <span>
                                <Rich text={p} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {(tools || taughtIn) && (
                        <div className="mt-auto pt-4 lg:pt-5">
                          {tools && <ToolChips tools={tools} />}
                          {taughtIn && (
                            <p className="mt-3 border-t border-current/20 pt-3 text-sm lg:mt-4">
                              Taught in <strong className="font-bold">{taughtIn.title}</strong>{" "}
                              <span className="whitespace-nowrap">· {taughtIn.duration}</span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <CarouselControls
              trackId={`${id}-topics`}
              labels={data.cards.map((c) => c.title)}
              className="mt-4 px-4 sm:px-6 lg:hidden"
            />
            <div aria-hidden="true" className="cdpl-tour-bar hidden h-1.5 overflow-hidden rounded-full bg-[#d3e2f6]">
              <div className="cdpl-tour-fill h-full origin-left rounded-full bg-brand" />
            </div>
          </div>

          <div className="cdpl-tour-close mt-6 px-4 text-center sm:px-6">
            {data.outro && (
              <p className="text-base font-semibold text-slate-800 max-lg:hidden">
                <Rich text={data.outro} />
              </p>
            )}
            <CtaButtons actions={data.ctas} source={`${sourceName} - Why Section`} className="lg:mt-4" />
            <ul className="mt-6 flex items-center justify-center gap-6" aria-label="CDPL certifications">
              {CREDENTIALS.map((c) => (
                <li key={c.src}>
                  <Image {...c} alt={c.alt} className="h-10 w-auto object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {data.extras && (
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <ContentBlocks blocks={data.extras} />
        </div>
      )}
    </section>
  );
}
