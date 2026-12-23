// What each category hub (src/app/courses/[category]/page.tsx) renders: its
// content and its JSON-LD.

import { generateCourseListHubSchema, type HubCourseSchemaItem } from "@/lib/schema-generators";
import { COURSES, type CourseCategoryKey, type CourseSlug } from "@/data/courses/registry";
import type { CategoryHubContent } from "@/types/category-hub";
import type { CourseContent } from "@/types/course-page";
import { aiHub } from "@/data/hubs/ai";
import { biHub } from "@/data/hubs/bi";
import { cyberSecurityHub } from "@/data/hubs/cyber-security";
import { digitalMarketingHub } from "@/data/hubs/digital-marketing";
import { dsMlHub } from "@/data/hubs/ds-ml";
import { softwareTestingHub } from "@/data/hubs/software-testing";
import { aiCourse } from "@/data/courses/ds-ml/ai-course";
import { dataScienceCourse } from "@/data/courses/ds-ml/data-science-course";
import { dataVisualizationInRProgrammingCourse } from "@/data/courses/ds-ml/data-visualization-in-r-programming";
import { generativeAiCourse } from "@/data/courses/ds-ml/generative-ai-course";
import { machineLearningCourse } from "@/data/courses/ds-ml/machine-learning-course";
import { machineLearningUsingPythonCourse } from "@/data/courses/ds-ml/machine-learning-using-python";
import { pythonCourse } from "@/data/courses/software-testing/python-course";

type Schemas = ReturnType<typeof generateCourseListHubSchema>;

export type HubPage = {
  hub: CategoryHubContent;
  /** Prefix of each JSON-LD script's id and React key. */
  schemaId: string;
  schemas: () => Schemas;
};

const faqsOf = (hub: CategoryHubContent) => hub.faq.items.map((f) => ({ question: f.question, answer: f.answer }));

// The course pages the data science hub's cards link to; each one's own
// schema description is reused so the hub and the course page describe a
// course the same way.
const DS_ML_COURSE_PAGES: CourseContent[] = [
  aiCourse,
  dataScienceCourse,
  dataVisualizationInRProgrammingCourse,
  generativeAiCourse,
  machineLearningCourse,
  machineLearningUsingPythonCourse,
  pythonCourse,
];

const dsMlPageFor = (href: string) =>
  DS_ML_COURSE_PAGES.find((c) => COURSES[c.slug as CourseSlug]?.href === href);

/** A hub's courses exactly as its cards state them. */
export const cardItems = (hub: CategoryHubContent): HubCourseSchemaItem[] =>
  hub.courses.items.map((card) => ({
    name: card.title,
    description: card.description,
    url: card.link,
    level: card.level,
    hours: parseInt(card.duration, 10),
  }));

/** The data science hub's courses as its cards state them; also used by the DS city guides. */
export const dsMlCourseItems = (): HubCourseSchemaItem[] =>
  cardItems(dsMlHub).map((item) => ({
    ...item,
    description: dsMlPageFor(item.url)?.schema.description ?? item.description,
  }));

const hubSchemas = (
  hub: CategoryHubContent,
  page: { url: string; listName: string; breadcrumb: string; courses?: HubCourseSchemaItem[] },
): Schemas =>
  generateCourseListHubSchema(
    {
      name: `${hub.seo.title} | CDPL`,
      description: hub.seo.description,
      url: page.url,
      listName: page.listName,
      courses: page.courses ?? cardItems(hub),
    },
    faqsOf(hub),
    [
      { name: "Home", url: "/" },
      { name: "Courses", url: "/courses" },
      { name: page.breadcrumb, url: page.url },
    ],
  );

export const HUB_PAGES = {
  // National category page; the Mumbai classroom offer is
  // /software-testing-course-in-mumbai, linked from the hero note.
  "software-testing": {
    hub: softwareTestingHub,
    schemaId: "software-testing-schema",
    schemas: () =>
      hubSchemas(softwareTestingHub, {
        url: "/courses/software-testing-course",
        listName: "Software Testing Courses at CDPL",
        breadcrumb: "Software Testing Course",
      }),
  },

  "ds-ml": {
    hub: dsMlHub,
    schemaId: "ds-ml-schema",
    schemas: () =>
      hubSchemas(dsMlHub, {
        url: "/courses/ds-ml-courses",
        listName: "Data Science Courses at CDPL",
        breadcrumb: "Data Science & ML Courses",
        courses: dsMlCourseItems(),
      }),
  },

  bi: {
    hub: biHub,
    schemaId: "bi-schema",
    schemas: () =>
      hubSchemas(biHub, {
        url: "/courses/bi-courses",
        listName: "Business Intelligence Courses at CDPL",
        breadcrumb: "BI Courses",
      }),
  },

  "digital-marketing": {
    hub: digitalMarketingHub,
    schemaId: "dm-schema",
    schemas: () =>
      hubSchemas(digitalMarketingHub, {
        url: "/courses/digital-marketing-courses",
        listName: "Digital Marketing Courses at CDPL",
        breadcrumb: "Digital Marketing Courses",
      }),
  },

  ai: {
    hub: aiHub,
    schemaId: "ai-schema",
    schemas: () =>
      hubSchemas(aiHub, {
        url: "/courses/artificial-intelligence-courses",
        listName: "Artificial Intelligence Courses at CDPL",
        breadcrumb: "Artificial Intelligence Courses",
      }),
  },

  "cyber-security": {
    hub: cyberSecurityHub,
    schemaId: "cyber-security-schema",
    schemas: () =>
      hubSchemas(cyberSecurityHub, {
        url: "/courses/cyber-security-courses",
        listName: "Cyber Security Courses at CDPL",
        breadcrumb: "Cyber Security",
      }),
  },
} satisfies Record<CourseCategoryKey, HubPage>;
