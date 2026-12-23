import type { CourseSlug } from "./registry";

/** The AI tag shown on each course's card. */
const AI_TAGS: Record<CourseSlug, string> = {
  "manual-testing-course": "AI-Assisted Testing",
  "automation-testing-course": "AI-Assisted Testing",
  "advance-manual-automation-testing": "AI-Assisted Testing",
  "advance-software-testing": "AI-Assisted Testing",
  "api-testing": "AI-Assisted Testing",
  "etl-testing": "AI-Assisted Testing",
  "sdet-course": "AI-Assisted Testing",
  "dbms-course": "AI Tools",
  "java-course": "AI Tools",
  "python-course": "AI Tools",
  "ai-course": "AI & ML",
  "data-science-course": "AI & ML",
  "machine-learning-course": "AI & ML",
  "machine-learning-using-python": "AI & ML",
  "data-visualization-in-r-programming": "AI & ML",
  "generative-ai-course": "Gen AI",
  "data-analytics": "AI-Powered Analytics",
  "data-analytics-python": "AI-Powered Analytics",
  "data-analytics-with-tableau": "AI-Powered Analytics",
  "data-analytics-and-visualization": "AI-Powered Analytics",
  "power-bi-course": "AI-Powered Analytics",
  "masters-in-data-engineering": "AI-Powered Analytics",
  "digital-marketing-course": "AI-Powered",
  "ai-in-digital-marketing": "AI-Powered",
  "ai-bootcamp": "AI-Powered",
  "prompt-engineering-course": "Gen AI Tools",
  "cyber-security-foundation-course": "AI Tools",
  "cyber-security-professional-course": "AI Tools",
  "cyber-security-master-program": "AI Security",
};

/** The tag for a course page URL. */
export const aiTagFor = (href: string): string | undefined => AI_TAGS[href.split("/").pop() as CourseSlug];
