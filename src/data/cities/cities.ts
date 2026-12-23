// Every location that has city course pages, and which courses each one offers.
// To add a city: add it to CITIES, then add its slug to each course's list in
// COURSE_CITIES. List order is page order (sitemap, static params).
// Whether a page is indexable is decided separately in src/lib/city-tiers.ts.

import type { CityCourseKey, CityInfo } from "./types";

export const CITIES: Record<string, CityInfo> = {
  mumbai: { name: "Mumbai", state: "Maharashtra" },
  "mira-road": { name: "Mira Road", state: "Maharashtra" },
  thane: { name: "Thane", state: "Maharashtra" },
};

export const COURSE_CITIES: Record<CityCourseKey, readonly string[]> = {
  "software-testing": ["mumbai", "mira-road", "thane"],
  "data-science": ["mumbai", "mira-road", "thane"],
  "business-intelligence": ["mumbai"],
  "artificial-intelligence": ["mumbai", "thane"],
  "digital-marketing": ["mumbai", "mira-road", "thane"],
};
