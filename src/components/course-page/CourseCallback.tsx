import SimpleLeadForm from "@/components/forms/SimpleCourseLeadForm";
import { Heading, Rich } from "@/components/ui/Rich";
import { CourseSection } from "./parts/Section";
import { ICONS, tileColour } from "./parts/icons";
import type { CourseCallback as Callback } from "@/types/course-page";
import type { SectionProps } from "./types";

/** Callback form as its own section, for courses whose hero has no form. */
export default function CourseCallback({ id, tone, data, courseName, sourceName }: SectionProps<Callback>) {
  return (
    <CourseSection id={id} tone={tone}>
      <div className="relative isolate overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-100/80 via-white to-orange-100/60 p-5 sm:p-8 lg:p-12">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 id={`${id}-heading`} className="text-headline text-slate-900">
              <Heading text={data.heading} />
            </h2>
            {data.intro && (
              <p className="mt-4 text-lead text-slate-600">
                <Rich text={data.intro} />
              </p>
            )}
            <ul className="mt-6 space-y-3">
              {data.points.map(({ icon, text }, i) => {
                const Icon = ICONS[icon];
                return (
                  <li key={text} className="flex items-center gap-3 text-body text-slate-700">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${tileColour(i)}`} aria-hidden="true">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <Rich text={text} />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* The contact API routes leads on this exact source string. */}
          <SimpleLeadForm source={`${sourceName} - Hero Section`} courseName={courseName} />
        </div>
      </div>
    </CourseSection>
  );
}
