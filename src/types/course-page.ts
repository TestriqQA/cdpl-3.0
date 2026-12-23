// Content shape for the shared course template (src/components/course-page).
// One CourseContent per course lives in src/data/courses/<slug>.ts.
//
// Text conventions (rendered by course-page/parts/Rich):
//   Text     — inline **bold**, *em* and [label](url) links; {rating} {ratingValue} {reviews}
//              {studentsPlaced} are replaced with the live site stats.
//   Heading  — plain text with [[key phrase]] shown in the brand colour.

import type { IconName } from "@/components/course-page/parts/icons";
import type { QA } from "@/types/faq";

export type Text = string;
export type Heading = string;

/** Body-section ids on a course page, in the order CoursePage renders them by default. */
export type CourseSectionId =
  | "program-stats"
  | "why-master-program"
  | "curriculum"
  | "tools"
  | "roadmap"
  | "projects"
  | "callback"
  | "testimonials"
  | "career"
  | "who-should-enroll"
  | "location"
  | "faqs";

export type CtaKind =
  | "enroll"
  | "syllabus"
  | "careerSession"
  /** Opens the header's "Book a Free Demo" enquiry modal. */
  | "demo"
  /** The same modal, titled "Talk to Expert" as in the header. */
  | "expert"
  | "brochure"
  | "video"
  | "scroll"
  | "tel"
  | "mailto"
  | "whatsapp"
  | "link";

export type CtaAction = {
  label: string;
  kind: CtaKind;
  /** Section id for "scroll", URL for "link" and "video" (YouTube); tel/mailto/whatsapp use site defaults when omitted. */
  href?: string;
  ariaLabel?: string;
  /** Rendered as the filled button; others are outlined. Defaults to the first action. */
  primary?: boolean;
  /** Rendered as a plain text link instead of a button. */
  quiet?: boolean;
  /** careerSession only: the modal's heading, when the button offers something more specific than a career session. */
  modalTitle?: string;
};

export type IconItem = { icon: IconName; title: string; description?: Text; points?: Text[] };

/**
 * Generic block for one-off content a course has that its section type
 * doesn't model (a prerequisites list, salary bands, a phase table…).
 * Rendered under the section body, before the outro.
 */
export type ContentBlock =
  | { kind: "cards"; title?: string; items: IconItem[] }
  | { kind: "list"; title?: string; items: Text[] }
  | { kind: "stats"; title?: string; items: { value: Text; label: string; note?: Text }[] }
  | { kind: "steps"; title?: string; items: { title: string; description?: Text; meta?: string }[] }
  | { kind: "text"; title?: string; text: Text }
  /** A real <table> (comparisons get pulled into featured snippets). The first cell of each row is its header. */
  | { kind: "table"; title?: string; columns: string[]; rows: Text[][] };

/** Fields every body section shares. */
export type SectionBase = {
  /** Small label above the heading. Only shown when set. */
  eyebrow?: string;
  heading: Heading;
  intro?: Text;
  /** One-off blocks under the section body. */
  extras?: ContentBlock[];
  /** Closing paragraph under the section body. */
  outro?: Text;
  ctas?: CtaAction[];
};

export type CourseHero = {
  /** Last breadcrumb, also the BreadcrumbList name. */
  breadcrumb: string;
  /** Pill row above the h1. */
  badges?: { icon: IconName; text: Text }[];
  h1: Heading;
  /** One line with a link under the h1 (e.g. pointing city searchers to the city page). */
  note?: { text: string; link: { label: string; href: string } };
  subtitle: Text;
  description?: Text;
  ctas: CtaAction[];
  /** Tool names shown as a logo row under the buttons; logos come from toolLogos.ts. */
  tools?: string[];
  highlights?: (Text | { icon: IconName; text: Text })[];
  /** Screen-reader heading for the feature cards. */
  featuresTitle?: string;
  features?: IconItem[];
  /** "centered": no form in the hero, text on a brand gradient. Pair it with `callback`. */
  layout?: "centered";
};

export type CourseStats = SectionBase & {
  /** value is Text so it can use {studentsPlaced} etc. */
  items: { value: Text; label: string; note?: Text }[];
  /** Footnote shown once under the grid. */
  footnote?: Text;
};

export type CourseWhy = SectionBase & {
  points?: { icon: IconName; text: Text }[];
  cards: IconItem[];
};

export type CourseCurriculum = SectionBase & {
  /**
   * "cards" (default): static grid of module cards.
   * "tracks": expandable track cards; each module is a track and its
   * submodules list is revealed on expand.
   */
  variant?: "cards" | "tracks";
  modules: {
    title: string;
    /** Track label shown on a "tracks" card, e.g. "Track 01 • 10 Modules • Certificate 1". */
    badge?: string;
    /** One-line preview shown on a collapsed "tracks" card. */
    summary?: Text;
    topics: string[];
    /** Long-form module list revealed when a "tracks" card is expanded. */
    submodules?: { title: string; description: Text }[];
    duration?: string;
    outcome?: Text;
    projects?: string[];
    /** Course that teaches this module in depth. */
    link?: { label: string; href: string };
  }[];
  /** Note that applies to every module, shown once. */
  moduleNote?: Text;
};

export type CourseTools = SectionBase & {
  /** Tools with a category are shown in groups, in first-seen order. */
  items: { name: string; logo?: string; icon?: IconName; description?: Text; category?: string }[];
  /** Small tag shown on every tool. */
  itemTag?: string;
  /** Line that applies to every tool, shown once. */
  itemNote?: Text;
};

export type CourseProjects = SectionBase & {
  items: {
    icon: IconName;
    title: string;
    description: Text;
    features?: string[];
    tags?: string[];
    meta?: string;
    /** 16:9 cover at the top of the card (needs the section's `imageSlots`). */
    image?: { src: string; alt: string };
  }[];
  /** Link shown on every project card. */
  itemLink?: { label: string; href: string };
  /** Give every card a top image slot; cards without an `image` show their icon there. */
  imageSlots?: boolean;
};

export type CourseTestimonials = SectionBase;

export type CourseCareer = SectionBase & {
  rolesTitle: string;
  /** Plain names render as chips; objects as small cards with description / salary. */
  roles: (string | { title: string; description?: Text; salary?: string })[];
  rolesBadges?: string[];
  /** Optional: without companies the roles card spans the full width. */
  companiesTitle?: string;
  companies?: string[];
  companiesNote?: string;
};

/** Callback form section, for courses with a "centered" hero. */
export type CourseCallback = { heading: Heading; intro?: Text; points: { icon: IconName; text: Text }[] };

export type CourseAudience = SectionBase & { items: IconItem[] };

/** Campus address and map; the address, hours and map come from BUSINESS_INFO. */
export type CourseLocation = Pick<SectionBase, "eyebrow" | "heading" | "intro"> & { byTrain: Text };

export type CourseRoadmap = SectionBase & {
  /** "vertical": a centred timeline whose line draws itself as the page scrolls. */
  layout?: "vertical";
  steps: { title: string; description?: Text; badge?: string; duration?: string; icon?: IconName; points?: Text[] }[];
};

export type CourseFaq = {
  heading?: Heading;
  intro?: Text;
  items: QA[];
  categories?: readonly string[];
};

export type CourseCta = {
  eyebrow?: string;
  heading: Heading;
  intro?: Text;
  actions: CtaAction[];
  highlights?: IconItem[];
  footnotes?: { icon: IconName; text: Text }[];
};

export type CourseSchemaContent = {
  /** Course and WebPage name. */
  name: string;
  description: string;
  /** ISO 8601, e.g. PT15H. */
  duration?: string;
  instructor?: string;
  howTo: { name: string; description: string; steps: { name: string; text: string }[] };
  /** Course.teaches. */
  learningOutcomes?: string[];
  /** Course.coursePrerequisites. */
  prerequisites?: string[];
  program?: { programType: string; timeToComplete?: string; occupationalCategory?: string };
};

export type CourseContent = {
  /** Key into COURSES in src/data/courses/registry.ts. */
  slug: string;
  /** Sent with every lead form; must match a SYLLABUS_LINKS key in app/api/contact/route.ts. */
  courseName: string;
  /** Prefix for lead "source" strings, e.g. "API Testing Course Page". */
  sourceName: string;
  /** Section-nav labels that differ from the template's, keyed by section id. */
  navLabels?: Record<string, string>;
  seo: { title: string; description: string; keywords?: string[]; image: string };
  schema: CourseSchemaContent;
  hero: CourseHero;
  /**
   * Optional section order for this course. Sections missing from the list are
   * appended in the default order; the default order applies when omitted.
   */
  sectionOrder?: CourseSectionId[];
  stats?: CourseStats;
  why?: CourseWhy;
  curriculum?: CourseCurriculum;
  tools?: CourseTools;
  roadmap?: CourseRoadmap;
  projects?: CourseProjects;
  callback?: CourseCallback;
  testimonials?: CourseTestimonials;
  career?: CourseCareer;
  audience?: CourseAudience;
  location?: CourseLocation;
  faq: CourseFaq;
  cta: CourseCta;
};
