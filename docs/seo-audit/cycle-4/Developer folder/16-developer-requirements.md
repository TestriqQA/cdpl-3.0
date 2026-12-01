# 16 — Developer Implementation Requirements

**Date:** 24 November 2026
**Audience:** the developer implementing this cycle. Every ticket states the exact change, the affected URLs or files, and a testable acceptance criterion.
**Separation of concerns:** this file contains **only** work requiring code or configuration. Content writing, copy decisions, outreach and directory work are in §7, §10, §11 and §14. Tickets marked **DECISION** are blocked on a business answer and must not be implemented with placeholder values.

**Project constraints** (from `CLAUDE.md`): branch per fix off `develop`, named `fix/blg-<id>-<slug>`; **do not run `next build` or `ANALYZE=true` locally** (the production Sanity token must not be exercised from a dev machine) — typecheck only with `NODE_OPTIONS=--max-old-space-size=8192 npx tsc --noEmit`; builds happen on Vercel; no `Co-Authored-By` trailer on commits.

**Suggested backlog IDs** continue Cycle 1–2's sequence from BLG-205. Renumber to fit the live backlog.

---

## P0 — ship first

### C4-01 · Dynamic routes must return HTTP 404 for unknown slugs
**Priority:** P0 · **Effort:** M · **BLG-206**

Five routes return HTTP 200 with a "Not Found" body and `canonical → home` for any unknown slug, making an unbounded URL set crawlable and declaring all of it to be the home page.

| Route | Current | Required |
|---|---|---|
| `/blog/[slug]` | 200, "Post Not Found", canonical → home | 404 |
| `/blog/category/[slug]` | 200, "Category Not Found", canonical → home | 404 |
| `/blog/author/[slug]` | 200, "Author Not Found", canonical → home | 404 |
| `/events/[slug]` | 200, "Event Not Found", canonical → home | 404 |
| `/mock-test/[courseSlug]` | 200, default title, canonical → home | 404 |

**Change:** call `notFound()` from Next.js when the slug resolves to nothing, so the framework serves `not-found.tsx` with status 404. Remove the home-page canonical from the not-found path — a 404 should emit no canonical at all.

**Acceptance criteria**
1. `curl -o /dev/null -w "%{http_code}" https://www.cinutedigital.com/blog/does-not-exist-test` returns `404`; same for the other four routes.
2. The 404 response contains no `<link rel="canonical">` pointing at the home page.
3. All 217 sitemap URLs still return 200 (regression check).
4. Valid slugs on all five routes still render correctly.

---

### C4-02 · Remove `AggregateRating` and `Review` from non-reviewable entities
**Priority:** P0 · **Effort:** M · **BLG-207**

`AggregateRating` was emitted on **47 pages** at the 24 Nov crawl, including `/cookies-policy`, `/cancellation-refund-policy`, `/istqb-registration`, `/cdpl-affiliate-program`, `/blog`, `/events`, `/jobs/careers`, `/jobs/job-openings`, `/about-us`, `/contact-us`, the home page and all 14 blog category pages. Self-serving ratings on `Organization`/`LocalBusiness` breach Google's structured-data policy; ratings on policy and category pages describe nothing.

> ⚠ **Re-checked live on 25 Nov 2026 — part of this is already done.** Course family hubs, course detail pages, city pages, blog posts and `/mira-road-campus` are now **clean**. Still emitting it: **`/`, `/reviews`, `/courses`, `/about-us`, `/contact-us`, `/cookies-policy`, `/cancellation-refund-policy`, `/services/sttp`.** The remaining source is therefore a **site-level layout or shared component**, not the course templates — which also means the fix must not reintroduce it on the pages that are already clean.
>
> **And the cost of finishing it is now known: the review-snippet search appearance earned 3 clicks in 16 months** ([22 §4](22-measurement-baseline.md)).

**Change** in `src/lib/schema-generators.ts`: remove `aggregateRating` from `Organization`, `EducationalOrganization`, `LocalBusiness`, `WebPage`, `CollectionPage` and `Service` outputs. Keep `generateReviewSchema` available only for a genuine, attributable, first-party reviewed entity, with `itemType`/`itemId` required (Cycle 2's BLG-060 already enforces that signature).

**Acceptance criteria**
1. A site-wide crawl finds `"AggregateRating"` on **0** pages, or only on pages Management has explicitly approved with real attributable review data.
2. No `"Review"` object with a placeholder reviewer (e.g. "CDPL Participant") remains anywhere.
3. `Course`, `CourseInstance`, `FAQPage`, `BreadcrumbList` and `Organization` output is otherwise unchanged.
4. Google Rich Results Test passes on the home page, a course page and a city page.

---

### C4-03 · One source of truth for trust figures — **DECISION**
**Priority:** P0 · **Effort:** S (code) · **BLG-208**

66 pages carry student/learner/partner/alumni counts in five mutually contradictory magnitudes: 600+, 500+ (home), 25,000+ (`/courses`), 5,000+ (24 city pages), 10,000+ (6 city pages), 600+ alumni (`/reviews`). Two pages contradict themselves internally. `/reviews` advertises "4.8/5 across 432 reviews" where the figure Cycles 1–2 established as defensible was 4.9/5 across 425.

⚠ **Blocked on Management** answering: (a) which student/learner figure, if any, is substantiable; (b) the canonical rating value and count, and its source; (c) whether the "50+ Hiring Partners" claim can be backed by nameable partners.

**Change once answered:** define the approved values as exported constants in one module; render every visible instance and every schema field from those constants; delete all other hard-coded figures. If no figure is substantiable, remove the claim blocks entirely rather than softening them.

**Acceptance criteria**
1. `grep -rE "[0-9,]+\+?\s*(Students|Learners|Alumni|Hiring Partners)" src/` returns only references to the constants module.
2. No page renders two different counts.
3. The rating value and count are identical in visible text and in schema on every page that shows them.
4. A crawl of all 217 pages finds one distinct value per claim type.

---

### C4-04 · Remove placement-guarantee wording
**Priority:** P0 · **Effort:** S · **BLG-209**

Live on 8 pages: `/courses/software-testing-course/manual-testing-course`, `.../advance-manual-automation-testing`, `.../dbms-course`, `.../etl-testing`, `/data-science-course-in-mumbai`, `/blog/full-stack-comprehensive-guide-for-college-students`, `/blog/power-bi-vs-tableau-2026`, `/blog/top-10-software-testing-courses-2026`. Blog instances are in Sanity content, not code.

**Change:** replace with the factual placement-support description supplied by Content. Also remove the "Top 1%" claim and the unsourced "1.8M+ Python Jobs Worldwide" / "500K+ Java Jobs in India" headings from the Python and Java course pages.

**Acceptance criteria**
1. `grep -riE "placement guarantee|100% placement|guaranteed placement|job guarantee" src/` returns nothing.
2. A crawl of all 217 live pages finds no instance in rendered HTML (including Sanity-sourced blog bodies).
3. No "#1", "best", "top 1%" superlative about CDPL or its outcomes remains in course-page headings.

---

## P1 — within 30 days

### C4-05 · Navigation and footer links must not be `<h2>` elements
**Priority:** P1 · **Effort:** M · **BLG-210** · **Highest-leverage single change in this cycle**

All 217 pages emit ~14 `<h2>` elements for navigation and footer links before any content heading. On some pages 14 of 16 `<h2>`s are navigation. This dilutes the topical signal and breaks heading-based passage extraction, which both AEO (§12) and GEO (§13) depend on.

**Change:** in the header, footer and mega-menu components, replace `<h2>` with `<nav>` + `<ul>`/`<li>`, or with `<p>`/`<span>` carrying the same Tailwind classes. **Visual output must be pixel-identical.** `SiteNavigationElement` schema already expresses navigation correctly and stays.

**Acceptance criteria**
1. On every page type, `<h2>` elements are content headings only.
2. `/software-testing-course-in-mira-road` goes from 21 `<h2>` (14 nav) to 7.
3. `/blog/category/...` goes from 16 (14 nav) to 2.
4. No visual regression on desktop, tablet and mobile for header, mega-menu and footer.

---

### C4-06 · Index the campus page
**Priority:** P1 · **Effort:** S (code) · **BLG-211**

`/mira-road-campus` returns 200 with `<meta name="robots" content="noindex, follow">` and is absent from the sitemap. It is the single most important local landing page for a one-campus institute.

**Change:** remove the `noindex`; add the route to `sitemap.ts`; keep `LocalBusiness` schema on it (correctly gated by `1c84ba43`); add inbound links from all 30 city pages, the home page and `/contact-us`.

**Dependency:** Content must finish the page body first (Cycle 3 flagged placeholder content).

**Acceptance criteria**
1. The page returns `index, follow`.
2. `/sitemap.xml` contains the URL and the total rises to 218+.
3. At least 32 internal links point to it.
4. Rich Results Test shows valid `LocalBusiness` with address, geo and opening hours.

---

### C4-07 · Event pages into the sitemap + an indexable archive
**Priority:** P1 · **Effort:** M · **BLG-212**

Event detail pages return 200 with `index, follow` but only `/events` is in the sitemap, and `/events` is 663 words with no link path to them. These pages document named college MoUs, FDPs, industrial visits and placement drives — the one asset class no competitor can replicate (§3.5).

**Change:** add all event detail URLs and `/events/upcoming` to `sitemap.ts`; convert `/events` into a paginated indexable archive listing every event with `ItemList` schema; add `Event` schema to each detail page with real dates and **no** rating.

**Acceptance criteria**
1. `/sitemap.xml` contains every event detail URL.
2. `/events` and `/events/page/2…` are indexable and each event is reachable within two clicks of the home page.
3. `Event` schema validates with real `startDate` and `location`, and carries no `aggregateRating`.

---

### C4-08 · Lead form on city and service pages
**Priority:** **P0 for the 13 service pages** · P1 for the 30 city pages · **Effort:** M · **BLG-213**

0 of 30 city pages and 0 of 13 service pages have a form. City pages are the highest-intent local landing pages; service pages carry the highest-value B2B enquiries.

> **↻ The service-page half of this ticket was promoted to P0 on 24 Nov 2026.** `faculty development programme` measures **1,600 searches a month at KD 15%** — the best commercial volume-to-difficulty ratio in the 150-keyword set — and **none of the five competitors publishes a page for it.** CDPL already runs FDPs and has `/services/faculty-development` live. The only thing between that demand and an enquiry is this form. `campus to corporate training` sits behind the same form at **KD 7%**, the lowest measured anywhere. Ship the B2B variant first; the city-page variant can follow in the same sprint.

**Change:** add the existing course-page form component to all 30 city pages (fields: name, phone, course, mode). Add a B2B variant to the 13 service pages (organisation, role, programme, participant count, preferred dates) routing to a separate inbox. Add WhatsApp to the 24 city pages lacking it.

**Acceptance criteria**
1. All 30 city pages render a working form; a test submission is received.
2. All 13 service pages render the B2B form, routing to the institutional inbox.
3. `form_start` and `form_submit` fire with a page-path parameter on every instance.
4. All 30 city pages have a WhatsApp link.

---

> **Update, 24 Nov 2026:** `CDPL Course Details.xlsx` arrived after this file was written. It supplies real prices for 24 of 26 course pages and 10 named trainers, and the Sanity schema for prices and batches is now fully specified in **[19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md)**, which adds tickets **C4-27 … C4-35**. C4-09 and C4-10 below are therefore partly unblocked: the batch *model* is specified, the batch *dates* are still needed; the trainer *names* exist, their consent and LinkedIn URLs are still needed.

### C4-09 · Real batch dates in visible HTML and `CourseInstance.courseSchedule` — **DECISION**
**Priority:** P1 · **Effort:** L · **BLG-214**

No page on the site states when the next batch starts. It is the most-asked unanswered question, the key proof point separating an institute from an aggregator, and a strong GEO fact. TryCatch already emits `Schedule` schema.

⚠ **Blocked on Management** supplying real batch dates per course and mode, and a process for keeping them current.

**Change:** add a batch-dates data source (ideally Sanity so non-developers can update it); render a visible table of ≥2 upcoming batches on each of the 26 course pages and 30 city pages; populate `CourseInstance.courseSchedule` with `startDate`, `endDate`, `repeatFrequency`, `byDay`; a batch must disappear automatically once its start date passes.

**Acceptance criteria**
1. Each course page shows ≥2 upcoming batches as crawlable text (not inside an accordion).
2. `courseSchedule` validates with real dates.
3. Past batches are not rendered.
4. Non-developers can update dates without a deploy.

---

### C4-10 · Named trainers with `Person` schema — **DECISION**
**Priority:** P1 · **Effort:** M · **BLG-215**

Course pages carry a generic mentors block. Every competitor except Besant names people.

⚠ **Blocked on Management** supplying 2–3 trainers per family with name, photo, credentials, years of experience and LinkedIn URL, plus their consent.

**Acceptance criteria**
1. Each course page shows ≥2 named trainers with photo, credentials and LinkedIn link.
2. `Person` schema per trainer with `name`, `jobTitle`, `sameAs`.
3. Trainers are managed from Sanity, not hard-coded.

---

### C4-11 · Retarget the Python, Java and MySQL course pages
**Priority:** P1 · **Effort:** S · **BLG-216**

`/courses/software-testing-course/python-course` and `.../java-course` target generic programming intent while living in the testing family, competing with `/courses/bi-courses/data-analytics-python` and `/courses/ds-ml-courses/machine-learning-using-python`.

**Change:** apply the title, H1 and H2 changes in §6.6.1 — Python → *Python for Software Testers*, Java → *Java for Selenium & Automation Testing*, MySQL → *MySQL & SQL for Testers and Analysts*. URLs do **not** change.

**Acceptance criteria**
1. No two pages share a primary keyword in their title or H1.
2. URLs unchanged; no redirects introduced.
3. `/courses/software-testing-course/dbms-course` no longer contains "Job Placement" in its title.

---

### C4-12 · Fix the `/contact-us` schema NAP mismatch
**Priority:** P1 · **Effort:** S · **BLG-217**

The `FAQPage` JSON-LD on `/contact-us` answers with `+91 98208 53250` and `info@cinutedigital.com`; the visible page and `Organization` schema use `+91 84889 88984` and `contact@cinutedigital.com`.

**Change:** render the FAQ answer from `BUSINESS_INFO` rather than a hard-coded string. Decide whether `+91 78883 83788` (present on all 217 pages) is a labelled second channel; label it if so.

**Acceptance criteria**
1. Every phone number and email in any schema block matches `BUSINESS_INFO`.
2. `grep -r "9820853250\|info@cinutedigital" src/` returns nothing.
3. Schema values match the visible page.

---

### C4-13 · Individual page defects
**Priority:** P1 · **Effort:** S · **BLG-218**

| URL | Fix |
|---|---|
| `/courses` | H1 `Master In-Demand Tech SkillsLaunch Your Career` → `Master In-Demand Tech Skills and Launch Your Career`; title 64 → ≤60 chars |
| `/reviews` | Title `Student Reviews & Testimonials \| CDPL \| CDPL` → `Student Reviews & Success Stories \| CDPL` |
| `/courses/software-testing-course/automation-testing-course` | H2 "Why Master Automation in 2025?" → 2026 |
| 14 blog category pages | Replace the service-copy meta descriptions (one is 508 chars and describes web-app development) with category-specific text ≤155 chars — Content supplies the copy |
| `/blog/real-world-pandas-data-manipulation`, `/blog/simple-machine-learning-algorithms-beginners` | 10 `<h1>` each → 1 `<h1>`, rest `<h2>`/`<h3>` (Sanity content or the renderer) |
| `/blog/easy-rest-assured-api-testing-guide` | 2 `<h1>` → 1 |
| 16 pages | Titles >60 chars trimmed |
| 43 pages | Meta descriptions >160 chars trimmed |

**Acceptance criteria:** a crawl shows exactly one `<h1>` per page, no title >60 chars, no description >160 chars, and no duplicate brand token in any title.

---

### C4-14 · Consolidate duplicate author and category URLs
**Priority:** P1 · **Effort:** S · **BLG-219**

`/blog/author/vaibhav-kakade` and `/blog/author/vaibhav-kakade-2026` have identical title and H1. Cycle 3 also identified the category aliases `ai-ml` and `artificial-intelligence-and-machine-learning-ai-ml` → `artificial-intelligence`, and `python-programming` → `python`; all are still live.

**Change:** merge in Sanity, 301 losers to winners via the existing `previousSlugs` mechanism (Cycle 2 BLG-039).

**Acceptance criteria:** losers return a single-hop 301; no two live URLs share a title and H1; the sitemap no longer lists the losers.

---

## P2 — within 60 days

### C4-15 · Remove `HowTo` schema site-wide
**Priority:** P2 · **Effort:** S · **BLG-220**
Google retired HowTo rich results; the markup is on 97 pages including `/cookies-policy`. Remove `HowTo`/`HowToStep` generation. **Keep visible ordered steps as HTML** — that is what AI retrievers read.
**Acceptance:** `"HowTo"` appears on 0 pages; visible step content unchanged.

### C4-16 · Reduce HTML payload
**Priority:** P2 · **Effort:** L · **BLG-221**
Median course page 504 KB; home 670 KB; `/jobs/placements` 939 KB; `/blog/defect-reporting-and-tracking-in-software-testing-a-complete-guide` 1,083 KB. Contributors: the site-wide JSON-LD bundle on all 217 pages, ~14 navigation `<h2>` blocks (fixed by C4-05), and inline data for below-fold sections. Emit page-relevant schema only; defer below-fold data; remove the `HowTo` payload (C4-15).
**Acceptance:** median course page <350 KB; no page >600 KB; Lighthouse lab scores not regressed.

### C4-17 · Merge the 8 duplicate blog posts
**Priority:** P2 · **Effort:** M · **BLG-222**
Cycle 3's merge list (§7.C.1). Both `/blog/power-bi-vs-tableau-2026` and `/blog/power-bi-vs-tableau-vs-looker-which-bi-tool-wins-2025` are still live.
**Acceptance:** 8 losers return single-hop 301s to their winners; sitemap updated; winners contain the merged content.

### C4-18 · Indexable paginated blog archive
**Priority:** P2 · **Effort:** M · **BLG-223**
Cycle 3: `/blog/all-posts` is noindex and 1.15 MB. Build a paginated indexable archive; `/blog` shows 24 posts with pagination.
**Acceptance:** every post reachable within two clicks; archive pages indexable and in the sitemap; no page >400 KB.

### C4-19 · OG image re-export (carried from Cycle 2 BLG-053/052)
**Priority:** P2 · **Effort:** M (design) · **Owner: Designer**
73 of 113 `public/og-images/*` are not 1200×630; 49 have a ~1.5:1 ratio and will be cropped by social platforms. Re-export at 1200×630 and convert to WebP.
**Acceptance:** all OG images 1200×630; Facebook Sharing Debugger and X Card Validator show no cropping.

### C4-20 · `VideoObject` schema and transcripts
**Priority:** P2 · **Effort:** M · **BLG-224**
Cycle 1 found 0 of 79 YouTube videos indexed. Add `VideoObject` with `transcript`, `thumbnailUrl`, `uploadDate` and `duration` on pages embedding video.
**Acceptance:** valid `VideoObject` on every video-bearing page; transcripts present as text.

### C4-21 · GA4 measurement rebuild — **cross-functional, but ticket one in practice**
**Priority:** P0 **for the programme**, P2 for code · **Effort:** M · **BLG-225**
Mark `generate_lead` as a key event; define `form_start`, `form_submit`, `generate_lead`, `whatsapp_click`, `call_click`, `syllabus_download`, `demo_booking` with page-path and course parameters; apply bot filtering; add UTM tagging to all off-site links (GBP `utm_campaign=gbp`). Detail in §15.5.
**Acceptance:** key events fire on every form, WhatsApp and call element across course, city, service and blog pages; an organic-filtered, bot-excluded landing-page report is reproducible.

### C4-41 · ⚠ Two dead routes are taking 20% of all site traffic — **added 25 Nov 2026, P0**
**Priority:** **P0** · **Effort:** **S** · **No dependencies**

GA4 (28 Oct – 24 Nov 2026, 1,938 sessions) shows **388 sessions — 20.0% of all traffic — landing on URLs that return 404.**

#### (a) `/blog/post/{slug}` — 136 URLs, 319 sessions, 16.5% of all traffic

All 136 were tested live on 25 Nov 2026:

- **136 of 136 return 404** at `/blog/post/{slug}`
- **136 of 136 return 200** at `/blog/{slug}` — identical slug, one path segment shorter

**Change:** one rewrite. `/blog/post/:slug` → **301** → `/blog/:slug`.

Because the mapping is exact and exhaustive, this does not need a per-URL redirect table — but the verified list is in [data/legacy-blog-urls-2026-11-25.csv](../data/legacy-blog-urls-2026-11-25.csv) for testing.

#### (b) `/event/{slug}` and `/event-venue/{slug}` — 10 URLs, 63 sessions, 3.3%

`/events/` (plural) returns 200. `/event/` (singular) and `/event-venue/` return 404 — **and the broken forms receive more traffic than the working one** (63 sessions vs 23).

These are the college MoU, FDP, placement-drive and venue pages — the proof asset [11 §3.1](11-offpage-strategy.md) and [13](13-geo-strategy.md) both build on.

**Change:** decide per route and implement one of —
1. `/event/:slug` → 301 → `/events/:slug` where the plural exists *(check first: the slugs may not match one-to-one)*;
2. serve `/event-venue/:slug` properly if venue pages are meant to exist;
3. or 301 both to `/events` if the individual pages are not coming back.

**Do not leave them 404ing while they still take traffic.**

**Acceptance criteria**
1. `curl -I https://www.cinutedigital.com/blog/post/how-to-write-test-cases` returns **301** to `/blog/how-to-write-test-cases`, which returns 200.
2. A sample of 20 rows from the CSV all return single-hop 301s to a 200.
3. No `/blog/{slug}` URL redirects to `/blog/post/{slug}` (no loops).
4. `/event/` and `/event-venue/` requests return 301 or 200 — never 404.
5. None of these legacy paths is added to `sitemap.xml`.

> **Why this is P0 while C4-39 is P1.** C4-39's 14 course URLs are historically valuable but their current traffic is small. These 150 URLs are taking **a fifth of everything happening on the site right now**, and the fix for the largest part of it is a single rule against content that already exists.

### C4-40 · Canonicalise the duplicate `?jobId=` job URL — **added 25 Nov 2026**
> ✅ **Closed 1 Dec 2026.** Both URLs now 308-redirect to `/jobs/live-jobs` (the listing was removed). No work needed. Two new tickets from the same GSC API check — **C4-42** (orphan SDET page) and **C4-43** (blog slug with a leading space) — are specified in [23-developer-handover.md](23-developer-handover.md).
**Priority:** P1 · **Effort:** S

Search Console shows the same job page indexed twice:

| URL | Impressions | Clicks |
|---|---|---|
| `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` | 22,821 | 2,664 |
| `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai?jobId=deloitte-data-analyst-intern-mumbai` | 8,414 | 1,128 |

**31,235 impressions split across two URLs for one page**, and the parameter carries no information the path does not. This is the highest-traffic page on the site, so it is the one place where a duplicate actually costs something.

**Change:** emit a self-referencing canonical to the clean path on any `/jobs/live-jobs/[slug]` request carrying a `jobId` parameter — or strip the parameter with a 301 where nothing depends on it. Check the same pattern across the other `/jobs/live-jobs/*` routes (`/pg-analytics-insights-summer-intern` shows it too).

**Acceptance criteria**
1. The parameterised URL returns a canonical pointing at the clean path, or 301s to it.
2. No `/jobs/live-jobs/*` URL with a query string self-canonicalises.
3. Verified with `curl` on both forms.

### C4-39 · 301 the 14 dead original course URLs — **added 25 Nov 2026**
**Priority:** P1 · **Effort:** S · **No dependencies — this can ship on its own**

`CDPL course Details & Fees.xlsx` (`Sheet5`) lists the original flat course URLs. **14 of 18 return 404**, verified live on 25 Nov 2026. They include CDPL's flagship Manual Testing page, the Advanced Software Testing page and the Master Program — all of which carried live payment links, so all were promoted and transacting pages.

Full verified map, with status codes and targets: [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv). Reasoning in [05-technical-seo-audit.md §A.5](05-technical-seo-audit.md) and [19 §1.6](19-pricing-and-batches-spec.md).

**Change:** add 14 permanent redirects. Cycle 2's `previousSlugs` mechanism already supports this pattern, so this should be configuration rather than new code.

| From | To |
|---|---|
| `/manual-software-testing/` | `/courses/software-testing-course/manual-testing-course` |
| `/advanced-software-testing/` | `/courses/software-testing-course/advance-software-testing` |
| `/advanced-manual-and-automation-testing-master-program/` | `/courses/software-testing-course/advance-manual-automation-testing` |
| `/database-management-system/` | `/courses/software-testing-course/dbms-course` |
| `/python-programming/` | `/courses/software-testing-course/python-course` |
| `/data-analysis-with-bi-big-data-engineering-master-program/` | `/courses/bi-courses/masters-in-data-engineering` |
| `/big-data-engineering/` | `/courses/bi-courses/masters-in-data-engineering` ⚠ *(pending the product decision — [19 §2.1](19-pricing-and-batches-spec.md))* |
| `/advanced-business-analyst/` | `/courses/bi-courses/data-analytics` |
| `/machine-learning-and-data-science-with-python/` | `/courses/ds-ml-courses/machine-learning-using-python` |
| `/advanced-machine-learning-and-data-visualization/` | `/courses/ds-ml-courses/machine-learning-course` |
| `/deep-learning-nlp-and-generativeai/` | `/courses/ds-ml-courses/generative-ai-course` |
| `/advanced-data-science-and-machine-learning-masterclass/` | `/courses/ds-ml-courses/data-science-course` |
| `/comprehensive-data-science-and-ai-master-program/` | `/courses/ds-ml-courses/ai-course` |
| `/turbocharged-data-science-course/` | `/courses/ds-ml-courses/data-science-course` |

**Acceptance criteria**
1. Each of the 14 returns a **single-hop 301** from `https://www.cinutedigital.com/...` to its target, which itself returns 200.
2. The four URLs that already redirect correctly — `/advanced-automation-testing/`, `/api-testing/`, `/java-programming/`, `/prompt-engineering-with-generativeai/` — are **unchanged**.
3. No redirect chain exceeds one hop from the www origin.
4. None of the 14 is added to `sitemap.xml` — they are redirects, not pages.

---

## P3 — backlog

| ID | Task | Note |
|---|---|---|
| C4-22 | Single-hop `http://cinutedigital.com/{path}` redirect | Currently 2 hops (308 → 301). Negligible impact |
| C4-23 | ↻ **Expand to Thane only** (testing **320 / KD 18%** + data science **480 / KD 9%**). **Borivali deferred** — it measures 20, and Bhayandar, Dahisar, Vasai and Virar all return no data | **After** C4-06 and C4-08 |
| C4-24 | Consolidate BI/DM city pages outside their demand cities | Cycle 3 decision; needs Management sign-off |
| C4-25 | `Syllabus` schema on course pages | TryCatch emits it |
| C4-26 | Confirm or remove city-page schema prices | **DECISION** — Cycle 3 flagged the values as unconfirmed |

---

## Full Stack launch — separate workstream

Tickets for the Full Stack pillar and sub-pages are specified in [09-full-stack-course-strategy.md §10](09-full-stack-course-strategy.md). **Do not begin them until Management confirms the product facts.** Building the page with placeholder curriculum, duration or fees would repeat the `/web-development-course-in-{city}` failure — 272 URLs for a course that never existed.

---

## Blocked-on-decision summary

| Ticket | Needs |
|---|---|
| C4-03 | The substantiable student figure (or none), the canonical rating value/count/source, whether "50+ Hiring Partners" is nameable |
| C4-09 | Real batch dates per course and mode + an update process |
| C4-10 | 2–3 named trainers per family with credentials, LinkedIn and consent |
| C4-26 | Whether the city-page prices (₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000) are real |
| §9 | Full Stack curriculum, stacks, duration, hours, mode, fees, eligibility, trainers, placement terms |
| §11 | Whether `disavow.txt` was uploaded to GSC |
| §14 | GBP access, and whether the GBP name carries a keyword suffix |

**Nine of the twenty-six tickets above are implementable today with no decision required: C4-01, C4-02, C4-04, C4-05, C4-07, C4-08, C4-11, C4-12, C4-13.** Those nine include both P0 technical defects and the highest-leverage on-page change, so the programme is not blocked — it starts there.
