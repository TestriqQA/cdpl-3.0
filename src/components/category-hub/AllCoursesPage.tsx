import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CourseTestimonials from "@/components/course-page/CourseTestimonials";
import CourseFaq from "@/components/course-page/CourseFaq";
import CourseCta from "@/components/course-page/CourseCta";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { CourseSection, SPACE, SectionHeader } from "@/components/course-page/parts/Section";
import { ICONS } from "@/components/course-page/parts/icons";
import { Heading } from "@/components/ui/Rich";
import { allCoursesPage as page, courseSubjects, type CourseSubject } from "@/data/hubs/all-courses";
import CourseFinder from "./CourseFinder";
import CourseTabs from "./CourseTabs";
import HubCourseCard from "./HubCourseCard";
import HubHero from "./HubHero";

const { sourceName } = page;

function SubjectPanel({ subject }: { subject: CourseSubject }) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <p className="text-base text-blue-100">{subject.intro}</p>
        <Link
          href={subject.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
        >
          More about {subject.name}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {subject.courses.map((c) => (
          <HubCourseCard
            key={c.link}
            course={c}
            popular={false}
            source={`${sourceName} - Courses Section - ${c.title} - Download Syllabus`}
          />
        ))}
      </div>
    </>
  );
}

/** /courses: every course by subject, in the look of the category hubs. */
export default function AllCoursesPage() {
  return (
    <div>
      <HubHero hero={page.hero} image={page.heroImage} sourceName={sourceName} topLevel />

      <section id="courses" aria-labelledby="courses-heading" className="scroll-mt-32 bg-navy">
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${SPACE.section}`}>
          <header className="mx-auto mb-10 max-w-3xl text-center">
            <h2 id="courses-heading" className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              <Heading text={page.courses.heading} />
            </h2>
            <p className="mt-4 text-base leading-7 text-blue-100 sm:text-lg">{page.courses.intro}</p>
          </header>
          <CourseTabs
            label="Course subjects"
            tabs={courseSubjects.map((s) => {
              const Icon = ICONS[s.icon];
              return {
                key: s.key,
                label: s.name,
                count: s.courses.length,
                icon: <Icon className="h-5 w-5" />,
                panel: <SubjectPanel subject={s} />,
              };
            })}
          />
        </div>
      </section>

      <CourseSection id="where-to-start" tone="white">
        <SectionHeader id="where-to-start" heading={page.start.heading} intro={page.start.intro} />
        <div className={SPACE.body}>
          <CourseFinder
            routes={page.start.routes}
            help={
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="font-bold text-navy">{page.start.help.text}</p>
                <CtaButtons
                  actions={page.start.help.ctas}
                  source={`${sourceName} - Course Finder`}
                  tone="brand"
                  center={false}
                />
              </div>
            }
          />
        </div>
      </CourseSection>
      <CourseTestimonials id="testimonials" tone="muted" data={page.testimonials} sourceName={sourceName} />
      <CourseFaq id="faqs" tone="white" data={page.faq} />
      <CourseCta id="contact" tone="muted" data={page.cta} sourceName={sourceName} />
    </div>
  );
}
