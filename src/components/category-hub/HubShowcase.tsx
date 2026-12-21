import Image from "next/image";
import { Check } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import ContentBlocks from "@/components/course-page/parts/ContentBlocks";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { CourseSection, SPACE, SectionHeader, SectionOutro } from "@/components/course-page/parts/Section";
import type { SectionProps } from "@/components/course-page/types";
import type { HubShowcase as Showcase } from "@/types/category-hub";
import CarouselControls from "./CarouselControls";
import ToolChips from "./ToolChips";

/** Portfolio projects as case studies: a picture, what is tested, and what the learner keeps. */
export default function HubShowcase({ id, tone, data, sourceName }: SectionProps<Showcase>) {
  return (
    <CourseSection id={id} tone={tone}>
      <SectionHeader id={id} eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />

      <ul
        id={`${id}-list`}
        className={`${SPACE.body} relative flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:gap-6 [&::-webkit-scrollbar]:hidden`}
      >
        {data.items.map((p) => {
          return (
            <li
              key={p.title}
              className="flex w-full shrink-0 snap-start snap-always flex-col overflow-hidden rounded-3xl bg-[#e1ecfa]"
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm font-semibold text-slate-600">{p.meta}</p>
                <h3 className="mt-1 text-xl font-bold leading-snug text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 max-sm:hidden">
                  <Rich text={p.description} />
                </p>
                <p className="mt-3 text-sm font-bold text-navy">What you keep for your portfolio</p>
                <ul className="mb-4 mt-2 space-y-1.5">
                  {p.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm leading-snug text-slate-800">
                      <Check className="mt-px h-4 w-4 shrink-0 text-brand" strokeWidth={3} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <ToolChips tools={p.tools} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <CarouselControls trackId={`${id}-list`} labels={data.items.map((p) => p.title)} className="mt-4 lg:hidden" />

      <ContentBlocks blocks={data.extras} />
      <SectionOutro text={data.outro} />
      <CtaButtons actions={data.ctas} source={`${sourceName} - Projects Section`} className={SPACE.block} />
    </CourseSection>
  );
}
