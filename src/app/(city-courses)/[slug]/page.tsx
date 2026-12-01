import React from "react";
import type { Metadata } from "next";
import type { CourseData } from "@/types/course-data";
import { courseData } from "@/data/cities";
import { generateMetadata as generateSEOMetadata } from "@/lib/metadata-generator";
import {
  generateCourseSchema,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateCityCoursePageSchema,
} from "@/lib/schema-generators";
import JsonLd from "@/components/JsonLd";
import { isTier1Slug, getCityFromSlug, isExcludedFamilySlug } from "@/lib/city-tiers";
import { getCityLocalContent, getCourseCityFaqs } from "@/data/cities/local-content";
// BLG-200: use permanentRedirect (308) instead of redirect (307 default).
// The plural ↔ singular fallback below was emitting 307s, which Google
// does not honour for SEO weight transfer; 308 triggers consolidation.
import { permanentRedirect, notFound } from "next/navigation";

import HeroSection from "@/components/city-courses/HeroSection";
// Sections imported directly — next/dynamic(ssr:true) only added client Suspense
// boundaries that caused a hydration layout shift (see BLG-010 / commit 5ffc1db).
import CourseOverviewSection from "@/components/city-courses/CourseOverviewSection";
import CurriculumSection from "@/components/city-courses/CurriculumSection";
import ProjectsSection from "@/components/city-courses/ProjectsSection";
import WhyChooseSection from "@/components/city-courses/WhyChooseSection";
import CareerPathSection from "@/components/city-courses/CareerPathSection";
import FaqSection from "@/components/city-courses/FaqSection";
import CtaSection from "@/components/city-courses/CtaSection";
import {
  LocalGuideBody,
  LocalGuideClosing,
  LocalGuideIntro,
  LocalGuideMobileBar,
} from "@/components/city-courses/LocalGuideSection";
import { dataScienceProgrammes, getLocalGuide } from "@/data/cities/local-guides";

// Helper: interpolate {location_name} with actual location
function interpolateLocation(text: string, location: string): string {
  return text.replace(/{location_name}/g, location).replace(/{city}/g, location);
}

import NotFoundPage from "@/components/NotFoundPage";
import { SITE_STATS } from "@/lib/site-stats";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Helper: fetch by the object's internal `slug`
//
// City-wide content from local-content.ts is merged in here, on top of the page
// built in src/data/cities (template + that city's overrides).
// `CourseData` has carried localJobMarketInsight / localizedFaqs since April
// 2026 and the components already render them — but across all 765 records
// they were filled in zero times, which is why every city page reads as the
// same template with the name swapped. See src/data/cities/local-content.ts.
function getByInternalSlug(slug: string): CourseData | undefined {
  const key = slug.toLowerCase();
  const base = Object.values(courseData).find(
    (c) => c.slug.toLowerCase() === key
  );
  if (!base) return undefined;

  // A hand-written guide page carries only its own FAQs (doc 25 §6b).
  const guide = getLocalGuide(base.slug);
  if (guide) return { ...base, localizedFaqs: guide.faqs };

  const local = getCityLocalContent(getCityFromSlug(base.slug));
  // FAQs written for this one page (fees, duration, placement for this course
  // in this city) lead, ahead of the city-wide set or, for cities with no local
  // content, the course's default set. Keyed by slug — see COURSE_CITY_FAQS
  // for why they must not live in the city-wide list.
  const pageFaqs = getCourseCityFaqs(base.slug);
  if (!local && pageFaqs.length === 0) return base;

  const merged: CourseData = {
    ...base,
    localizedFaqs: [...pageFaqs, ...(local ? local.faqs : base.faqsContent.faqs)],
  };
  if (local) merged.localJobMarketInsight = local.jobMarketInsight;
  return merged;
}

// Helper: Convert duration string to ISO 8601 duration (approximate)
// e.g., "12 weeks" -> "P12W"
function parseDuration(durationStr: string): string | undefined {
  const num = durationStr.match(/\d+/)?.[0];
  if (num && durationStr.toLowerCase().includes("week")) {
    return `P${num}W`;
  }
  if (num && durationStr.toLowerCase().includes("month")) {
    return `P${num}M`;
  }
  return undefined;
}

// SEO metadata from the matched course - Enhanced
export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let data = getByInternalSlug(slug);

  // Fallback check for alternative singular/plural slugs
  if (!data) {
    let altSlug = '';
    if (slug.includes("-courses-in-")) {
      altSlug = slug.replace("-courses-in-", "-course-in-");
    } else if (slug.includes("-course-in-")) {
      altSlug = slug.replace("-course-in-", "-courses-in-");
    }
    if (altSlug) {
      data = getByInternalSlug(altSlug);
    }
  }

  if (!data) {
    return {
      title: "Course Not Found | CDPL",
      description: "The requested course page could not be found. Browse our available courses in software testing, automation, and development.",
    };
  }

  // Extract city from location
  const city = data.location || "";

  // Build keywords array from metadata.keywords string
  const baseKeywords = data.metadata.keywords
    ? data.metadata.keywords.split(',').map(k => k.trim())
    : [];

  // Add additional keywords
  const additionalKeywords = [
    data.courseName,
    `${data.courseName} course`,
    `${data.courseName} training`,
    city ? `${data.courseName} ${city}` : "",
    city ? `${city} training` : "",
    city ? `${city} courses` : "",
    "CDPL courses",
    "software testing",
    "automation training",
    "QA training",
    "tech courses India"
  ].filter(Boolean);

  const allKeywords = [...baseKeywords, ...additionalKeywords];

  // Only Tier 1 cities are indexable — see src/lib/city-tiers.ts. The other ~735
  // city pages are near-identical location swaps of the same template and were
  // splitting each other's ranking signals (96 URLs competed for "data science
  // course in mumbai" alone, at 1,212 impressions and zero clicks). They stay
  // reachable for anyone holding a direct link; they just leave the index.
  const indexable = isTier1Slug(data.slug);

  // Enhanced metadata using generateSEO
  return generateSEOMetadata({
    title: data.metadata.title,
    description: data.metadata.description,
    keywords: allKeywords,
    url: `/${slug}`,
    image: data.heroImage || "/og-images/og-image-courses.webp",
    type: "website",
    noindex: !indexable,
  });
}

// Only prebuild pages using each object's internal `slug`
export async function generateStaticParams() {
  return Object.values(courseData).map((c) => ({ slug: c.slug.toLowerCase() }));
}

// Optional hard lock:
// export const dynamicParams = false;

export default async function CoursePage({ params, searchParams }: PageProps): Promise<React.ReactNode> {
  const { slug } = await params;

  // T-15: a retired course family 404s outright - no redirect, because
  // forwarding "web development in Thane" to a software-testing page is an
  // irrelevant redirect Google treats as a soft 404 and the visitor bounces.
  //
  // This catches the singular form directly. The plural spelling is rewritten
  // to the singular by a next.config.ts redirect that runs at the edge before
  // this code, so it arrives here as a 301 -> 404 hop rather than a direct
  // 404. Same end state; removing those config rules would make it one hop.
  if (isExcludedFamilySlug(slug)) {
    notFound();
  }

  let data = getByInternalSlug(slug);

  // If not found, try the singular/plural version and redirect if it exists
  if (!data) {
    let altSlug = '';
    if (slug.includes("-courses-in-")) {
      altSlug = slug.replace("-courses-in-", "-course-in-");
    } else if (slug.includes("-course-in-")) {
      altSlug = slug.replace("-course-in-", "-courses-in-");
    }

    if (altSlug) {
      const altData = getByInternalSlug(altSlug);
      if (altData) {
        // BLG-200: 308 Permanent Redirect to the canonical version.
        // Was `redirect()` which defaults to 307 Temporary — Google
        // wouldn't consolidate ranking signal across that.
        permanentRedirect(`/${altSlug}`);
      }
    }
    
    // Still not found after alternative check? Return proper 404
    notFound();
  }

  const city = data.location || "";
  const guide = getLocalGuide(data.slug);
  const programmes = guide ? dataScienceProgrammes() : [];

  // --- Structured Data Generation ---

  // 1. Breadcrumb Schema (Standalone as it's often preferred separate)
  const breadcrumbItems = data.breadcrumbs
    ? data.breadcrumbs.map((b) => ({ name: b.label, url: b.href }))
    : [
      { name: "Home", url: "/" },
      { name: "Courses", url: "/courses" },
      { name: data.courseName, url: `/${data.slug}` },
    ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);

  // 2. Full 8-Point Schema Consolidation
  const learningOutcomes = data.courseOverviewContent.modules.flatMap(m => m.topics).slice(0, 10);

  const faqs = (data.localizedFaqs || data.faqsContent.faqs).map(f => ({
    question: f.question,
    answer: f.answer
  }));

  const consolidatedSchemas = generateCityCoursePageSchema({
    name: data.metadata.title,
    description: data.metadata.description,
    slug: data.slug,
    url: `/${data.slug}`,
    level: data.courseDetails.level,
    learningOutcomes: learningOutcomes,
    prerequisites: ["Basic computer knowledge"],
    duration: parseDuration(data.courseDetails.duration),
    // No price: no city page shows one, and Google requires structured data
    // to describe visible content. courseDetails.price is also unconfirmed
    // (Cycle 4 C4-26); real, visible prices return with R7, schema included.
    rating: SITE_STATS.rating,
    reviewCount: (data.localizedTestimonials?.length || 0) > 0 ? data.localizedTestimonials?.length : SITE_STATS.reviewCount,
    reviews: data.localizedTestimonials?.map(t => ({
      author: t.author,
      rating: t.rating,
      text: t.text
    })),
    localInsight: data.localJobMarketInsight,
  }, faqs, city, guide ? { listName: `Data science programmes at CDPL for ${city} learners`, courses: programmes } : undefined);

  const ctaSection = (
    <CtaSection data={{
      ...data,
      ctaContent: {
        ...data.ctaContent,
        title: interpolateLocation(data.ctaContent.title, city),
        subtitle: interpolateLocation(data.ctaContent.subtitle, city),
        description: interpolateLocation(data.ctaContent.description, city),
      }
    }} />
  );
  const guideSource = `(${city} ${data.courseName}) - Local Guide`;

  return (
    <>
      <JsonLd id={`course-${slug}-breadcrumb`} schema={breadcrumbSchema} />
      {consolidatedSchemas.map((schema, index) => (
        <JsonLd key={`course-${slug}-schema-${index}`} id={`course-${slug}-schema-${index}`} schema={schema} />
      ))}

      {guide ? (
        <div>
          <div className="overflow-hidden">
            <HeroSection data={data} />
            <LocalGuideIntro guide={guide} />
            <LocalGuideBody guide={guide} programmes={programmes} source={guideSource} />
            <CurriculumSection data={data} />
            <ProjectsSection data={data} />
            <div id="faq" className="scroll-mt-24">
              <FaqSection data={data} />
            </div>
            <LocalGuideClosing guide={guide} source={guideSource} />
            {ctaSection}
          </div>
          <LocalGuideMobileBar source={guideSource} />
        </div>
      ) : (
        <div className="overflow-hidden">
          <HeroSection data={data} />
          <CourseOverviewSection data={data} />
          <CurriculumSection data={data} />
          <ProjectsSection data={data} />
          <WhyChooseSection data={data} />
          <CareerPathSection data={data} />
          <FaqSection data={data} />
          {ctaSection}
        </div>
      )}
    </>
  );
}
