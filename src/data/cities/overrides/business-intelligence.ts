// What is different on one city's Business Intelligence page, keyed by city slug.
// A field set here replaces the template's value for that page only; `undefined`
// removes it.
// Cities with nothing different are not listed.

import type { CityOverrides } from "../types";

export const businessIntelligenceOverrides: CityOverrides = {
  mumbai: {
    heroContent: { landmarks: ["Bandra Kurla Complex (BKC)", "Lower Parel Business District", "Andheri MIDC"] },
  },
};
