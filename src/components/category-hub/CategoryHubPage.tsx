import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import { generateStaticPageMetadata } from "@/lib/metadata-generator";
import { COURSE_CATEGORIES } from "@/data/courses/registry";
import CourseWhy from "@/components/course-page/CourseWhy";
import CourseProjects from "@/components/course-page/CourseProjects";
import CourseTestimonials from "@/components/course-page/CourseTestimonials";
import CourseFaq from "@/components/course-page/CourseFaq";
import CourseCta from "@/components/course-page/CourseCta";
import type { Tone } from "@/components/course-page/parts/Section";
import type { CategoryHubContent } from "@/types/category-hub";
import HubHero from "./HubHero";
import HubTraining from "./HubTraining";
import HubShowcase from "./HubShowcase";
import HubCourses from "./HubCourses";
import HubPath from "./HubPath";
import HubCareer from "./HubCareer";
import HubText from "./HubText";
import HubMobileContactBar from "./HubMobileContactBar";

/** Page metadata for a hub (" | CDPL" is appended by generateStaticPageMetadata). */
export function hubMetadata(hub: CategoryHubContent): Metadata {
  return generateStaticPageMetadata({
    title: hub.seo.title,
    description: hub.seo.description,
    keywords: hub.seo.keywords,
    url: COURSE_CATEGORIES[hub.category].href,
    image: hub.seo.image,
    noindex: hub.seo.noindex,
  });
}

/**
 * Shared category hub. Built from the course-page
 * sections plus hub-only ones: course cards, a learning path and career paths. JSON-LD stays in each hub's page.tsx.
 */
export default function CategoryHubPage({ hub }: { hub: CategoryHubContent }) {
  const { sourceName } = hub;
  const sections = (
    [
      hub.hero.features?.length && {
        id: "key-facts",
        render: (p: Base) => (
          <CourseWhy {...p} data={{ heading: hub.hero.featuresTitle ?? "Key facts", cards: hub.hero.features! }} />
        ),
      },
      ...(hub.afterCourses ?? []).map(({ id, data }) => ({ id, render: (p: Base) => <HubText {...p} data={data} /> })),
      hub.why && {
        id: "why",
        // Its "explore courses" button now points up the page.
        render: (p: Base) => (
          <div className="[&_.lucide-arrow-down]:rotate-180">
            <HubTraining {...p} data={hub.why!} courses={hub.courses.items} />
          </div>
        ),
      },
      hub.path && {
        id: "curriculum",
        render: (p: Base) => (
          <div className="[&_h2]:text-balance">
            <HubPath {...p} data={hub.path!} />
          </div>
        ),
      },
      hub.testimonials && {
        id: "testimonials",
        render: (p: Base) => <CourseTestimonials {...p} data={hub.testimonials!} />,
      },
      hub.showcase && {
        id: "projects",
        render: (p: Base) => <HubShowcase {...p} data={hub.showcase!} />,
      },
      hub.projects && {
        id: "projects",
        // Four projects fill one row instead of leaving one alone on the second.
        render: (p: Base) => (
          <div
            className={
              hub.projects!.items.length % 4 === 0
                ? "[&>section>div>ul]:lg:grid-cols-2 [&>section>div>ul]:xl:grid-cols-4"
                : ""
            }
          >
            <CourseProjects {...p} data={hub.projects!} />
          </div>
        ),
      },
      hub.career && { id: "career", render: (p: Base) => <HubCareer {...p} data={hub.career!} /> },
      hub.where && { id: "where-we-teach", render: (p: Base) => <HubText {...p} data={hub.where!} /> },
      { id: "faqs", render: (p: Base) => <CourseFaq id={p.id} tone={p.tone} data={hub.faq} /> },
    ] as (Section | undefined)[]
  ).filter((s): s is Section => Boolean(s));

  // One wrapper so the mobile contact bar (sticky, last child) stays on screen
  // for the whole hub and stops above the footer.
  return (
    <div>
      <HubHero hero={hub.hero} image={hub.heroImage} sourceName={sourceName} />

      <HubCourses id="courses" data={hub.courses} sourceName={sourceName} />

      {sections.map(({ id, render }, i) => (
        <Fragment key={id}>{render({ id, tone: toneAt(i), sourceName })}</Fragment>
      ))}

      <CourseCta id="contact" tone={toneAt(sections.length)} data={hub.cta} sourceName={sourceName} />

      {hub.mobileContactBar && <HubMobileContactBar />}
    </div>
  );
}

// The navy course band follows the hero; backgrounds alternate from there.
const toneAt = (i: number): Tone => (i % 2 === 0 ? "white" : "muted");

type Base = { id: string; tone: Tone; sourceName: string };
type Section = { id: string; render: (p: Base) => ReactNode };
