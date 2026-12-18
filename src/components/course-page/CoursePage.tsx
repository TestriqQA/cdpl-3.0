import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import StickyNav from "@/components/stickynav/StickyNav";
import { generateMetadata as generateSEOMetadata } from "@/lib/metadata-generator";
import { getCourse } from "@/data/courses/registry";
import type { CourseContent, CourseSectionId } from "@/types/course-page";
import { courseSchemas } from "./schema";
import CourseHero from "./CourseHero";
import CourseStats from "./CourseStats";
import CourseWhy from "./CourseWhy";
import CourseCurriculum from "./CourseCurriculum";
import CourseTools from "./CourseTools";
import CourseRoadmap from "./CourseRoadmap";
import CourseProjects from "./CourseProjects";
import CourseCallback from "./CourseCallback";
import CourseTestimonials from "./CourseTestimonials";
import CourseCareer from "./CourseCareer";
import CourseAudience from "./CourseAudience";
import CourseLocation from "./CourseLocation";
import CourseFaq from "./CourseFaq";
import CourseCta from "./CourseCta";
import type { Tone } from "./parts/Section";
import { logosFromTools } from "./parts/toolLogos";

/** Page metadata for a course, from its content file. */
export function courseMetadata(course: CourseContent): Metadata {
  const { href } = getCourse(course.slug);
  return generateSEOMetadata({
    title: course.seo.title,
    description: course.seo.description,
    keywords: course.seo.keywords,
    url: href,
    image: course.seo.image,
  });
}

/**
 * Shared course page. Sections appear in the course's `sectionOrder`, or in the
 * default order, and only when the course has content for them; the sticky nav
 * lists exactly the sections shown.
 */
export default function CoursePage({ course }: { course: CourseContent }) {
  const { categoryInfo } = getCourse(course.slug);
  const shared = { courseName: course.courseName, sourceName: course.sourceName };

  const allSections: (Section | undefined)[] = [
    course.stats && { id: "program-stats", label: "Real Metrics", render: (p: Base) => <CourseStats {...p} data={course.stats!} /> },
    course.why && { id: "why-master-program", label: "Why Master Program", render: (p: Base) => <CourseWhy {...p} data={course.why!} /> },
    course.curriculum && { id: "curriculum", label: "Curriculum", render: (p: Base) => <CourseCurriculum {...p} data={course.curriculum!} /> },
    course.tools && { id: "tools", label: "Tools", render: (p: Base) => <CourseTools {...p} data={course.tools!} /> },
    course.roadmap && { id: "roadmap", label: "Roadmap", render: (p: Base) => <CourseRoadmap {...p} data={course.roadmap!} /> },
    course.projects && { id: "projects", label: "Projects", render: (p: Base) => <CourseProjects {...p} data={course.projects!} toolLogos={logosFromTools(course.tools?.items)} /> },
    course.callback && { id: "callback", render: (p: Base) => <CourseCallback {...p} data={course.callback!} /> },
    course.testimonials && { id: "testimonials", label: "Reviews", render: (p: Base) => <CourseTestimonials {...p} data={course.testimonials!} /> },
    course.career && { id: "career", label: "Career & Salary", render: (p: Base) => <CourseCareer {...p} data={course.career!} /> },
    course.audience && { id: "who-should-enroll", label: "Enroll", render: (p: Base) => <CourseAudience {...p} data={course.audience!} /> },
    course.location && { id: "location", label: "Location", render: (p: Base) => <CourseLocation {...p} data={course.location!} /> },
    { id: "faqs", label: "FAQs", render: (p: Base) => <CourseFaq id={p.id} tone={p.tone} data={course.faq} /> },
  ];

  // A course can reorder its sections (sectionOrder). Unknown or missing ids
  // fall back to the default order, so no section is ever dropped.
  const byId = new Map<CourseSectionId, Section>();
  for (const s of allSections) if (s) byId.set(s.id, s);
  const order = [...new Set([...(course.sectionOrder ?? DEFAULT_ORDER), ...DEFAULT_ORDER])];
  const sections = order.map((id) => byId.get(id)).filter((s): s is Section => Boolean(s));

  const navItems = [...sections.flatMap(({ id, label }) => (label ? [{ id, label: course.navLabels?.[id] ?? label }] : [])), { id: "contact", label: "Contact" }];

  const schemas = courseSchemas(course);

  return (
    <>
      {schemas.map((schema, i) => (
        <JsonLd key={`course-schema-${i}`} id={`course-schema-${i}`} schema={schema} />
      ))}

      <CourseHero
        hero={course.hero}
        courseName={course.courseName}
        sourceName={course.sourceName}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: categoryInfo.name, href: categoryInfo.href },
          { label: course.hero.breadcrumb },
        ]}
      />

      {/* Section nav: off-flow, slides in under the site header once the hero is passed. */}
      <div className="hidden md:block">
        <StickyNav items={navItems} reveal />
      </div>

      {sections.map(({ id, render }, i) => (
        <Fragment key={id}>{render({ id, tone: toneAt(i), ...shared })}</Fragment>
      ))}

      <CourseCta id="contact" tone={toneAt(sections.length)} data={course.cta} {...shared} />
    </>
  );
}

// The hero is white, so backgrounds alternate muted / white from the first
// body section through the closing band: every section boundary changes tone.
const toneAt = (i: number): Tone => (i % 2 === 0 ? "muted" : "white");

/** Default section order; a course's `sectionOrder` overrides it. */
const DEFAULT_ORDER: CourseSectionId[] = [
  "program-stats",
  "why-master-program",
  "curriculum",
  "tools",
  "roadmap",
  "projects",
  "callback",
  "testimonials",
  "career",
  "who-should-enroll",
  "location",
  "faqs",
];

type Base = { id: CourseSectionId; tone: Tone; courseName?: string; sourceName: string };
/** A section without a label is left out of the sticky nav. */
type Section = { id: CourseSectionId; label?: string; render: (p: Base) => ReactNode };
