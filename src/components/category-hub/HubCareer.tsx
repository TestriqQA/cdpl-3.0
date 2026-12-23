import type { CSSProperties } from "react";
import { ChevronDown, Flag } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import ContentBlocks, { Points } from "@/components/course-page/parts/ContentBlocks";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { CourseSection, SPACE, SectionHeader, SectionOutro } from "@/components/course-page/parts/Section";
import type { SectionProps } from "@/components/course-page/types";
import type { HubCareer as Career, HubCareerPath } from "@/types/category-hub";

/** Height of one step on wide screens; the trail between two dots rises by the same amount. */
const RISE = 48;

// Steps deepen from pale blue to navy as the salary goes up.
const STEPS = [
  { box: "bg-[#e1ecfa] text-navy", soft: "text-slate-700", chip: "bg-white text-navy" },
  { box: "bg-[#bcd3f0] text-navy", soft: "text-slate-800", chip: "bg-white/80 text-navy" },
  { box: "bg-[#3a6299] text-white", soft: "text-blue-50", chip: "bg-white/15 text-white" },
  { box: "bg-navy text-white", soft: "text-blue-100", chip: "bg-white/15 text-white" },
];

/** Top of a range such as "₹8L - ₹25L+" or "₹4-8 LPA". */
const topSalary = (p: HubCareerPath) => Math.max(0, ...(p.salaryRange?.match(/\d+/g) ?? []).map(Number));

/** Career roles as a climb: one step per role, lowest salary first, joined by a trail to the flag. */
export default function HubCareer({ id, tone, data, sourceName }: SectionProps<Career>) {
  const paths = [...data.paths].sort((a, b) => topSalary(a) - topSalary(b));
  const last = paths.length - 1;

  return (
    <CourseSection id={id} tone={tone}>
      <SectionHeader id={id} eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />

      <ol
        className={`cdpl-climb ${SPACE.body} grid gap-4 pl-9 lg:gap-5 lg:pl-0 lg:pt-6 ${last === 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
      >
        {paths.map((p, i) => {
          const step = STEPS[i === last ? 3 : Math.min(i, 2)];
          return (
            <li
              key={p.role}
              className="relative lg:mt-[var(--drop)]"
              style={{ "--drop": `${(last - i) * RISE}px` } as CSSProperties}
            >
              {i < last && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.4rem] top-8 h-[calc(100%+1rem)] border-l-2 border-dashed border-brand lg:hidden"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute left-1/2 hidden w-[calc(100%+1.25rem)] overflow-visible text-brand lg:block"
                    style={{ height: RISE, top: -RISE - 20 }}
                  >
                    <path
                      d="M0 100 C 45 100, 55 0, 100 0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeDasharray="7 6"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </>
              )}
              <span
                aria-hidden="true"
                className={`absolute z-10 grid place-items-center rounded-full bg-brand text-white ring-4 ring-white ${
                  i === last
                    ? "-left-[2.3rem] top-5 h-8 w-8 lg:-top-10 lg:left-1/2 lg:h-10 lg:w-10 lg:-translate-x-1/2"
                    : "-left-[1.8rem] top-7 h-4 w-4 lg:-top-7 lg:left-1/2 lg:-translate-x-1/2"
                }`}
              >
                {i === last && <Flag className="h-4 w-4 lg:h-5 lg:w-5" />}
              </span>

              <div className={`cdpl-climb-step h-full rounded-2xl p-6 lg:pt-8 ${step.box}`}>
                {p.salaryRange && (
                  <p className="text-2xl font-extrabold tracking-tight xl:text-[1.7rem]">{p.salaryRange}</p>
                )}
                <h3 className="mt-2 text-lg font-bold leading-snug">{p.role}</h3>
                {p.experience && <p className={`mt-0.5 text-sm ${step.soft}`}>{p.experience}</p>}
                <p className={`mt-3 text-sm leading-relaxed ${step.soft}`}>
                  <Rich text={p.description} />
                </p>
                {p.skills.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key skills">
                    {p.skills.map((s) => (
                      <li key={s} className={`rounded-md px-2 py-1 text-xs font-medium ${step.chip}`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                )}

                {Boolean(p.responsibilities?.length) && (
                  <details className="group mt-4">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                      What you&apos;ll do
                      <span className="sr-only"> as a {p.role}</span>
                      <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="[&_*]:!text-inherit">
                      <Points points={p.responsibilities} />
                      <div className="mt-3 space-y-1">
                        <InlineList title="Industries" items={p.opportunities} />
                        <InlineList title="Hiring" items={p.hiringCompanies} />
                      </div>
                    </div>
                  </details>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <ContentBlocks blocks={data.extras} />
      <SectionOutro text={data.outro} />
      <CtaButtons
        actions={data.ctas?.map((a, i) => (i === 0 ? a : { ...a, quiet: true }))}
        source={`${sourceName} - Career Section`}
        className="mt-6 sm:gap-x-6"
      />
    </CourseSection>
  );
}

/** A short list as one line of text: "Title: a · b · c". */
function InlineList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <p className="text-sm leading-relaxed text-slate-600">
      <span className="font-semibold text-slate-800">{title}: </span>
      {items.join(" · ")}
    </p>
  );
}
