import ContentBlocks from "@/components/course-page/parts/ContentBlocks";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { SPACE, SectionOutro } from "@/components/course-page/parts/Section";
import type { SectionProps } from "@/components/course-page/types";
import { Heading, Rich } from "@/components/ui/Rich";
import type { HubCourses as Courses } from "@/types/category-hub";
import HubCourseCard from "./HubCourseCard";

const learners = (students?: string) => Number(students?.replace(/\D/g, "") || 0);

/** Nearly every course is flagged popular, so only the two with the most learners show it. */
function popularLinks(items: Courses["items"]) {
  return items
    .filter((c) => c.popular && learners(c.students) > 0)
    .sort((a, b) => learners(b.students) - learners(a.students))
    .slice(0, 2)
    .map((c) => c.link);
}

/** The category's courses on a navy band, like the homepage course section. */
export default function HubCourses({ id, data, sourceName }: Omit<SectionProps<Courses>, "tone">) {
  const popular = popularLinks(data.items);

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-32 bg-navy">
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${SPACE.section}`}>
        <header className="mx-auto max-w-3xl text-center">
          {data.eyebrow && <p className="mb-2 text-sm font-semibold text-blue-100">{data.eyebrow}</p>}
          <h2 id={`${id}-heading`} className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <Heading text={data.heading} />
          </h2>
          {data.intro && (
            <p className="mt-4 text-base leading-7 text-blue-100 sm:text-lg [&_a]:text-white [&_strong]:text-white">
              <Rich text={data.intro} />
            </p>
          )}
        </header>

        <div className={`${SPACE.body} flex flex-wrap justify-center gap-4 sm:gap-6`}>
          {data.items.map((c) => (
            <div key={c.link} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]">
              <HubCourseCard
                course={c}
                popular={popular.includes(c.link)}
                source={`${sourceName} - Courses Section - ${c.title} - Download Syllabus`}
              />
            </div>
          ))}
        </div>

        <div className="[&>div>h3]:text-white [&>p]:text-blue-100 [&>p_a]:text-white [&>p_strong]:text-white">
          <ContentBlocks blocks={data.extras} />
          <SectionOutro text={data.outro} />
          <CtaButtons
            actions={data.ctas}
            source={`${sourceName} - Courses Section`}
            tone="brand"
            className={SPACE.block}
          />
        </div>
      </div>
    </section>
  );
}
