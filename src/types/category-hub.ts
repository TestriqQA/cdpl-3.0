// Content shape for the shared category-hub template (src/components/category-hub).
// One CategoryHubContent per hub lives in src/data/hubs/<category>.ts. Sections the
// hubs share with course pages reuse the course-page types and components.

import type {
  CourseCta,
  CourseFaq,
  CourseHero,
  CourseProjects,
  CourseTestimonials,
  IconItem,
  SectionBase,
  Text,
} from "@/types/course-page";
import type { CourseCategoryKey } from "@/data/courses/registry";
import type { CourseCardData } from "@/components/courses/CourseCard";

export type HubCourses = SectionBase & {
  /** Rendered with the site-wide CourseCard. */
  items: CourseCardData[];
};

/** What the category teaches, one card per topic. */
export type HubTraining = SectionBase & {
  cards: (IconItem & {
    /** Tool names with a logo in HubTraining. */
    tools?: string[];
    /** Link of the course in this hub that teaches the topic; its name and hours are shown. */
    course?: string;
  })[];
};

export type HubShowcase = SectionBase & {
  items: {
    title: string;
    /** Industry, length and level, e.g. "Retail · 2–3 weeks · Intermediate". */
    meta: string;
    description: Text;
    deliverables: string[];
    tools: string[];
    /** 16:9, 1280 × 720 or larger. */
    image: { src: string; alt: string };
  }[];
};

/** One step of a learning path: what it covers and which courses teach it. */
export type HubPathStage = {
  title: string;
  description: Text;
  /** Short topic chips (keywords from the courses' syllabi). */
  topics: string[];
  courses: { title: string; href: string }[];
};

/**
 * The order to take the category's courses in, linking to each course page
 * for its full syllabus.
 */
export type HubLearningPath = SectionBase & { stages: HubPathStage[] };

export type HubCareerPath = {
  role: string;
  trending?: boolean;
  demandLevel?: string;
  experience?: string;
  description: Text;
  salaryRange?: string;
  skills: string[];
  responsibilities?: string[];
  opportunities?: string[];
  hiringCompanies?: string[];
};

export type HubCareer = SectionBase & { paths: HubCareerPath[] };

/** A plain h2 section (rendered by HubText), optionally with one image. */
export type HubTextSection = SectionBase & {
  image?: { src: string; alt: string; width: number; height: number };
};

export type CategoryHubContent = {
  /** Key into COURSE_CATEGORIES in src/data/courses/registry.ts. */
  category: CourseCategoryKey;
  /** Prefix for lead "source" strings, e.g. "Business Intelligence Course Category Page". */
  sourceName: string;
  seo: { title: string; description: string; keywords?: string[]; image: string; noindex?: boolean };
  hero: CourseHero;
  /** Photo filling the right half of the hero. */
  heroImage: { src: string; alt: string };
  why?: HubTraining;
  courses: HubCourses;
  /** Short answer sections right after the course grid, in order. */
  afterCourses?: { id: string; data: HubTextSection }[];
  path?: HubLearningPath;
  testimonials?: CourseTestimonials;
  projects?: CourseProjects;
  /** Case-study version of `projects`; use one or the other. */
  showcase?: HubShowcase;
  career?: HubCareer;
  /** "Where we teach": the campus and online delivery, linking to the city page. */
  where?: HubTextSection;
  faq: CourseFaq;
  cta: CourseCta;
  /** Phone-width WhatsApp + call bar that stays at the bottom of the screen. */
  mobileContactBar?: boolean;
};
