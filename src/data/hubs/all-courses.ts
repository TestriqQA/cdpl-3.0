// Content of the All Courses page (/courses). The courses themselves come from
// the category hubs, so a course is only ever edited in one place.

import { COURSE_CATEGORIES, type CourseCategoryKey } from "@/data/courses/registry";
import { HUB_PAGES } from "@/data/hubs/hub-pages";
import type { CourseCardData } from "@/components/courses/CourseCard";
import type { IconName } from "@/components/course-page/parts/icons";
import type { CourseCta, CourseFaq, CourseHero, CourseTestimonials, CtaAction } from "@/types/course-page";

const ST = COURSE_CATEGORIES["software-testing"].href;
const DSML = COURSE_CATEGORIES["ds-ml"].href;
const BI = COURSE_CATEGORIES.bi.href;
const DM = COURSE_CATEGORIES["digital-marketing"].href;
const AI = COURSE_CATEGORIES.ai.href;
const CS = COURSE_CATEGORIES["cyber-security"].href;

const SUBJECTS: { key: CourseCategoryKey; icon: IconName; intro: string }[] = [
  { key: "software-testing", icon: "clipboardCheck", intro: "Manual testing, Selenium automation, API, ETL and database testing." },
  { key: "ds-ml", icon: "lineChart", intro: "Python, machine learning, deep learning and generative AI." },
  { key: "bi", icon: "pieChart", intro: "Excel, SQL, Power BI, Tableau, Python and big data." },
  { key: "ai", icon: "brain", intro: "Prompt engineering and generative AI, with three projects." },
  { key: "digital-marketing", icon: "megaphone", intro: "SEO, social media, paid ads and analytics, with AI tools." },
  { key: "cyber-security", icon: "shieldCheck", intro: "Defensive security, from networking basics to SOC work." },
];

export type CourseSubject = {
  key: CourseCategoryKey;
  name: string;
  href: string;
  icon: IconName;
  intro: string;
  courses: CourseCardData[];
};

export const courseSubjects: CourseSubject[] = SUBJECTS.map(({ key, icon, intro }) => ({
  key,
  icon,
  intro,
  name: COURSE_CATEGORIES[key].name,
  href: COURSE_CATEGORIES[key].href,
  courses: HUB_PAGES[key].hub.courses.items,
}));

/** Python Programming is listed under two subjects but is one course. */
export const courseCount = new Set(courseSubjects.flatMap((s) => s.courses.map((c) => c.title))).size;

const hero: CourseHero = {
  breadcrumb: "Courses",
  h1: "Find the Right [[IT Course]] for Your Career",
  subtitle: `${courseCount} courses in software testing, data science, data analytics, AI, digital marketing and cyber security. Learn live online or at our Mira Road centre in Mumbai.`,
  ctas: [{ label: "Talk to Expert", kind: "expert", primary: true }],
};

type RouteStop = { title: string; href: string; level: string; hours: number; why: string; learn: string[] };

/** One answer of the course finder: the courses to take, in order. */
export type CourseRoute = {
  goal: string;
  stops: RouteStop[];
  /** What happens inside the course, on routes with a single one. */
  stages?: { title: string; text: string }[];
  finish: { label: string; text: string };
};

/** A course on a route; its name, level and hours come from its card. */
function stop(href: string, why: string, learn: string[]): RouteStop {
  const card = courseSubjects.flatMap((s) => s.courses).find((c) => c.link === href);
  if (!card) throw new Error(`No course card links to ${href}`);
  return { title: card.title, href, level: card.level, hours: parseInt(card.duration, 10), why, learn };
}

const ROLES = "Roles this builds towards";

// The skills come from each course's syllabus in src/data/courses, the roles
// from the hubs' career sections and the course pages.
const routes: CourseRoute[] = [
  {
    goal: "I am new to IT and do not code",
    stops: [
      stop(`${ST}/manual-testing-course`, "It begins with the basics and needs no coding.", ["Test cases", "Bug tracking in Jira", "API checks in Postman"]),
      stop(`${ST}/automation-testing-course`, "Add this once you know testing. You learn the Java or Python you need along the way.", ["Java or Python", "Selenium", "TestNG or PyTest"]),
    ],
    finish: { label: ROLES, text: "Manual Tester, QA Engineer, Automation Test Engineer" },
  },
  {
    goal: "I like numbers and reports",
    stops: [
      stop(`${BI}/data-analytics-and-visualization`, "Start in the tool most offices already use.", ["PivotTables", "Power Query", "Dashboards"]),
      stop(`${BI}/power-bi-course`, "Then build interactive reports and share them online.", ["Data modelling", "DAX", "Power BI Service"]),
    ],
    finish: {
      label: "Want to become a data analyst?",
      text: `Take the [90-hour Hero Program](${BI}/data-analytics) instead. It also covers SQL, Tableau and Python.`,
    },
  },
  {
    goal: "I want to build machine learning models",
    stops: [
      stop(`${DSML}/machine-learning-course`, "It teaches Python from the start, so you do not need to know it first.", ["Python and pandas", "Statistics", "scikit-learn models"]),
      stop(`${DSML}/generative-ai-course`, "Go deeper once you know Python and machine learning basics.", ["Deep learning", "Text processing", "Image processing"]),
    ],
    finish: { label: ROLES, text: "Data Scientist, Machine Learning Engineer" },
  },
  {
    goal: "I want to use AI in my work",
    stops: [
      stop(`${AI}/prompt-engineering-course`, "No coding or AI background needed. You finish three projects.", ["How AI models work", "Writing good prompts", "Image and video tools"]),
    ],
    stages: [
      { title: "See how AI works", text: "AI basics, machine learning and large language models" },
      { title: "Practise with the tools", text: "Prompts for text, images, speech and video" },
      { title: "Build a final project", text: "A real-world AI project and your CDPL certificate" },
    ],
    finish: { label: "What you take away", text: "AI skills you can use in the job you have or the one you want" },
  },
  {
    goal: "I want to grow my business online",
    stops: [
      stop(`${DM}/ai-in-digital-marketing`, "Made for owners who want to promote their own brand.", ["SEO basics", "Google and Facebook ads", "Email and WhatsApp"]),
    ],
    stages: [
      { title: "Know your customer", text: "Buyer personas, competitors and your value proposition" },
      { title: "Get found", text: "SEO, social media, Google and Facebook ads" },
      { title: "See what works", text: "Conversion tracking, dashboards and email automation" },
    ],
    finish: { label: "What you take away", text: "The skills to plan and run your own marketing" },
  },
  {
    goal: "I want to work in cyber security",
    stops: [
      stop(
        `${CS}/cyber-security-professional-course`,
        `Six months from the basics to SOC work. Want to try the subject first? Take the [3-month Foundation Programme](${CS}/cyber-security-foundation-course) instead.`,
        ["Log search in Splunk", "Alert triage", "Vulnerability scans"],
      ),
    ],
    stages: [
      { title: "First 3 months: Foundation", text: "Networking, Linux, Windows and your first labs" },
      { title: "Next 3 months: SOC skills", text: "Splunk, Microsoft Sentinel and incident response" },
      { title: "Career preparation", text: "Resume, GitHub portfolio and interview practice" },
    ],
    finish: { label: ROLES, text: "SOC Analyst (L1), Junior Cybersecurity Analyst" },
  },
];

const start = {
  heading: "Not Sure [[Where to Start]]?",
  intro: "Pick the line that sounds most like you. We will show you what to take, and in what order.",
  help: { text: "Still not sure?", ctas: [{ label: "Talk to Expert", kind: "expert" }] satisfies CtaAction[] },
  routes,
};

const testimonials: CourseTestimonials = {
  eyebrow: "Student Reviews",
  heading: "What Learners Say About [[CDPL]]",
  intro: "Google reviews from CDPL learners across our courses.",
};

const faq: CourseFaq = {
  intro: "Quick answers about levels, class formats, certificates and career support.",
  items: [
    {
      question: "Do I need prior experience to enroll?",
      answer:
        "No. Most of our courses are for beginners and start from the basics. A few, such as Advanced Automation Testing, API Testing and ETL Testing, are intermediate, and Deep Learning, NLP and Generative AI is advanced: it expects Python and machine learning basics. Each course card shows its level.",
    },
    {
      question: "Are classes online or in a classroom?",
      answer:
        "Both. You can join live online or study at our Mira Road centre in Mumbai. Weekday and weekend batches are available; ask us for the current schedule.",
    },
    {
      question: "How long do the courses take?",
      answer:
        "They run from 15 hours (API Testing) to 360 hours over 14 months (Master Cybersecurity Professional Programme). Each course card shows its hours.",
    },
    {
      question: "Will I receive a certificate upon completion?",
      answer:
        "Yes. You receive a CDPL certificate when you complete the course. Each certificate has a QR code that employers can check on our certificate validation page.",
    },
    {
      question: "What kind of career support do you provide?",
      answer:
        "We help with your resume, LinkedIn profile, portfolio and mock interviews. We do not guarantee a job or a salary.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "Yes. We provide a transparent, time-bound refund window. Please review the refund policy on the course page for exact timelines and eligibility.",
    },
  ],
};

export const ALL_COURSES_SEO = {
  title: "All Courses — Software Testing, Data Science, BI & AI",
  description: `Compare ${courseCount} courses in software testing, data science, data analytics, AI, digital marketing and cyber security. Live online or at Mira Road, Mumbai.`,
  image: "/og-images/courses-og.webp",
  keywords: ["software testing courses", "data science training", "business intelligence courses", "it courses mumbai", "tech courses with placement"],
};

export const allCoursesPage = {
  sourceName: "All Courses Page",
  hero,
  heroImage: {
    src: "/events/industrial-visit-sdsm-college-palghar/sdsm-IV.jpg",
    alt: "College students with the CDPL team during a visit to the CDPL office",
  },
  courses: {
    heading: "Explore [[All Courses]]",
    intro: "Choose a subject to see its courses, with the hours and level of each one.",
  },
  start,
  testimonials,
  faq,
  cta: {
    ...HUB_PAGES["software-testing"].hub.cta,
    heading: "Start Your [[Learning Journey]] Today!",
  } satisfies CourseCta,
};
