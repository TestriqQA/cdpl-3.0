/**
 * Which city course pages Google may index: the single source of truth for the
 * robots tag, the sitemap and /locations-we-serve.
 *
 * In December 2026 the site went from 655 city pages to 12: near-copies that
 * brought 371 search clicks in 16 months were removed and redirected (see
 * src/data/cities/removed-pages.ts). Do not bring back a page per suburb.
 *
 * Only Mira Road is a physical CDPL campus. Other pages describe live-online
 * delivery or travel to Mira Road; they must not imply a local centre, carry a
 * local street address or emit `LocalBusiness` schema.
 */

/** The one city with a physical CDPL campus, so the only one with `LocalBusiness` schema. */
export const CAMPUS_CITY = 'mira-road';

/** Cities whose pages are all indexable. */
export const TIER_1_CITIES = ['mumbai'] as const;

export type Tier1City = (typeof TIER_1_CITIES)[number];

/**
 * Pages indexed one by one. The Software Testing, AI and Digital Marketing
 * pages for Thane stay noindex until they are rewritten to say CDPL has no
 * Thane centre; add each slug here when its new copy is live.
 */
export const INDEXABLE_SLUG_OVERRIDES: readonly string[] = [
    'data-science-course-in-mira-road',
    'software-testing-course-in-mira-road',
    'digital-marketing-course-in-mira-road',
    'data-science-course-in-thane',
];

/** Course-family prefixes used by the city slugs, e.g. `data-science-course-in-thane`. */
const SLUG_SUFFIX_RE = /-courses?-in-(.+)$/;
const SLUG_FAMILY_RE = /^(.+?)-courses?-in-/;

/**
 * Course families that stay OUT of the index regardless of city.
 *
 * `web-development`: CDPL does not currently run this course. There is no page
 * for it under /courses/, it is absent from the course menu, and across 260
 * enquiries between December 2025 and September 2026 not one person asked about
 * web development, full-stack, MERN or React — despite the Mumbai and Pune
 * pages being indexed and reachable that whole time.
 *
 * Advertising a course that cannot be delivered is the problem here, not the
 * SEO. A visitor who enquires and is told the course does not exist is a worse
 * outcome than never ranking at all. If the course is genuinely launched later,
 * remove it from this list and build a real page under /courses/ first.
 */
const EXCLUDED_FAMILIES = ['web-development'] as const;

/**
 * True when the slug belongs to a course family CDPL does not actually run.
 *
 * T-15 (local-SEO audit, Oct 2026): these pages were noindex but still served
 * 200, so Googlebot re-crawled them forever and they sat permanently in the
 * Pages report. Dec 2025 - Sep 2026 produced 260 enquiries and not one asked
 * about web development, while the Mumbai and Pune pages were indexed and
 * reachable throughout - zero demand, zero content, nothing to preserve. They
 * now 404. If the course ever launches, build /courses/web-development-course
 * first, then take the family out of EXCLUDED_FAMILIES.
 */
export function isExcludedFamilySlug(slug: string): boolean {
    const family = getFamilyFromSlug(slug);
    return !!family && (EXCLUDED_FAMILIES as readonly string[]).includes(family);
}

/**
 * The locality token from a city-page slug, or undefined if the slug is not a
 * city page. Handles both the `-course-in-` and legacy `-courses-in-` forms.
 */
export function getCityFromSlug(slug: string): string | undefined {
    const match = slug.toLowerCase().match(SLUG_SUFFIX_RE);
    return match?.[1] || undefined;
}

/** The course-family token from a city-page slug, e.g. `data-science`. */
export function getFamilyFromSlug(slug: string): string | undefined {
    const match = slug.toLowerCase().match(SLUG_FAMILY_RE);
    return match?.[1] || undefined;
}

/** Is this city page allowed in Google's index? */
export function isTier1Slug(slug: string): boolean {
    const normalised = slug.toLowerCase();

    const city = getCityFromSlug(normalised);
    if (!city) return false;

    // Checked before the override so an explicitly listed slug can never
    // resurrect a retired course family.
    const family = getFamilyFromSlug(normalised);
    if (family && (EXCLUDED_FAMILIES as readonly string[]).includes(family)) return false;

    if (INDEXABLE_SLUG_OVERRIDES.includes(normalised)) return true;

    return (TIER_1_CITIES as readonly string[]).includes(city);
}
