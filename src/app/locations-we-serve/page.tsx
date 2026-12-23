import type { Metadata } from "next";

import { buildLocationsHierarchy } from "@/lib/locations-hierarchy";
import { generateLocationsPageAllSchemas } from "@/lib/schema-generators";
import { generateStaticPageMetadata } from "@/lib/metadata-generator";
import JsonLd from "@/components/JsonLd";

// Types
import type { CourseData } from "@/types/course-data";

// Your data (currently a Record<string, CourseData>)
import { courseData } from "@/data/cities";

// Sections imported directly — next/dynamic(ssr:true) only added client Suspense
// boundaries that caused a hydration layout shift (see BLG-010 / commit 5ffc1db).
import LocationsHeroSection from "@/components/sections/LocationsHeroSection";
import HierarchicalLocationsSection from "@/components/sections/LocationsHierarchicalLocationsSection";
import LocationsBenefitsSection from "@/components/sections/LocationsBenefitsSection";
import LocationsCtaSection from "@/components/sections/LocationsCtaSection";
import LocationsServicesSection from "@/components/sections/LocationsServicesSection";

/* --------------------------------- Metadata --------------------------------- */

// ============================================================================
// ENHANCED METADATA FOR SEO
// ============================================================================
export const metadata: Metadata = generateStaticPageMetadata({
  // generateStaticPageMetadata appends " | CDPL" to a plain string, which
  // doubled the suffix here. An absolute title opts out of that append.
  title: { absolute: "Locations We Serve | CDPL Training Across India" },
  description:
    "CDPL software testing, data science & programming courses across India — classroom training at our Mira Road campus plus live online batches for Mumbai, Thane and learners anywhere in India.",
  keywords: [
    "software testing courses locations India",
    "programming training centers Maharashtra",
    "CDPL training centers",
    "Cinute Digital locations",
    "software testing Mumbai",
    "software testing Thane",
    "software testing Mira Road",
    "training centers India",
    "course locations near me"
  ],
  url: "/locations-we-serve",
  image: "/og-images/locations-we-serve-og.webp",
});

/* ------------------------------- Utilities ------------------------------- */

function normalizeCourses(
  raw: CourseData[] | Record<string, CourseData> | undefined | null
): CourseData[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "object") return Object.values(raw);
  return [];
}

/* --------------------------------- Page --------------------------------- */

export default function LocationsWeServePage() {
  // Normalize your dataset to CourseData[]
  const courses: CourseData[] = normalizeCourses(courseData);

  // Build Country → State → District("Cities") → City hierarchy
  const countriesData = buildLocationsHierarchy(courses);

  // Extract unique locations for structured data
  const states = countriesData.flatMap(c => c.states);
  const stateNames = states.map(s => s.state);
  const cityNames = states.flatMap(s => s.districts.flatMap(d => d.cities.map(city => city.name)));

  // Generate 8-point Schemas dynamically
  const uniqueCountries = countriesData.map(c => c.country);
  const locationNames = Array.from(new Set([...uniqueCountries, ...stateNames, ...cityNames]));
  const schemas = generateLocationsPageAllSchemas(locationNames);

  return (
    <>
      {/* Enhanced JSON-LD Structured Data */}
      {schemas.map((schema: any, index: number) => (
        <JsonLd key={`locations-schema-${index}`} id={`locations-schema-${index}`} schema={schema} />
      ))}


      {/* Each section sets its own background and container. */}
      <div className="w-full bg-white" itemScope itemType="https://schema.org/WebPage">
        <meta itemProp="name" content="Locations We Serve | CDPL Training Across India" />
        <meta itemProp="description" content="CDPL courses across India: classroom training at our Mira Road campus plus live-online batches for Mumbai, Thane and learners anywhere in India." />

        <LocationsHeroSection />
        <HierarchicalLocationsSection data={countriesData} />
        <LocationsServicesSection />
        <LocationsBenefitsSection />
        <LocationsCtaSection />
      </div>
    </>
  );
}
