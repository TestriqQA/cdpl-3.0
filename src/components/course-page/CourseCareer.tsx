import Image from "next/image";
import type { ReactNode } from "react";
import {
  BadgeCheck,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  Bug,
  Code2,
  Database,
  FileSpreadsheet,
  Gauge,
  Infinity as InfinityIcon,
  LayoutDashboard,
  Megaphone,
  Plug,
  Presentation,
  ShieldCheck,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import CtaButtons from "./parts/CtaButtons";
import ContentBlocks from "./parts/ContentBlocks";
import { CARD, CourseSection, GRID_GAP, IconTile, SPACE, SectionHeader, SectionOutro } from "./parts/Section";
import { tileColour } from "./parts/icons";
import { COMPANY_LOGOS } from "./parts/companyLogos";
import type { CourseCareer as Career } from "@/types/course-page";
import type { SectionProps } from "./types";

// Icon picked from the job title. First match wins, so the specific words
// ("security", "automation", "api") come before the general "test" / "qa".
const ROLE_ICONS: [RegExp, LucideIcon][] = [
  [/security/i, ShieldCheck],
  [/devops/i, InfinityIcon],
  [/performance/i, Gauge],
  [/integration/i, Plug],
  [/automation/i, Bot],
  [/\bapi\b/i, Webhook],
  [/\bbi\b|dashboard/i, LayoutDashboard],
  [/analytics engineer|data engineer|etl/i, Workflow],
  [/sdet|developer|programmer/i, Code2],
  [/\bqa\b|quality|test/i, Bug],
  [/machine learning|\bai\b|\bml\b|prompt/i, Brain],
  [/marketing|seo|social|content/i, Megaphone],
  [/\bmis\b|reporting/i, FileSpreadsheet],
  [/business/i, Presentation],
  [/analyst|analytics|visuali[sz]ation/i, BarChart3],
  [/data|database|sql/i, Database],
];

function roleIcon(role: string): LucideIcon {
  return ROLE_ICONS.find(([re]) => re.test(role))?.[1] ?? Briefcase;
}

// Desktop width per role card, so a short list fills one centred row.
const ROLE_WIDTH: Record<number, string> = {
  2: "lg:w-[calc(50%-10px)]",
  3: "lg:w-[calc(33.333%-13.34px)]",
  4: "lg:w-[calc(25%-15px)]",
  5: "lg:w-[calc(20%-16px)]",
  6: "lg:w-[calc(33.333%-13.34px)]",
};

const LOGO_WIDTH: Record<number, string> = {
  5: "lg:w-1/5",
  6: "lg:w-1/6",
  7: "lg:w-1/7",
  8: "lg:w-1/8",
};

function GroupLabel({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3
      id={id}
      className="flex items-center gap-4 text-center text-label uppercase tracking-wider text-slate-500 before:h-px before:flex-1 before:bg-slate-200 after:h-px after:flex-1 after:bg-slate-200"
    >
      {children}
    </h3>
  );
}

export default function CourseCareer({ id, tone, data, courseName, sourceName }: SectionProps<Career>) {
  const roles = data.roles.map((r) => (typeof r === "string" ? { title: r } : r));
  const detailed = roles.some((r) => r.description || r.salary);
  const roleWidth = detailed
    ? "w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]"
    : `w-[calc(50%-8px)] sm:w-[calc(33.333%-13.34px)] ${ROLE_WIDTH[roles.length] ?? "lg:w-[calc(25%-15px)]"}`;
  const companies = data.companies ?? [];

  return (
    <CourseSection id={id} tone={tone}>
      <SectionHeader id={id} eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />

      <section aria-labelledby={`${id}-roles`} className={SPACE.body}>
        <GroupLabel id={`${id}-roles`}>{data.rolesTitle}</GroupLabel>
        <ul className={`mt-6 flex flex-wrap justify-center ${GRID_GAP}`}>
          {roles.map((r, i) => {
            const Icon = roleIcon(r.title);
            return (
              <li
                key={r.title}
                className={`${CARD} ${roleWidth} flex flex-col p-5 transition-colors duration-300 hover:border-orange-200 ${
                  detailed ? "" : "items-center text-center"
                }`}
              >
                <IconTile className={tileColour(i)}>
                  <Icon className="h-5 w-5" />
                </IconTile>
                <span className="mt-3 text-title-sm text-slate-900">{r.title}</span>
                {r.salary && (
                  <span className="mt-2 inline-flex w-fit rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    {r.salary}
                  </span>
                )}
                {r.description && (
                  <p className="mt-2 text-body-sm text-slate-600">
                    <Rich text={r.description} />
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        {data.rolesBadges && data.rolesBadges.length > 0 && (
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {data.rolesBadges.map((b) => (
              <li
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-semibold text-slate-700"
              >
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        )}
      </section>

      {companies.length > 0 && (
        <section aria-labelledby={`${id}-companies`} className={SPACE.block}>
          <GroupLabel id={`${id}-companies`}>{data.companiesTitle}</GroupLabel>
          {/* The name stays as text for search engines and screen readers. */}
          <ul className={`${CARD} mt-6 flex flex-wrap justify-center p-3 sm:p-4`}>
            {companies.map((c) => {
              const logo = COMPANY_LOGOS[c.toLowerCase()];
              return (
                <li
                  key={c}
                  className={`flex h-24 w-1/2 flex-col items-center justify-center gap-2 rounded-xl px-3 text-center transition-colors hover:bg-orange-50 sm:w-1/4 ${
                    LOGO_WIDTH[companies.length] ?? ""
                  }`}
                >
                  {logo && (
                    <Image src={logo} alt="" width={112} height={32} className="h-8 w-auto max-w-[7rem] object-contain" />
                  )}
                  <span className={logo ? "text-caption font-semibold text-slate-500" : "text-label text-slate-800"}>{c}</span>
                </li>
              );
            })}
          </ul>
          {data.companiesNote && (
            <p className={`${SPACE.note} text-center text-body-sm text-slate-600`}>{data.companiesNote}</p>
          )}
        </section>
      )}

      <ContentBlocks blocks={data.extras} />
      <SectionOutro text={data.outro} />
      <CtaButtons actions={data.ctas} courseName={courseName} source={`${sourceName} - Career Section`} className={SPACE.block} />
    </CourseSection>
  );
}
