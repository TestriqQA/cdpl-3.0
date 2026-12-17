import React from "react";
import { Award, Clock, MapPin, Users, type LucideIcon } from "lucide-react";
import ReviewsMarquee from "../sections/ReviewMarque";
import { Rich } from "@/components/ui/Rich";
import { CARD, CourseSection, GRID_GAP, IconTile, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { tileColour } from "@/components/course-page/parts/icons";

interface Reason {
  icon: "Award" | "Users" | "Clock" | "MapPin" | string;
  title: string;
  stats: string;
  description: string;
}

interface WhyChooseContent {
  title: string;
  subtitle: string;
  reasons: Reason[];
}

interface WhyChooseSectionProps {
  data: {
    whyChooseContent: WhyChooseContent;
    location?: string;
    localJobMarketInsight?: string;
    localSalaryInsight?: string;
  };
}

const REASON_ICONS: Record<string, LucideIcon> = { Award, Users, Clock, MapPin };

const STATS = [
  { number: "{studentsPlaced}", label: "Students Placed" },
  { number: "{rating}", label: "Average Rating" },
  { number: "Live", label: "Trainer-Led Classes" },
  { number: "Same Fee", label: "Online or Classroom" },
];

const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ data }) => {
  const { whyChooseContent, location, localJobMarketInsight: marketInsight, localSalaryInsight: salaryInsight } = data;
  const id = "why-choose";

  return (
    <CourseSection id={id} tone="white">
      <SectionHeader
        id={id}
        eyebrow="Why Choose Us"
        heading={whyChooseContent?.title ?? "Why Choose Us"}
        intro={whyChooseContent?.subtitle || undefined}
      />

      <div className={SPACE.body}>
        <ReviewsMarquee />
      </div>

      {/* Local Industry Pulse - localized insight */}
      {(marketInsight || salaryInsight) && (
        <div className={`${SPACE.body} overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-lg sm:p-10`}>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-white" aria-hidden="true">
              <MapPin className="h-7 w-7" />
            </span>
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">Local Industry Pulse: {location}</h3>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-300">
                {marketInsight && <p>{marketInsight}</p>}
                {salaryInsight && (
                  <p className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white">
                    <Award className="h-5 w-5 text-brand" aria-hidden="true" />
                    {salaryInsight}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <ul className={`${SPACE.body} grid grid-cols-1 ${GRID_GAP} sm:grid-cols-2 lg:grid-cols-4`}>
        {(whyChooseContent?.reasons ?? []).map((reason, index) => {
          const Icon = REASON_ICONS[reason.icon] ?? Award;
          return (
            <li key={index} className={`${CARD} flex flex-col p-6 transition-colors hover:border-orange-200`}>
              <IconTile className={tileColour(index)}>
                <Icon className="h-5 w-5" />
              </IconTile>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{reason.title}</h3>
              <span className="mt-2 w-fit rounded-full bg-orange-50 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                {reason.stats}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{reason.description}</p>
            </li>
          );
        })}
      </ul>

      <dl className={`${SPACE.body} grid grid-cols-2 ${GRID_GAP} lg:grid-cols-4`}>
        {STATS.map((stat) => (
          <div key={stat.label} className={`${CARD} p-6 text-center`}>
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                <Rich text={stat.number} />
              </span>
              <span className="mx-auto mt-3 block h-1 w-10 rounded-full bg-brand" aria-hidden="true" />
              <span className="mt-3 block text-sm font-semibold text-slate-600">{stat.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </CourseSection>
  );
};

export default WhyChooseSection;
