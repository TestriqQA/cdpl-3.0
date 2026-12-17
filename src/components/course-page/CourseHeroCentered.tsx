import Image from "next/image";
import type { ReactNode } from "react";
import { Heading, Rich } from "@/components/ui/Rich";
import CtaButtons from "./parts/CtaButtons";
import { ICONS, tileColour } from "./parts/icons";
import { TOOL_LOGOS } from "./parts/toolLogos";
import type { CourseHero as Hero } from "@/types/course-page";

/** Hero with `layout: "centered"`: no form, on a drifting brand gradient. */
export default function CourseHeroCentered({
  hero,
  breadcrumb,
  courseName,
  source,
}: {
  hero: Hero;
  breadcrumb: ReactNode;
  courseName?: string;
  source: string;
}) {
  return (
    <section
      id="hero"
      aria-labelledby="course-hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-orange-100/70 via-white to-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-50 sm:opacity-100">
        <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] animate-[cdpl-drift_9s_ease-in-out_infinite] rounded-full bg-brand-200/50 blur-3xl" />
        <div className="absolute left-1/2 -top-48 h-96 w-[44rem] -translate-x-1/2 animate-[cdpl-drift_12s_ease-in-out_-6s_infinite] rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute -right-32 -top-20 h-[30rem] w-[30rem] animate-[cdpl-drift_10s_ease-in-out_-3s_infinite] rounded-full bg-brand-300/35 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(15_23_42/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pb-14 md:pb-16 lg:px-8">
        {breadcrumb}

        <div className="relative mt-8 text-center sm:mt-12">
          <h1 id="course-hero-heading" className="cdpl-hero-slide mx-auto max-w-4xl text-balance text-display text-slate-900">
            <Heading
              text={hero.h1}
              accentClassName="cdpl-hero-shimmer"
            />
          </h1>
          <p className="cdpl-hero-slide mx-auto mt-5 max-w-3xl text-pretty text-lead text-slate-700">
            <Rich text={hero.subtitle} />
          </p>
          <CtaButtons actions={hero.ctas} courseName={courseName} source={source} tone="brand" className="cdpl-hero-cta mt-8" />

          {hero.tools && hero.tools.length > 0 && (
            <ul aria-label="Tools you will learn" className="mt-8 flex justify-center gap-3 sm:gap-5">
              {hero.tools.map((name, i) => {
                const logo = TOOL_LOGOS[name.toLowerCase()];
                return (
                  <li
                    key={name}
                    className="flex w-14 animate-[cdpl-track-pop_0.5s_cubic-bezier(0.34,1.56,0.64,1)_both] flex-col items-center gap-1.5 text-xs font-semibold text-slate-600"
                    style={{ animationDelay: `${350 + i * 90}ms` }}
                  >
                    {logo && (
                      <span
                        className="grid h-12 w-12 animate-[cdpl-tool-bob_3.2s_ease-in-out_infinite] place-items-center rounded-xl border border-white bg-white/90 shadow-md shadow-orange-900/10 transition duration-200 hover:scale-110 hover:shadow-lg"
                        style={{ animationDelay: `${1000 + i * 220}ms` }}
                      >
                        <Image src={logo} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                      </span>
                    )}
                    <span className="whitespace-nowrap">{name}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {hero.highlights && hero.highlights.length > 0 && (
          <ul className="mx-auto mt-12 grid max-w-5xl gap-x-6 gap-y-3 text-sm font-semibold text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
            {hero.highlights.map((h, i) => {
              const item = typeof h === "string" ? { text: h, icon: "check" as const } : h;
              const Icon = ICONS[item.icon];
              return (
                <li
                  key={item.text}
                  className="group flex animate-[cdpl-track-rise_0.45s_cubic-bezier(0.16,1,0.3,1)_both] items-center gap-3"
                  style={{ animationDelay: `${650 + i * 70}ms` }}
                >
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 ${tileColour(i)}`} aria-hidden="true">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <Rich text={item.text} />
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
