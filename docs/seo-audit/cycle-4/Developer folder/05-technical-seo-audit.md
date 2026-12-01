# 5 — Technical SEO Audit

**Date:** 24 November 2026
**Method:** all 217 sitemap URLs fetched with a desktop Chrome user-agent and parsed for status, canonical, robots meta, headings, JSON-LD and payload; `robots.txt` and `sitemap.xml` fetched live; redirect behaviour tested on six entry patterns; five dynamic routes probed with deliberately non-existent slugs.
**Not measured:** field Core Web Vitals, crawl stats, index coverage and manual-action status — all **NEEDS DATA** (GSC exports). Lab Lighthouse scores are quoted from Cycle 3 (9 Nov) with their date.

## A. Crawlability and indexability

### A.1 What is correct — VERIFIED

| Check | Result |
|---|---|
| Sitemap reachable | `/sitemap.xml` → 200, 217 `<loc>` entries |
| HTTP status of every sitemap URL | **217 / 217 = 200.** No 3xx, 4xx or 5xx in the sitemap |
| Canonical tag present | **217 / 217** |
| Canonical self-referencing | **217 / 217.** Zero cross-canonical errors |
| Meta description present | **217 / 217** |
| `<h1>` present | **217 / 217** |
| Noindexed pages inside the sitemap | **0** |
| `robots.txt` | Valid; explicit allow-lists for `/_next/static/` and `/_next/image/`; disallows `/api/`, `/admin/`, `/private/`, `/cms/`, `*.json$`, `/search?*`, `/blog/search` |
| AI crawler access | **Explicitly allowed:** GPTBot, ChatGPT-User, Claude-Web, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, YouBot, Omgilibot, FacebookBot |
| `/llms.txt`, `/llms-full.txt` | Both 200 (Besant and TryCatch have neither) |
| HTTPS | Enforced site-wide |
| Trailing slash | `/courses/` → 308 → `/courses` (single hop, consistent) |
| Legacy flat course slugs *(current naming)* | `/manual-testing-course` → **single-hop 301** → `/courses/software-testing-course/manual-testing-course` |
| **Legacy flat course slugs *(original 2023-era naming)*** | ⚠ **14 of 18 return 404** — see §A.5 below. Added 25 Nov |
| Retired web-development URLs | `/web-development-course-in-mumbai` → **404** (correct today; becomes the §9 301 target on Full Stack launch) |

This is a well-maintained technical base. Cycles 1–2 did real work here and it has held — **with one gap that only surfaced when a new workbook named the original URLs (§A.5).**

### A.5 ⚠ 14 original course URLs are dead 404s — VERIFIED 25 Nov 2026, **P1**

`Sheet5` of `CDPL course Details & Fees.xlsx` is the legacy catalogue and carries a **course web page link** for each of 18 courses. These are the *original* flat slugs, a different generation from the `/manual-testing-course` form already tested above:

| | Count | Examples |
|---|---|---|
| ✅ 301 correctly | **4** | `/advanced-automation-testing/`, `/api-testing/`, `/java-programming/`, `/prompt-engineering-with-generativeai/` |
| ❌ **404** | **14** | **`/manual-software-testing/`**, **`/advanced-software-testing/`**, **`/advanced-manual-and-automation-testing-master-program/`**, `/database-management-system/`, `/python-programming/`, `/comprehensive-data-science-and-ai-master-program/`, `/deep-learning-nlp-and-generativeai/`, `/big-data-engineering/`, `/turbocharged-data-science-course/` … |

**Method:** each of the 18 URLs fetched with `curl -L` and a desktop Chrome user-agent on 25 Nov 2026; final status code, hop count and effective URL recorded. The four that work take 3 hops (non-www → www → destination); the 14 that fail take 2 hops and land on a 404. Full table: [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv).

**Why these are worth 14 redirect rules.** Each of these URLs had a **Razorpay payment link attached to it in the workbook**, which means each was a promoted, transacting page — not a draft. Anything still pointing at them (a backlink, an old brochure, a WhatsApp forward, a bookmark, a directory listing) now hits a dead end, and the three most valuable are CDPL's flagship Manual Testing page, the Advanced Software Testing page and the Master Program.

This is the same failure mode as the 272 dead `/web-development-course-in-{city}` URLs Cycle 3 found, except here the pages were real and the equity was earned. It was invisible to every previous cycle because nothing on the current site links to these URLs and they are not in the sitemap — **the only reason they are now known is that a business workbook listed them.**

**Fix:** 14 one-line 301s to the mapped targets in the CSV. No content work, no risk to the four that already redirect. Ticket **C4-39**.

⚠ **Related but not an SEO task:** those 18 payment links are tied to **superseded prices** (Manual Testing at ₹25,000 against today's ₹24,000; the Master Program at ₹1,00,000/₹70,000 against today's ₹85,000). Whoever owns the Razorpay account should check which are still active. The audit has not opened them.

### A.2 Soft 404s on five dynamic routes — VERIFIED, **P0**

Unknown slugs on five routes return **HTTP 200** with a "Not Found" page whose **canonical points at the home page**:

| Route probed | HTTP | `<title>` returned | Canonical |
|---|---|---|---|
| `/blog/{unknown}` | **200** | "Post Not Found \| CDPL Tech Blog" | `https://www.cinutedigital.com` |
| `/blog/category/{unknown}` | **200** | "Category Not Found \| CDPL Tech Blog" | `https://www.cinutedigital.com` |
| `/blog/author/{unknown}` | **200** | "Author Not Found" | `https://www.cinutedigital.com` |
| `/events/{unknown}` | **200** | "Event Not Found" | `https://www.cinutedigital.com` |
| `/mock-test/{unknown}` | **200** | (default site title) | `https://www.cinutedigital.com` |
| `/courses/{family}/{unknown}` | 404 ✅ | — | — |
| `/{unknown}-course-in-{unknown}` | 404 ✅ | — | — |

**Why this is P0 and not a tidiness issue.** Three compounding effects:

1. An **unbounded** set of URLs returns 200. Any typo, any stale external link, any scraped URL variant becomes a crawlable page.
2. Each one declares `canonical → home`, which tells Google that an unbounded set of URLs *is* the home page. That is a far stronger wrong signal than a soft 404 alone.
3. Cycle 3 (9 Nov) found **47 live examples** already in Google's hands, and GSC coverage showing 337 "crawled – not indexed" URLs. Crawl budget is being spent re-confirming that nonsense URLs are the home page.

This is unchanged from Cycle 3 and remains the highest-priority technical defect on the site.

**Fix:** each dynamic route must call `notFound()` when the slug resolves to nothing, so Next.js serves the real 404 with HTTP 404. The not-found page must not emit a canonical to the home page.

### A.3 Pages excluded from the sitemap that should not be — VERIFIED, P1

| URL(s) | Live status | Problem |
|---|---|---|
| `/mira-road-campus` | 200, **`noindex, follow`**, absent from sitemap | The campus page for a single-campus institute is switched off. See [01-business-website-analysis.md §3.1](01-business-website-analysis.md) |
| All event detail pages (10+ sampled, all 200 + `index, follow`) | Indexable but **only `/events` is in the sitemap** | CDPL's only non-replicable E-E-A-T asset has no sitemap entry and almost no internal link path |
| `/events/upcoming` | 200, `index, follow` | Indexable, not in sitemap |

**Fix:** add event detail pages and `/events/upcoming` to the sitemap; build a paginated `/events` archive; remove the `noindex` from `/mira-road-campus` once its content is finished and add it to the sitemap.

### A.4 Minor redirect chain — VERIFIED, P3

`http://cinutedigital.com/courses` takes **2 hops** (308 → `https://cinutedigital.com/courses`, then 301 → `https://www.cinutedigital.com/courses`). Every other tested entry point is single-hop. Impact is negligible — it only affects http + non-www entry — but a combined host+protocol rule would make it single-hop.

Note on 308 versus 301: protocol and trailing-slash redirects return **308**, which Google treats as equivalent to 301. Cycle 2's BLG-201 work converted the 53 configured content redirects to explicit 301. **No action needed.**

### A.5 Index-size reality check — NEEDS DATA

Cycle 3 (9 Nov, from GSC) found the index deliberately shrunk from 613 to ~251 pages, with **706 noindexed pages still being crawled** and the footer linking 4,830 times to 15 noindexed city pages. This cycle cannot re-measure any of it without a GSC Coverage export. The sitemap is now 217 URLs; whether Google's index matches is unknown.

**Required:** GSC → Pages → export all coverage reasons, plus Crawl stats.

## B. Website performance

### B.1 Payload — VERIFIED

| Page type | Median HTML | Heaviest |
|---|---|---|
| Course detail (26) | **504 KB** | 710 KB (`/courses/digital-marketing-courses/ai-in-digital-marketing`) |
| Course hub (5) | 463 KB | 488 KB |
| Blog post (94) | 350 KB | **1,083 KB** (`/blog/defect-reporting-and-tracking-in-software-testing-a-complete-guide`) |
| City page (30) | 328 KB | 378 KB |
| Home | **670 KB** | — |
| `/jobs/placements` | **939 KB** | — |
| Service page (13) | 212 KB | — |

**Assessment.** Cycle 3 measured Lighthouse **98/100/100/100** in lab on two templates, so rendering is efficient; this is a *payload* problem, not a rendering one. In a market where most prospects arrive on mid-range Android over mobile data, 500–1,000 KB of HTML consumes the INP and LCP headroom that good lab scores suggest exists. Three contributors are identifiable from the markup: the site-wide JSON-LD bundle (every page carries `EducationalOrganization`, `Organization`, `WebSite`, `SearchAction`, `Person`, `PostalAddress`, `GeoCoordinates`, `ContactPoint`, `OpeningHoursSpecification`, `Country`, `EducationalOccupationalCredential`, `ImageObject`), the ~14 navigation `<h2>` blocks, and inline data for below-fold sections.

**Field CWV: NEEDS DATA.** Required: GSC → Core Web Vitals → export mobile and desktop URL groups. Without it, no LCP/INP/CLS claim in this document would be honest.

### B.2 Images — VERIFIED

4,908 images across 217 pages. **Zero** missing an `alt` attribute. 520 have `alt=""`; Cycle 1 forensically confirmed these are correctly decorative (`aria-hidden` backdrop layers, decorations, avatars inside labelled buttons). **No action.**

Carried forward from Cycle 1–2 as still open and still asset-work rather than code-work: **BLG-053** — 73 of 113 `public/og-images/*` files are not 1200×630 (49 have a wrong ~1.5:1 ratio and will be cropped by social platforms); **BLG-052** — PNG→WebP conversion, folded into the same re-export task.

## C. Structured data

### C.1 What is emitted — VERIFIED

Schema type counts across 217 pages:

| Type | Pages | Type | Pages |
|---|---|---|---|
| `EducationalOrganization`, `Organization`, `WebSite`, `SearchAction`, `Person`, `PostalAddress`, `GeoCoordinates`, `ContactPoint`, `OpeningHoursSpecification`, `Country`, `EducationalOccupationalCredential`, `ImageObject` | **217 each** | `Course` | 67 |
| `WebPage` | 204 | `CourseInstance` | 67 |
| `BreadcrumbList` | 179 | `EducationalAudience` | 66 |
| `BlogPosting` | 107 | `Offer` | 58 |
| `ItemList` | 105 | **`AggregateRating`** | **47** |
| `FAQPage` / `Question` / `Answer` | 98 | `Service` | 38 |
| **`HowTo` / `HowToStep`** | **97** | `CollectionPage` | 18 |
| `SiteNavigationElement` | 97 | `LocalBusiness` | 6 |
| | | `EducationalOccupationalProgram` | 2 |
| | | `VideoObject`, `Quiz`, `Review`, `Rating`, `OfferCatalog`, `JobPosting`, `Event` | 1 each |

Breadth and correctness of the *core* types are good — better than four of the five competitors (§2). Three problems sit on top.

### C.2 `AggregateRating` on 47 pages — VERIFIED, **P0**

Emitted on, among others: the home page, `/about-us`, `/contact-us`, `/blog`, `/events`, `/jobs/careers`, `/jobs/job-openings`, `/istqb-registration`, `/cdpl-affiliate-program`, **`/cookies-policy`**, **`/cancellation-refund-policy`**, and **all 14 blog category pages**.

Two distinct violations:

1. **Self-serving review markup.** Google's structured-data policy disallows a site marking up a rating of *itself* on `Organization`/`LocalBusiness`. Cycle 3 observed Google honouring it (Review snippet, 253 impressions) — that increases exposure rather than reducing it, because the markup is actively generating enhanced results that a manual action would remove.
2. **Markup describing nothing.** A rating on a cookie policy, a refund policy, an affiliate programme page or a blog category page does not describe a reviewed entity. This is not a borderline interpretation.

Three of the five competitors do something similar (TryCatch 5.0 from 6 ratings; RSA 5.0 with no count). That is not a reason to keep it — two of the three are more exposed than CDPL.

**Fix:** remove `AggregateRating` and `Review` from `Organization`, `LocalBusiness`, `WebPage`, `CollectionPage` and every non-course page. If CDPL wants star treatment, it must come from genuine, attributable third-party reviews on an entity that supports them, and the on-page figure must match (see C.4).

### C.3 `HowTo` on 97 pages — VERIFIED, P2

Google retired `HowTo` rich results. The markup no longer produces an enhancement, so 97 pages carry payload for no benefit — including `/cookies-policy`, `/cancellation-refund-policy`, `/istqb-registration` and `/cdpl-affiliate-program`, where a "how-to" is not what the page is.

**Fix:** remove `HowTo`/`HowToStep` generation site-wide. Where a page genuinely teaches a procedure, keep the steps as visible ordered HTML — that is what AI retrievers and AI Overviews read (§12).

### C.4 Rating and claim values contradict each other — VERIFIED, **P0**

| Source | Value |
|---|---|
| `/reviews` meta description | "rated **4.8/5 across 432 reviews**" |
| Figure established as the only defensible signal in Cycles 1–2 | **4.9/5 across 425 reviews** |
| Justdial (third party, Cycle 3) | **4.8 (479)** |

Plus five contradictory student counts across 66 pages (600+, 500+, 5,000+, 10,000+, 25,000+) — detailed in [00-executive-summary.md §3.1](00-executive-summary.md).

**Fix:** one number, substantiated, in one place in code, rendered everywhere from that constant — in visible copy and in schema. This is a management decision first and a code change second.

### C.5 Schema contradicts the visible page on `/contact-us` — VERIFIED, P2

The `FAQPage` JSON-LD answers the contact question with `+91 98208 53250` and `info@cinutedigital.com`; the visible page and the `Organization` entity say `+91 84889 88984` and `contact@cinutedigital.com`. Structured data must match visible content, and an entity must have one phone and one email. See [01-business-website-analysis.md §1.1](01-business-website-analysis.md).

### C.6 Schema opportunities not yet taken — INFERRED

| Type | Where | Value |
|---|---|---|
| `CourseInstance.courseSchedule` with real `startDate` | 26 course pages + 30 city pages | The one proof point separating an institute from an aggregator. TryCatch already emits `Schedule`. Needs real batch dates (§15) |
| `Person` per named trainer | course pages | Competitors name trainers; CDPL has a generic block. Strong E-E-A-T and GEO signal |
| `Syllabus` | course pages | TryCatch emits it |
| `Audience` / `EducationalAudience` completeness | 66 pages have it — verify it names real audiences | Great Learning's pattern is the model |
| `VideoObject` + transcript | currently 1 page | Cycle 1 found 0 of 79 YouTube videos indexed |
| `Event` on event detail pages | currently only `/events` | Would make the MoU/FDP assets eligible for event treatment |
| `ItemList` on an indexable `/events` archive | — | Gives event pages an internal link path |

**Do not add:** `Product` with self-serving ratings (TryCatch's approach — a policy violation), `Review` without real named reviewers, or `HowTo` anywhere.

## D. Website architecture

### D.1 URL structure — VERIFIED, good

`/courses/{family}/{course}` for products, `/{family}-course-in-{city}` for local, `/blog/{slug}` with `/blog/category/{slug}` and `/blog/author/{slug}`, `/services/{slug}`, `/events/{slug}`, `/jobs/{slug}`. Readable, consistent, keyword-bearing, no parameters, no uppercase, no duplication by case or trailing slash. Cycle 2's BLG-200 normalised the web-development family to singular.

This is better than Besant (1,770 root-level slugs) and equal to the best in the set.

### D.2 Navigation rendered as headings — VERIFIED, P1

Every page emits roughly 14 `<h2>` elements for navigation and footer links before any content heading: *"Data Science | Artificial Intelligence(AI) | Software Testing Courses | Digital Marketing | Business Development(BI) | Blogs | Services | Certifications and Accreditation | Events | Follow Us On | Follow Us On | Institute | City Wise | Get In Touch | Request a Callback"*.

On `/blog/category/artificial-intelligence-and-machine-learning-ai-ml`, 14 of 16 `<h2>`s are navigation. On the city pages, 14 of 21. The page's actual subject is outnumbered by its own chrome.

Consequences: the on-page topical signal is diluted; the heading outline no longer describes the document; and heading-based passage extraction — how AI retrievers select and attribute a chunk — is fed navigation labels instead of content. Also note `SiteNavigationElement` schema on 97 pages, which is the correct way to express this; the `<h2>`s are redundant as well as harmful.

**Fix:** navigation and footer links become `<nav><ul><li>` with a visually identical style. Content headings become the only `<h2>`s.

### D.3 Heading defects — VERIFIED

| Page | Defect |
|---|---|
| `/courses` | `<h1>` is **"Master In-Demand Tech SkillsLaunch Your Career"** — two lines concatenated without a space |
| `/blog/real-world-pandas-data-manipulation` | **10 `<h1>` elements** |
| `/blog/simple-machine-learning-algorithms-beginners` | **10 `<h1>` elements** |
| `/blog/easy-rest-assured-api-testing-guide` | 2 `<h1>` elements |

### D.4 Duplicate author entity — VERIFIED, P2

`/blog/author/vaibhav-kakade` and `/blog/author/vaibhav-kakade-2026` have an **identical `<title>` and `<h1>`** ("Vaibhav Kakade"). Two URLs for one person splits the author entity — which matters for E-E-A-T and for GEO, where a consistent author entity is a citation signal.

**Fix:** merge in Sanity, 301 the loser to the winner (Cycle 2's `previousSlugs` mechanism already supports this).

### D.5 Mobile friendliness — partially verified

Responsive implementation, viewport meta present, `tel:` links on all 217 pages. **Field mobile usability data: NEEDS DATA.** Payload (§B.1) is the main mobile risk.

## E. Priority summary

| ID | Issue | URLs affected | Priority | Owner |
|---|---|---|---|---|
| T-01 | Soft 404s: 5 dynamic routes return 200 + canonical→home | unbounded | **P0** | Developer |
| T-02 | `AggregateRating` on 47 pages incl. policy pages | 47 | **P0** | Developer |
| T-03 | Contradictory rating and student-count claims | 66 | **P0** | Management → Developer + Content |
| T-04 | "Placement guarantee" wording | 8 | **P0** | Content |
| T-05 | `/mira-road-campus` noindexed and unlisted | 1 | **P1** | Developer + Content |
| T-06 | Event detail pages excluded from sitemap; no archive | 10+ | **P1** | Developer |
| T-07 | Navigation rendered as `<h2>` | 217 | **P1** | Developer |
| T-08 | No real batch dates / `courseSchedule` | 56 | **P1** | Management → Developer |
| T-09 | `HowTo` schema site-wide | 97 | **P2** | Developer |
| T-10 | `/contact-us` schema NAP mismatch | 1 | **P2** | Developer |
| T-11 | Duplicate author URLs | 2 | **P2** | SEO Analyst (Sanity) |
| T-12 | Heading defects (`/courses` h1, multi-h1 posts) | 4 | **P2** | Developer + Content |
| T-13 | HTML payload 504 KB median / 1,083 KB worst | 217 | **P2** | Developer |
| T-14 | OG image dimensions (BLG-053) | 73 files | **P2** | Designer |
| T-15 | http+non-www double hop | 1 pattern | **P3** | Developer |

Full ticket specifications with acceptance criteria: [16-developer-requirements.md](16-developer-requirements.md).
