// Older or alternative versions of a Data Science section that several cities
// still use instead of the template's. A city picks one with `use` in
// ../overrides/data-science.ts, e.g. use: { "curriculumContent.tracks": "v2" }.
// Placeholders work the same as in the template.

import type { CourseVariants } from "../types";

export const dataScienceVariants: CourseVariants = {
  metadata: {
    keywords: {
      v2: "Data Science course {{cityLower}}, Data Science Course near {{city}}, Python, Machine Learning, AI, Data Analyst, Data Scientist, certification, online training, placement, {{city}}, {{state}}",
      v3: "Data Science course {{citySlug}}, Data Science Course near {{city}}, Python, Machine Learning, AI, Data Analyst, Data Scientist, certification, online training, placement, {{city}}, {{state}}",
    },
  },
};
