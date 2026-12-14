# 23 — Developer Handover: everything to build, in order

**Date:** 25 November 2026 · **Site:** https://www.cinutedigital.com/ · **Stack:** Next.js 16 App Router, React 19, Sanity 5 (Studio at `/cms`)
**This is the only document you need.** Everything below is self-contained: the problem, the change, and how to prove it works. The wider audit is in the same folder if you want the reasoning, but you should not have to read it.

## How to use this

| | |
|---|---|
| **In scope** | Code, routes, redirects, schema (JSON-LD), Sanity document types, forms, measurement |
| **Not in scope** | Writing copy, blog posts or page content. Where a ticket needs words, it says *"copy from Content"* and the field is all you build |
| **Branching** | Branch per ticket off `develop`, named `fix/c4-<nn>-<slug>` — e.g. `fix/c4-41-dead-routes` |
| **Do not run** | `next build` or `ANALYZE=true` locally. Builds happen on Vercel. Typecheck with `NODE_OPTIONS=--max-old-space-size=8192 npx tsc --noEmit` |
| **Verify** | Every ticket has `curl`-testable acceptance criteria. §8 has a script that runs most of them in one go |

**Four rules that apply to every ticket below:**

1. **Never publish a number CDPL cannot evidence.** If a value is not in Sanity and not confirmed, render nothing — not `0`, not `N/A`, not a placeholder.
2. **One value, one source.** A price, a batch date or a trust figure renders from one Sanity field everywhere it appears — page, schema, city page, `llms.txt`.
3. **Schema must match the visible page.** If the page says "contact us for the final price", the JSON-LD must not state a firm price. A mismatch is a structured-data policy problem, not a detail.
4. **A 404 emits no canonical.** Several current 404-ish pages canonicalise to the home page, which tells Google the home page *is* that URL.

---

# Sprint 1 — ship first (P0)

These six need no decision from anyone. Between them they fix a fifth of all site traffic and every live policy risk.

## C4-41 · 20% of all sessions land on a 404 — **biggest single win**
**Effort: S · No dependencies**

GA4 (28 Oct – 24 Nov 2026, 1,938 sessions) shows **388 sessions — 20.0% of all traffic — landing on URLs that return 404.**

### (a) `/blog/post/{slug}` — 136 URLs, 319 sessions, 16.5% of traffic

All 136 tested live on 25 Nov 2026: **136 of 136 return 404**, and **136 of 136 have a live equivalent at `/blog/{slug}`** — same slug, one path segment shorter.

**Change:** one rewrite rule.

```
/blog/post/:slug   →  301  →  /blog/:slug
```

Full verified list for testing: [data/legacy-blog-urls-2026-11-25.csv](../data/legacy-blog-urls-2026-11-25.csv).

### (b) `/event/{slug}` and `/event-venue/{slug}` — 10 URLs, 63 sessions

`/events/` (plural) returns 200. `/event/` (singular) and `/event-venue/` return 404 — **and the broken forms get more traffic than the working one** (63 sessions vs 23).

Pages affected include `/event-venue/cinute-digital-pvt-ltd` (13 sessions), `/event-venue/vidyavardhinis-college-of-engineering-and-technology` (10), `/event/1-day-program-at-universal-college-of-engineering-on-it-trends-and-opportunities` (11), `/event/6-days-workshop-on-machine-learning-with-hands-on-training-on-industry-projects` (8).

**Change — pick per route:**
1. `/event/:slug` → 301 → `/events/:slug` **where the plural slug exists**. ⚠ Check first: the slugs may not map one-to-one.
2. `/event-venue/:slug` → serve properly if venue pages are meant to exist, otherwise 301 to `/events`.
3. Anything with no destination → 301 to `/events`.

**Do not leave them 404ing while they still take traffic.**

**Acceptance**
1. `curl -sI https://www.cinutedigital.com/blog/post/how-to-write-test-cases | head -1` → `301`, `Location: /blog/how-to-write-test-cases`, which returns 200.
2. 20 random rows from the CSV all give a **single-hop** 301 to a 200.
3. No `/blog/{slug}` redirects back to `/blog/post/{slug}` (no loops).
4. `/event/` and `/event-venue/` requests return 301 or 200 — never 404.
5. None of these legacy paths appears in `sitemap.xml`.

---

## C4-01 · Five dynamic routes return 200 for unknown slugs
**Effort: M · BLG-206**

| Route | Current | Required |
|---|---|---|
| `/blog/[slug]` | 200, "Post Not Found", canonical → home | **404** |
| `/blog/category/[slug]` | 200, "Category Not Found", canonical → home | **404** |
| `/blog/author/[slug]` | 200, "Author Not Found", canonical → home | **404** |
| `/events/[slug]` | 200, "Event Not Found", canonical → home | **404** |
| `/mock-test/[courseSlug]` | 200, default title, canonical → home | **404** |

Any made-up slug on these routes is a crawlable page that declares itself to be the home page. The URL set is unbounded.

*(`/jobs/live-jobs/[slug]` is fine: unknown and expired slugs 308-redirect to `/jobs/live-jobs`, so they collapse to one URL. Leave it alone.)*

**Change:** call Next.js `notFound()` when the slug resolves to nothing, so `not-found.tsx` serves with status 404. **Remove the home-page canonical from the not-found path** — a 404 emits no canonical.

**Acceptance**
1. `curl -o /dev/null -w "%{http_code}" https://www.cinutedigital.com/blog/does-not-exist-test` → `404`. Same for the other four.
2. The 404 response contains no `<link rel="canonical">`.
3. All sitemap URLs still return 200 (regression check — §8 script).
4. Valid slugs on all five routes still render.

---

## C4-02 · Remove the self-applied `AggregateRating` / `Review` — **partly done already**
**Effort: S (less than first scoped) · BLG-207**

**A site rating itself is against Google's structured-data policy** and is manual-action exposure. **The cost of removing it is now measured: those review-snippet results earned 3 clicks in 16 months.** There is nothing to lose.

**Re-checked live on 25 Nov 2026 — someone has already cleaned part of this:**

| Page type | `aggregateRating` |
|---|---|
| Course family hub, course detail pages | ✅ **clean** |
| City pages | ✅ clean |
| Blog posts | ✅ clean |
| `/mira-road-campus` | ✅ clean |
| **`/` (home)** | ❌ still present |
| **`/reviews`** | ❌ still present |
| **`/courses`** | ❌ still present |
| **`/about-us`, `/contact-us`** | ❌ still present |
| **`/cookies-policy`, `/cancellation-refund-policy`** | ❌ still present |
| **`/services/sttp`** | ❌ still present |

So the remaining work is the **site-level layout or shared component**, not the course templates. A refund policy with a star rating is the clearest tell that it comes from a shared wrapper.

**Change:** remove `AggregateRating` and `Review` from every entity that is not a genuinely reviewed product with third-party reviews. Keep `Course`, `CourseInstance`, `FAQPage`, `BreadcrumbList`, `Organization`, `LocalBusiness`.

**Acceptance**
1. `grep -ri "aggregateRating" src/` returns nothing in page or schema output.
2. Rich Results Test on `/`, `/reviews`, `/cookies-policy` and `/services/sttp` shows no review snippet.
3. Course, city and blog pages are **unchanged** — they are already clean, so this must not reintroduce anything.
4. No other schema type is removed in the process.

> ℹ️ Reviews may still be **shown as page content**, and the Google count may be stated as text ("432 Google reviews"). The ban is on CDPL marking up *its own* rating.


---

## C4-04 · Remove placement-guarantee and superlative wording
**Effort: S · Copy from Content**

8 pages carry "100% placement" / "placement guarantee" wording and 2 carry unsupported superlatives. These are consumer-protection exposure, not SEO preferences.

**Change:** replace with what CDPL actually provides — Content supplies the wording; you swap the strings/fields.

**Acceptance**
1. `grep -riE "100% placement|placement guarantee|guaranteed placement" src/` returns nothing.
2. `grep -riE "\b(#1|No\.? ?1|best in India|top 1%)\b" src/` returns nothing outside quoted third-party text.

---

## C4-08(a) · Enquiry form on the 13 service pages — **promoted to P0**
**Effort: M · BLG-213**

0 of 13 service pages have a form. `faculty development programme` is **1,600 searches a month at difficulty 15%** with **no competitor page anywhere in the set** — and nowhere to convert.

**Change:** add a B2B variant of the existing course-page form to all 13 `/services/*` pages. Fields: organisation, contact name, role, email, phone, programme, participant count, preferred dates. Route to a separate institutional inbox.

**Acceptance**
1. All 13 service pages render a working form; a test submission is received at the institutional inbox.
2. `form_start` and `form_submit` fire with a `page_path` parameter on every instance.
3. The form is reachable without horizontal scroll at 360px width.

*(C4-08(b), the same form on 30 city pages, is in Sprint 2 — P1.)*

---

## C4-21 · GA4 measurement rebuild
**Effort: M · BLG-225 · Cross-functional, but it is ticket one in practice**

**22 key events fired site-wide in 28 days.** Nothing downstream — no conversion rate, no target, no reporting — means anything until this is right.

**Change:**
1. Mark `generate_lead` as a **key event**.
2. Define and fire: `form_start`, `form_submit`, `generate_lead`, `whatsapp_click`, `call_click`, `syllabus_download`, `demo_booking` — each with `page_path` and, where applicable, `course` parameters.
3. Apply bot filtering (internal traffic + known bot regions — Cycle 3 measured ~3× inflation from SG/CN).
4. UTM-tag every off-site link CDPL controls (GBP → `utm_source=google&utm_medium=organic&utm_campaign=gbp`).

**Acceptance**
1. Key events fire on every form, WhatsApp and call element across course, city, service and blog pages — verified in GA4 DebugView.
2. An **organic-filtered, bot-excluded landing-page report** is reproducible by someone other than you.
3. `generate_lead` appears in Admin → Events → Key events.

---

# Sprint 2 — redirects, crawl and on-page structure (P1)

None of these needs a management decision either.

## C4-39 · 301 the 14 dead original course URLs
**Effort: S · No dependencies**

These were live, promoted course pages — each had a payment link attached. All 14 return 404 today. Verified 25 Nov 2026; full map in [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv).

| From | To |
|---|---|
| `/manual-software-testing/` | `/courses/software-testing-course/manual-testing-course` |
| `/advanced-software-testing/` | `/courses/software-testing-course/advance-software-testing` |
| `/advanced-manual-and-automation-testing-master-program/` | `/courses/software-testing-course/advance-manual-automation-testing` |
| `/database-management-system/` | `/courses/software-testing-course/dbms-course` |
| `/python-programming/` | `/courses/software-testing-course/python-course` |
| `/data-analysis-with-bi-big-data-engineering-master-program/` | `/courses/bi-courses/masters-in-data-engineering` |
| `/big-data-engineering/` | `/courses/bi-courses/masters-in-data-engineering` ⚠ *(pending a product decision — see §7)* |
| `/advanced-business-analyst/` | `/courses/bi-courses/data-analytics` |
| `/machine-learning-and-data-science-with-python/` | `/courses/ds-ml-courses/machine-learning-using-python` |
| `/advanced-machine-learning-and-data-visualization/` | `/courses/ds-ml-courses/machine-learning-course` |
| `/deep-learning-nlp-and-generativeai/` | `/courses/ds-ml-courses/generative-ai-course` |
| `/advanced-data-science-and-machine-learning-masterclass/` | `/courses/ds-ml-courses/data-science-course` |
| `/comprehensive-data-science-and-ai-master-program/` | `/courses/ds-ml-courses/ai-course` |
| `/turbocharged-data-science-course/` | `/courses/ds-ml-courses/data-science-course` |

⚠ **These four already redirect correctly — do not touch them:** `/advanced-automation-testing/`, `/api-testing/`, `/java-programming/`, `/prompt-engineering-with-generativeai/`.

**Acceptance:** each of the 14 gives a **single-hop 301** from `https://www.cinutedigital.com/...` to a target returning 200; the four working ones are unchanged; none is added to the sitemap.

---

## C4-40 · Deloitte duplicate URL — ✅ **already done, no work needed** (verified 1 Dec)

| URL | Impressions (16 mo) | Clicks | Now |
|---|---|---|---|
| `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` | 22,821 | 2,664 | **308 → `/jobs/live-jobs`** |
| `…?jobId=deloitte-data-analyst-intern-mumbai` | 8,414 | 1,128 | **308 → `/jobs/live-jobs`** |

The listing was removed and both forms now permanently redirect to the jobs listing. Google treats 308 like 301, so the duplicate-URL problem is gone. **Leave as is.**

---

## C4-44 · Redirect 9 non-campus / duplicate city pages — **added 1 Dec 2026, revised same day after a code check**
**Effort: S–M · Ship after the three rewritten pages in [25](25-data-science-local-pages.md) are live**

Full table, reasoning, acceptance criteria and **the file for each change: [25 §8 and §10](25-data-science-local-pages.md)**. The city pages are now built from `src/data/cities/` (PR #74), so check §10 before editing. In short:

| From (singular **and** `-courses-in-` plural) | 301 to |
|---|---|
| `/data-science-course-in-{pune, kolkata, hyderabad, delhi, bengaluru, chennai}` | `/courses/ds-ml-courses` |
| `/data-science-course-in-mumbai-central` | `/data-science-course-in-mumbai` |
| `/software-testing-course-in-{chennai, ahmedabad}` | `/courses/software-testing-course` |

1. **Redirects:** add them in `next.config.ts`, plural sources included, so there is never a 308 → 301 chain.
2. **Sitemap:** remove the redirected cities from `COURSE_CITIES` in `src/data/cities/cities.ts`. Do not edit `TIER_1_CITIES` — that would de-index the cities' other courses.
3. **Footer:** in `CityFooter.tsx:75–103`, remove the dead links and add Mira Road and Thane.
4. **Thane:** add `'data-science-course-in-thane'` to `INDEXABLE_SLUG_OVERRIDES` in `src/lib/city-tiers.ts` — **only after** its own `metadata` override replaces the template's "near Thane Station, Mumbai" title.
5. **Same release, every city page:**
   - Remove the "92% / 5000+ / 24/7" stats in `WhyChooseSection.tsx:208–211`.
   - Remove the `HowTo` schema.
   - Stop the schema emitting `courseWorkload: "P6M"` on the kept pages ([25 §7](25-data-science-local-pages.md)). Price is already out of city-page schema (`a886d33e`, 27 Nov).

**Acceptance:**
- Each URL, singular or plural, gives a single-hop 301 to a 200 target.
- None remains in the sitemap or in internal links.
- The Thane page is indexable and contains no "near Thane Station" text.
- No city page shows "92% Job Placement" or emits `HowTo`.

---

## C4-45 · 🆕 New page: Cyber Security & SOC Analyst course — **added 14 Dec 2026**
**Effort: M · Blocked until the classroom batch at Mira Road is confirmed** (item 3 in [26 §6a](26-cyber-security-soc-page.md))

Copy, schema values, the file for each change and acceptance criteria: **[26 §3 and §5](26-cyber-security-soc-page.md)**. In short:

1. New category `cyber-security` and course `/courses/cyber-security-courses/cyber-security-course`, on the shared course template.
2. The category hub is `noindex, follow` and stays out of the sitemap until a second cyber course exists.
3. 301 `/cyber-security-course` to the course page.
4. **No city pages for this course.**
5. Add the corrected syllabus PDF and its `SYLLABUS_LINKS` entry.

**Acceptance:** the course URL is 200, indexable and in the sitemap; the hub is not in the sitemap; no `[CONFIRM` text is visible; the syllabus form sends the cyber security PDF.

---

## C4-42 · 🆕 The SDET page is an orphan Google has never seen
**Effort: S · Added 1 Dec from GSC URL Inspection**

GSC URL Inspection on `/courses/software-testing-course/sdet-course`: **"URL is unknown to Google."** It is in `sitemap.xml`, returns 200 with `index, follow` and a self-canonical — but **nothing links to it**. Zero links from `/`, `/courses`, the testing hub, `/advance-software-testing` or `/automation-testing-course`.

Meanwhile every SDET query (`java sdet course`, `sdet online training`, `sdet course`…) ranks via `/advance-software-testing` at positions 26–45.

**Change:**
1. Link `/sdet-course` from the testing hub (`/courses/software-testing-course`), from `/advance-software-testing` and from `/automation-testing-course`, with descriptive anchors ("What does an SDET do?", "SDET career path").
2. Then request indexing in the GSC UI *(manual — the API is read-only)*.

**Acceptance**
1. `curl` on each of the three pages finds `href="/courses/software-testing-course/sdet-course"`.
2. Within two weeks, URL Inspection reports the page as crawled.

---

## C4-43 · 🆕 A blog slug with a leading space
**Effort: S · Added 1 Dec**

The sitemap contains `https://www.cinutedigital.com/blog/ what-is-selenium-webdriver-beginners-guide` — **a space before the slug.** The post is live only at `/blog/%20what-is-selenium-webdriver-beginners-guide`. The clean URL returns 200 "Post Not Found" with a canonical to the home page.

**Change:**
1. Trim the slug in Sanity to `what-is-selenium-webdriver-beginners-guide`.
2. 301 `/blog/%20what-is-selenium-webdriver-beginners-guide` → `/blog/what-is-selenium-webdriver-beginners-guide`.
3. **Add validation to the post slug field** so it cannot recur:
   ```ts
   validation: Rule => Rule.required().custom(s =>
     s?.current && s.current !== s.current.trim() ? 'Slug must not start or end with a space' : true)
   ```
4. Check every existing slug for a leading space:
   ```groq
   *[defined(slug.current) && string::startsWith(slug.current, " ")]{_type, "slug": slug.current}
   ```
   GROQ has no `endsWith`/`trim`, so for trailing spaces fetch `*[defined(slug.current)]{_id, "s": slug.current}` and filter `s !== s.trim()` in a script.

**Acceptance:** the clean URL returns 200 with the real post; the `%20` URL 301s to it; `sitemap.xml` contains no URL with a space.

---

## C4-05 · Navigation and footer links must not be `<h2>`
**Effort: M · Site-wide, 217 pages**

Every page carries roughly **14 navigation/footer `<h2>` elements**. Search engines and AI retrievers use the heading outline to find answers; CDPL's outline is mostly menu labels. This single change unlocks answer extraction site-wide and is the prerequisite for every FAQ/answer-block ticket.

**Change:** render nav and footer group labels as `<div>`/`<span>` with styling classes, or `<p>` where semantics matter. Keep exactly one `<h1>` per page and let `<h2>`–`<h4>` describe content only.

**Acceptance**
1. On any page, `<h2>` count drops to the content headings only.
2. Zero pages have more than one `<h1>`.
3. No visual change (CSS classes carry the styling).

---

## C4-06 · Index the campus page — ✅ **SHIPPED** (verified 1 Dec)

Production `/mira-road-campus` now serves `index, follow` and is in `sitemap.xml`. ✅

**Follow-ups:**
1. **Request indexing in the GSC UI.** URL Inspection still says "unknown to Google" (re-checked 1 Dec, after the content release) — the sitemap was last downloaded 26 Nov, before the change.
2. ~~Thin page, wrong button, no FAQ schema~~ — **✅ done in `f6e875f3` (27 Nov), verified live 1 Dec:**
   - about 1,020 words of copy
   - "Book a Campus Visit" opens a correctly titled form
   - 12 FAQs with `FAQPage` schema
   - `hasMap` on the `LocalBusiness` schema

   **Still open:** the 7 photo slots are placeholders. Add real campus photos, plus `image` on `LocalBusiness`, as soon as Content supplies them.

---

## C4-07 · Event pages into the sitemap + an indexable archive
**Effort: M**

Event detail pages are indexable but **absent from `sitemap.xml`**, and `/events` has no paginated archive. These are the college MoU, FDP, placement-drive and workshop pages — third-party-verifiable proof no competitor can replicate.

**Change:** add all event detail URLs to the sitemap; build a paginated `/events` archive linking every event; link events from the home page and relevant course pages.

**Acceptance:** every event URL in the sitemap; `/events?page=N` crawlable with real `<a href>` links; every event within two clicks of the home page. **Coordinate with C4-41(b)** — the singular `/event/` route must be resolved first.

---

## C4-08(b) · Lead form on the 30 city pages
**Effort: M (same component as C4-08(a))**

0 of 30 city pages have a form; 24 of 30 have no WhatsApp link. City pages are the highest-intent local landing pages.

**Change:** add the course-page form (name, phone, course, mode) to all 30; add WhatsApp to the 24 missing it.

**Acceptance:** all 30 render a working form and a WhatsApp link; events fire with `page_path`.

---

## C4-12 · Fix the `/contact-us` schema NAP mismatch
**Effort: S**

`/contact-us` emits a phone number and email in JSON-LD that do not match the visible page, and three different phone numbers exist across the site. Inconsistent NAP suppresses local ranking and confuses AI answers.

**Change:** one canonical phone and one canonical email, rendered from a single config constant used by both the visible page and the schema. Replace the hard-coded `+91 98208 53250` / `info@cinutedigital.com` in `src/lib/schema-generators.ts` FAQ answers with that constant.

**Acceptance:** `grep -rE "\+91[0-9 ]{10,}" src/` returns exactly one number; visible page and JSON-LD agree on every page that carries NAP.

---

## C4-13 · Individual page defects (~35 pages)
**Effort: M · Copy from Content**

A batch: `/courses` has a wrong `<h1>`; `/reviews` has a stale title; one course page heading still says "2025"; 14 blog-category pages have missing or duplicate meta descriptions; several pages carry multiple `<h1>`s; a set of titles and meta descriptions exceed display length.

**Change:** apply the per-page table Content supplies. You build the fields; they supply the text.

**Acceptance:** one `<h1>` per page; every page has a unique title ≤ 60 chars and meta description ≤ 155 chars; no "2025" in any 2026 page heading.

---

## C4-14 · Consolidate duplicate author and category URLs
**Effort: S**

Two author URLs exist for one person (`vaibhav-kakade` and `vaibhav-kakade-2026`), splitting that entity, plus duplicate category URLs.

**Change:** pick the canonical URL for each, 301 the duplicates, update internal links.

**Acceptance:** one URL per author and per category; duplicates 301 single-hop; no internal link points at a redirected URL.

---

## C4-11 · Retarget the Python, Java and MySQL course pages
**Effort: S · Copy from Content**

Three pages compete with each other and with the DS/ML family for the same terms. Retargeting is title/H1/meta plus internal links — no new pages.

| Page | New target |
|---|---|
| `…/python-course` | Python **for software testers** |
| `…/java-course` | Java **for Selenium** |
| `…/dbms-course` | MySQL / SQL **for testers** |

**Acceptance:** each title and `<h1>` contains its new target and none contains another's; internal links updated.

---

## C4-15 · Remove `HowTo` schema site-wide (97 pages)
**Effort: S**

Google **retired `HowTo` rich results**. 97 pages still emit it. It produces nothing and adds payload.

**Acceptance:** `grep -ri '"HowTo"' src/` returns nothing.

---

## C4-17 · Merge the 8 duplicate blog posts
**Effort: M · Content decides the winner**

Start with the two Power BI comparison posts — together they hold **13,875 impressions and 3 clicks**:

- `/blog/power-bi-vs-tableau-vs-looker-which-bi-tool-wins-2025` — 7,989 impressions, **0 clicks**
- `/blog/power-bi-vs-tableau-2026` — 5,886 impressions, 3 clicks

**Change:** merge content into the winner, 301 the loser, update internal links. Cycle 2's `previousSlugs` mechanism supports this.

**Acceptance:** each merged pair leaves one 200 and one single-hop 301; no internal link points at a redirected URL.

---

## C4-18 · Indexable paginated blog archive
**Effort: M**

**The blog is 52.9% of all sessions** (1,026 of 1,938 in 28 days, across 236 pages). Deep posts must be reachable.

**Acceptance:** `/blog?page=N` crawlable with real `<a href>` pagination; every post within two clicks of `/blog`; no infinite-scroll-only access.

---

# Sprint 3 — prices and batches in Sanity (P1)

Full reasoning, the complete price table and the UX rules are in **[19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md)**. The build is below.

**Two decisions are already made and must be honoured:**

- **Prices are inclusive of GST.** Every price renders the words `inclusive of GST`.
- **One price covers both modes.** There is no separate online/classroom price. `offers` sits once on the `Course`, never per `CourseInstance`.

## C4-27 · `pricing` object + `pricingSettings` singleton
**Effort: S**

```ts
defineField({
  name: 'pricing', title: 'Pricing', type: 'object',
  fields: [
    { name: 'showPrice',    type: 'boolean', title: 'Show price on the page', initialValue: true },
    { name: 'listPrice',    type: 'number',  title: 'List price (₹) — shown struck through' },
    { name: 'displayPrice', type: 'number',  title: 'Price to display (₹) — the discounted figure',
      validation: Rule => Rule.custom((v, ctx) =>
        ctx.parent?.showPrice && !v ? 'Required when “Show price” is on' : true) },
    { name: 'priceNote',    type: 'string',  title: 'Short note beside the price (optional)' },
    { name: 'emiAvailable', type: 'boolean', title: 'EMI available', initialValue: false },
    { name: 'emiTerms',     type: 'string',  title: 'EMI terms (provider, tenure, eligibility)' },
    { name: 'paymentBasis', type: 'string',  title: 'What the price applies to',
      initialValue: 'one-time payment' },
    { name: 'gstTreatment', type: 'string',  title: 'GST',
      initialValue: 'inclusive',
      options: { layout: 'radio', list: [
        { title: 'Inclusive of GST', value: 'inclusive' },
        { title: 'Plus GST',         value: 'plus' } ] },
      validation: Rule => Rule.required() },
    { name: 'modesOffered', type: 'array', title: 'Delivery modes offered',
      of: [{ type: 'string' }],
      options: { list: [
        { title: 'Live online', value: 'online' },
        { title: 'Classroom',   value: 'classroom' } ], layout: 'grid' },
      initialValue: ['online', 'classroom'],
      validation: Rule => Rule.required().min(1) },
    { name: 'priceVariesByMode', type: 'boolean', title: 'Does the fee differ by mode?',
      initialValue: false, readOnly: true,
      description: 'Confirmed false 24 Nov 2026 — one fee covers online and classroom.' },
    { name: 'disclaimerOverride', type: 'text', rows: 2,
      title: 'Override the global price disclaimer (leave empty to use the global one)' },
  ],
})
```

Plus a **singleton** `pricingSettings`:

```ts
{
  name: 'pricingSettings', type: 'document', title: 'Pricing settings',
  fields: [
    { name: 'disclaimer', type: 'text', rows: 2, title: 'Price disclaimer',
      initialValue: 'Contact us to get the final price.' },
    { name: 'disclaimerMarker', type: 'string', initialValue: '*' },
    { name: 'currency', type: 'string', initialValue: 'INR', readOnly: true },
  ]
}
```

**Why a global default with a per-course override:** 24 courses share one disclaimer. Editing it in 24 places guarantees drift — the exact failure behind the five contradictory student counts.

## C4-27b · Course-fact fields the price block depends on

```ts
{ name: 'hours',            type: 'number', title: 'Total hours' },
{ name: 'sessions',         type: 'number', title: 'Number of sessions' },
{ name: 'sessionLength',    type: 'string', initialValue: '2 hours' },
{ name: 'weeklyCommitment', type: 'string', initialValue: '6–8 hours a week' },
{ name: 'durationWeeks',    type: 'string' },
{ name: 'durationMonths',   type: 'string' },
{ name: 'prerequisite',     type: 'string', title: 'Prerequisite / difficulty' },
{ name: 'eligibilityNote',  type: 'text', rows: 2 },
{ name: 'certificates',     type: 'array', of: [{ type: 'string' }] },
{ name: 'includesInternship', type: 'boolean', initialValue: false },
{ name: 'internshipTerms',  type: 'string',
  hidden: ({ parent }) => !parent?.includesInternship },
{ name: 'externalExamNote', type: 'string',
  description: 'e.g. “ISTQB exam fee is paid separately to ISTQB.”' },
```

All of these are populated for 25 courses in [data/course-pricing-trainers-2026-11-24.csv](../data/course-pricing-trainers-2026-11-24.csv).

## C4-28 · Load the prices
**Effort: M · Depends on C4-27**

Load the 25-course table from the CSV above. **Load the 19 unconflicted courses now**; six rows are awaiting one confirmation (§7) — leave `showPrice: false` on those until it arrives. **ETL Testing and SDET have no price at all** → `showPrice: false`.

**Also: remove every hard-coded rupee figure from `src/`.**

## C4-29 · Render the price block
**Effort: M · Depends on C4-27**

Render order:

> **₹24,000\*** ~~₹30,000~~ · **inclusive of GST** · one-time payment · same fee online or classroom
> *Contact us to get the final price.*

Rules:
1. `₹24,000*` with `₹30,000` struck through; marker from `disclaimerMarker`.
2. **The disclaimer is visible text immediately below the price** — never a tooltip or hover-only. Tooltip text is invisible to crawlers and AI retrievers, which defeats the point of publishing a price.
3. Accessibility: marker gets `aria-describedby` pointing at the disclaimer's `id`; the marker itself is `aria-hidden` so a screen reader hears price then disclaimer, not "asterisk".
4. `Intl.NumberFormat('en-IN')` → `₹1,00,000`, not `₹100,000`.
5. `showPrice: false` → render **"Fee on request"** plus the enquiry form. **Never** ₹0, "N/A" or an empty row.
6. **No computed "X% off" badge.** The real discount varies 10–30% between sibling courses and a computed badge would contradict the data.
7. No "limited time offer" without a real deadline field.
8. The GST label renders on **every** surface showing a price: course page, fees page, city pages, batch table, schema.

## C4-30 · `batchGroup` and `batch` document types
**Effort: M**

```ts
// batchGroup — a named set of courses that share batches
{
  name: 'batchGroup', type: 'document', title: 'Batch group',
  fields: [
    { name: 'title', type: 'string', validation: Rule => Rule.required() },
    { name: 'slug',  type: 'slug', options: { source: 'title' } },
    { name: 'label', type: 'string', title: 'Label shown on the page',
      description: 'e.g. “Crash Courses (20 hr)”' },
    { name: 'courses', type: 'array', of: [{ type: 'reference', to: [{ type: 'course' }] }] },
  ],
}
```

```ts
// batch — one concrete batch
{
  name: 'batch', type: 'document', title: 'Batch',
  fields: [
    { name: 'startDate', type: 'date', validation: Rule => Rule.required() },
    { name: 'endDate',   type: 'date' },
    { name: 'mode',      type: 'string', validation: Rule => Rule.required(),
      options: { list: [
        { title: 'Classroom — Mira Road', value: 'classroom' },
        { title: 'Live online',           value: 'online' },
        { title: 'Hybrid',                value: 'hybrid' } ] } },
    { name: 'days', type: 'array', of: [{ type: 'string' }],
      options: { list: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] } },
    { name: 'timeFrom', type: 'string', title: 'Start time (IST, 24h, e.g. 19:00)' },
    { name: 'timeTo',   type: 'string', title: 'End time (IST, 24h)' },
    { name: 'note',     type: 'string', title: 'Short note (optional)',
      description: 'e.g. “Weekend batch”. No seat counts unless they are real.' },
    { name: 'status', type: 'string', initialValue: 'open',
      options: { list: [
        { title: 'Open', value: 'open' },
        { title: 'Filling fast', value: 'filling' },
        { title: 'Closed', value: 'closed' } ] } },

    // ---- the conditional part ----
    { name: 'appliesToType', type: 'string', title: 'This batch is for',
      validation: Rule => Rule.required(), initialValue: 'courses',
      options: { layout: 'radio', list: [
        { title: 'Specific course(s)', value: 'courses' },
        { title: 'A batch group',      value: 'group' } ] } },
    { name: 'courses', type: 'array', title: 'Courses',
      hidden: ({ parent }) => parent?.appliesToType !== 'courses',
      of: [{ type: 'reference', to: [{ type: 'course' }] }],
      validation: Rule => Rule.custom((v, ctx) =>
        ctx.parent?.appliesToType === 'courses' && !v?.length ? 'Pick at least one course' : true) },
    { name: 'group', type: 'reference', to: [{ type: 'batchGroup' }], title: 'Batch group',
      hidden: ({ parent }) => parent?.appliesToType !== 'group',
      validation: Rule => Rule.custom((v, ctx) =>
        ctx.parent?.appliesToType === 'group' && !v ? 'Pick a group' : true) },
  ],
  orderings: [{ title: 'Start date', name: 'startAsc', by: [{ field: 'startDate', direction: 'asc' }] }],
}
```

`appliesToType` as a **radio with `hidden` on both branches** is what makes it genuinely conditional in the Studio — the editor sees either a course picker or a group picker, never both.

## C4-31 · Resolve and render upcoming batches
**Effort: M · Depends on C4-30**

```groq
*[_type == "batch" && startDate >= $today && status != "closed" && (
    (appliesToType == "courses" && $courseId in courses[]._ref) ||
    (appliesToType == "group"   && group._ref in *[_type=="batchGroup" && $courseId in courses[]._ref]._id)
)] | order(startDate asc) [0...3] {
  startDate, endDate, mode, days, timeFrom, timeTo, note, status,
  "groupLabel": group->label
}
```

Rules:
1. **Past batches disappear via the query**, never a manual flag. No editor action required.
2. Render as a **crawlable `<table>`**, not an accordion — collapsed content is weaker for extraction.
3. Show the group label where a batch comes from a group ("Crash Courses (20 hr)").
4. **No batch upcoming** → fallback copy plus the enquiry form, never an empty table.

## C4-32 · Seed the "Crash Courses (20 hr)" group
**Effort: S**

Members: **Advanced Excel, Power BI, Tableau, Prompt Engineering** — all 20 hours / 3 weeks, so they genuinely share a schedule.

## C4-33 · Schema from the same data
**Effort: M · Depends on C4-28, C4-31**

```json
{
  "@type": "Course",
  "name": "Manual Software Testing Course",
  "provider": { "@id": "https://www.cinutedigital.com/#organization" },
  "timeRequired": "PT50H",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "priceCurrency": "INR",
      "minPrice": 24000,
      "valueAddedTaxIncluded": true
    },
    "availability": "https://schema.org/InStock",
    "url": "https://www.cinutedigital.com/courses/software-testing-course/manual-testing-course"
  },
  "hasCourseInstance": [
    { "@type": "CourseInstance", "courseMode": "Onsite",
      "courseSchedule": { "@type": "Schedule", "startDate": "2026-12-07", "endDate": "2027-02-01",
        "repeatFrequency": "Weekly", "byDay": ["Saturday","Sunday"] },
      "location": { "@type": "Place", "name": "CDPL Mira Road Campus" } },
    { "@type": "CourseInstance", "courseMode": "Online",
      "courseSchedule": { "@type": "Schedule", "startDate": "2026-12-14", "endDate": "2027-02-08",
        "repeatFrequency": "Weekly", "byDay": ["Monday","Wednesday","Friday"] } }
  ]
}
```

| Do | Don't |
|---|---|
| `priceSpecification.minPrice` = `displayPrice` | A firm `Offer.price` while the page says "contact us for the final price" |
| **One `offers` on the `Course`** | `offers` on each `CourseInstance` — that implies price varies by mode or batch |
| `valueAddedTaxIncluded: true` | Leaving tax treatment unstated |
| Omit `offers` when `showPrice` is false | `price: 0`, `price: null` or a placeholder |
| One `CourseInstance` per **future** batch, from the same data as the table | Invented or past dates |
| `location` only on classroom/hybrid instances | A Mira Road `location` on a live-online batch |

## C4-35 · Surface price + next batch on city pages and the fees page
**Effort: S · Depends on C4-28, C4-31** — from the same source, so they can never drift.

## C4-36 · Remove the superseded live prices — **P0 within this sprint**
**Effort: S · Ships with C4-28**

**(a)** `/courses/software-testing-course/manual-testing-course` FAQ currently says *"Online: ₹15,000 + GST. Classroom: ₹18,000 + GST."* That is wrong on the figure, the tax treatment **and the mode split**. It is a **copy rewrite, not a find-and-replace** — Content supplies the new answer.

**(b)** Remove the ₹19,999 / ₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000 values from the 30 city pages' JSON-LD and feed them from C4-35 instead.

**Acceptance:** `grep -r "+ GST" src/` returns nothing; no page states a different fee for online than for classroom (`grep -riE "online.{0,40}₹|classroom.{0,40}₹" src/`).

## C4-37 · Render the course-fact context block
**Effort: M** — hours, sessions, session length, weekly commitment, duration, prerequisite, eligibility, certificates, internship, external-exam note, and the GST label, all from C4-27b.

## C4-38 · "0-cost EMI\*" has an asterisk and no terms
**Effort: S** — render `emiTerms` wherever the claim appears, **or remove the claim**. An asterisk with nothing behind it is the same defect as an unsourced statistic.

## C4-34 · Named trainers as `Person` schema
**Effort: M · ⚠ Blocked on consent + LinkedIn URLs (§7)**

Ten trainers are known. Link the trainer `Person` entity to the blog-author page for **Vaibhav Kakade** and **Teshoo Rai** (one person, one entity) — which also makes C4-14 more valuable.

---

# Backlog (P2 / P3)

| # | Ticket | Note |
|---|---|---|
| C4-16 | Reduce HTML payload — median 504 KB → under 350 KB | After C4-05 and C4-15, which remove some of it |
| C4-19 | OG image re-export, 1200×630 WebP, 73 files | Design task |
| C4-20 | `VideoObject` + transcripts on video pages | 0 of 79 YouTube videos indexed |
| C4-22 | Single-hop `http://cinutedigital.com/{path}` | Currently 2 hops (308 → 301). Negligible |
| C4-23 | **Thane city pages only** (testing + data science) | **After** C4-06 and C4-08. Borivali and the rest are deferred — they have no measurable demand |
| C4-24 | Consolidate BI/DM city pages outside demand cities | ~17,000 impressions, 15 clicks, average position above 50. Needs sign-off |
| C4-25 | `Syllabus` schema on course pages | TryCatch emits it |

---

# 7. Blocked on Management — do not start these

| Ticket | Waiting for |
|---|---|
| C4-03 | The substantiable student figure (or none); the Google rating to publish beside **432 reviews**; whether "50+ Hiring Partners" is nameable |
| C4-09 | Real batch dates per course and mode, plus who maintains them |
| C4-10 / C4-34 | Trainer consent + LinkedIn URLs for the 10 named trainers |
| C4-26 | Whether the old city-page prices are real *(expected answer: no — C4-36 removes them)* |
| C4-28 *(6 of 25 rows)* | Confirmation of the six repriced courses — the other 19 can load now |
| C4-38 | EMI provider, tenure, eligibility, processing fee — **or** permission to remove the claim |
| C4-39 *(1 of 14 rows)* | Whether "Big Data Engineering" is sold separately, which decides that one redirect target |
| — | **Full Stack course**: do not build anything until the product is confirmed. Building a page with placeholder curriculum or fees is what produced 272 dead `/web-development-course-in-{city}` URLs |

The full question list, with recommended answers, is in [21-open-decisions.md](21-open-decisions.md).

---

# 8. Verification script

Run after each sprint. Needs `curl` and `bash` only.

```powershell
bash docs/seo-audit/cycle-4/scripts/verify.sh
```

It checks: the five soft-404 routes return 404, a sample of `/blog/post/*` redirects correctly, the 14 legacy course URLs 301, the four working legacy URLs are untouched, the campus page is indexable, and all 217 sitemap URLs still return 200.

---

# 9. Suggested order

| Week | Tickets | Why this order |
|---|---|---|
| **1** | **C4-41**, C4-01, C4-02, C4-04 | Stops 20% of traffic hitting 404s and removes every live policy risk. None needs a decision |
| **2** | C4-21, C4-08(a), C4-39, **C4-42, C4-43** *(C4-40 ✅ done)* | Measurement starts working; the 1,600-volume B2B keyword gets somewhere to convert; the remaining dead URLs close; the SDET page gets discovered; the space-in-slug post gets a real URL |
| **3** | C4-05, C4-07, C4-12, campus follow-ups (C4-06 ✅ shipped), **C4-44** (9 redirects + shared-claim cleanup, see 25 §10) after the doc-25 copy is live | Heading outline and event proof — the prerequisites for the content work. Campus page: fix the visit button, add FAQ schema and campus images |
| **4–5** | C4-27 → C4-38 | Prices and batches, once the six confirmations arrive. C4-36 ships **in the same release** as C4-28 so two prices are never live at once |
| **6** | C4-11, C4-13, C4-14, C4-15, C4-17, C4-18, C4-08(b) | On-page cleanup and the blog archive |
| When 26 §6a is answered | **C4-45** (cyber security course page) | New demand, starting from zero. Independent of every other ticket |
| Later | Backlog | — |

**The one sequencing rule that matters:** **C4-36 must ship in the same release as C4-28.** If new prices go live while the old ones remain, the site states two different fees for the same course.
