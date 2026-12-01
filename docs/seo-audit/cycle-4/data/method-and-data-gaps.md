# Method, Data Dictionary and Data Gaps

**Date:** 24 November 2026

## 1. What was actually done

| Step | Method | Output |
|---|---|---|
| CDPL URL discovery | `GET https://www.cinutedigital.com/sitemap.xml`, extracted every `<loc>` | `cdpl-sitemap-2026-11-24.txt` — 217 URLs |
| CDPL crawl | All 217 URLs fetched with a desktop Chrome user-agent, 8 parallel, follow-redirects, 30 s timeout | 217 HTML responses, all HTTP 200 |
| CDPL parsing | `scripts/extract.js` — regex extraction of title, meta, canonical, robots, headings, JSON-LD `@type` values, body word count, images, links, forms, contact elements, claim patterns | `cdpl-onpage-audit-2026-11-24.csv` — 217 rows × 28 columns |
| CDPL analysis | `scripts/analyze.js` — page-type classification, duplicate detection, distribution stats, thin-page and claim detection | §5, §6 findings |
| Redirect testing | 6 entry patterns (http/https × www/non-www × trailing slash), plus a legacy flat course slug and a retired web-development URL, measured with `curl -w "%{num_redirects}"` | §5.A.1, §5.A.4 |
| Soft-404 testing | 7 deliberately non-existent slugs across 5 dynamic routes + 2 static route patterns | §5.A.2 |
| Hidden-page testing | `/mira-road-campus`, `/trainers`, `/thank-you`, `/events/upcoming`, `/llms.txt`, `/llms-full.txt`, 3 event detail pages — status + robots meta | §1.3, §5.A.3 |
| NAP consistency | Pattern-matched every phone number and email across all 217 fetched pages | §1.1 |
| Competitor discovery | `robots.txt` + XML sitemaps for all 5 domains (Great Learning: 14-sitemap index, 5 child sitemaps sampled; Besant: 3 sitemaps; TryCatch: 2) | `competitor-*-urls.txt` — 7,386 URLs |
| Competitor classification | `scripts/comp-class.js` — city/locality matching against 46 Indian city and locality tokens, 8 topic regexes, content-format patterns, URL-depth distribution | §2, §3, §4 |
| Competitor page anatomy | 10 representative pages fetched and parsed with `scripts/anatomy.js` — word count, headings, schema, forms, fees, batch mentions, trust-block language | §2, §3.6 |
| Repository verification | `src/data/courses/` (catalog, registry, slugs), `src/lib/schema-generators.ts`, `src/app/` route tree, and a search across all 167 local and remote branches for `*full-stack*` | §1.2, §9 |
| Cycle 3 retrieval | Read from git stash commit `fb66073d` (read-only; nothing restored or modified) | all Cycle 3 citations |
| Keyword volume merge | 150 supplied rows parsed from [keyword-volumes-supplied-2026-11-24.tsv](keyword-volumes-supplied-2026-11-24.tsv) and joined to the request list by exact lowercased keyword match. `scripts/merge-volumes.js` normalises `22.2K`→22200 and `2.41k`→2410, keeps `n/a` as null rather than 0, and keeps an explicit `0` distinct from `n/a`. Coverage checked both ways: **1 requested keyword not returned** (`advanced excel course`), 0 returned keywords not requested | [keyword-volume-filled-2026-11-24.csv](keyword-volume-filled-2026-11-24.csv), §8 and §10 re-prioritisation |
| **GSC / backlink / GBP analysis, 25 Nov** | The GSC export's six sheets converted to CSV (`scripts/xlsx2csv.js`). Top-1,000 queries classified by intent with ordered regex rules, first match wins (`scripts/gsc-analyse.js`), and cross-referenced against the 151-keyword plan by exact lowercased match. Backlinks aggregated by referring domain with authority bands, anchor and target tallies, and a blog-network pattern match (`scripts/backlinks.js`); the gap matrix filtered to domains with 0 CDPL links and ≥2 competitor links. GBP figures transcribed from the screenshots and the supplied term list. **The GA4 file was checked against the live site and rejected — wrong property (§3.2)** | [../22-measurement-baseline.md](../Developer%20folder/22-measurement-baseline.md) and the `gsc-*`, `backlink-gap-matrix`, `gbp-*` CSVs here |
| **Second workbook, 25 Nov** | `CDPL course Details & Fees.xlsx` unzipped and all **13 sheets** parsed. V7-vs-V6 price diff computed row-by-row on all 25 priced courses (`scripts/diff-v6-v7.js`): **19 identical, 6 differing, all reductions** — which resolved the "six conflicting prices" question. All 13 sheets also searched for `salary`/`LPA`/`CTC`/`stipend`, `EMI`/`instalment`, `batch`/`start date`, `GST`, `full stack`, `SDET` and `Playwright` | [19 §1.0–§1.1](../Developer%20folder/19-pricing-and-batches-spec.md) · the SDET, Playwright and EMI answers |
| **Legacy URL audit, 25 Nov** | The 18 course URLs listed in `Sheet5` fetched with `curl -L` and a desktop Chrome UA; final status, hop count and effective URL recorded. **14 of 18 return 404.** Each dead URL hand-mapped to a live target from the sitemap | [legacy-course-urls-2026-11-25.csv](legacy-course-urls-2026-11-25.csv) · [05 §A.5](../Developer%20folder/05-technical-seo-audit.md) · ticket C4-39 |
| **Job-profile extraction, 25 Nov** | `CourseWiseJobProfiles` parsed with course names forward-filled across merged header rows (`scripts/jobprofiles.js`) → **72 profiles across 19 courses** | [course-job-profiles-2026-11-25.csv](course-job-profiles-2026-11-25.csv) · [19 §1.7](../Developer%20folder/19-pricing-and-batches-spec.md) |

**Reproducing it:** the scripts in `scripts/` need only Node 22. No Python, no Sanity token, no `next build`. Each takes the scratch directory as its first argument.

```powershell
node scripts/extract.js <dir> <dir>/cdpl-onpage.csv
```

```powershell
node scripts/analyze.js <dir>/cdpl-onpage.csv
```

```powershell
node scripts/comp-class.js <dir>
```

```powershell
node scripts/anatomy.js <dir>
```

```powershell
node scripts/merge-volumes.js data/keyword-volume-request.csv data/keyword-volumes-supplied-2026-11-24.tsv data/keyword-volume-filled-2026-11-24.csv
```

## 2. CSV data dictionary — `cdpl-onpage-audit-2026-11-24.csv`

| Column | Meaning |
|---|---|
| `url` | Absolute URL as listed in the sitemap |
| `http` | HTTP status after following redirects (all 200) |
| `title`, `title_len` | `<title>` text and character length |
| `meta_description`, `desc_len` | Meta description and character length |
| `h1_count`, `h1` | Number of `<h1>` elements and the text of the first |
| `h2_count`, `h3_count` | Heading counts. **Note: `h2_count` includes ~14 navigation/footer `<h2>`s on every page** (§6.2) |
| `canonical`, `canonical_self` | Canonical URL, and `self` / `OTHER` after trailing-slash normalisation |
| `robots_meta` | `content` of `<meta name="robots">`, empty if absent |
| `schema_types` | Space-separated unique `"@type"` values found in all JSON-LD blocks |
| `word_count` | Words in visible body text after stripping `<script>`, `<style>` and tags. Includes navigation and footer text, so treat as an upper bound |
| `html_kb` | Raw HTML response size in KB |
| `img_count`, `img_no_alt`, `img_empty_alt` | `<img>` total, missing `alt` attribute, `alt=""` |
| `internal_links`, `external_links` | `<a href>` counts, internal = relative or same-host |
| `forms` | `<form>` element count |
| `whatsapp_refs` | Matches for `wa.me` or `whatsapp` |
| `tel_links` | `href="tel:"` count |
| `placement_guarantee` | `YES` if body matches `placement guarantee` / `100% placement` / `guaranteed placement` |
| `price_shown` | `YES` if body contains a `₹`, `INR <digits>` or `Rs. <digits>` pattern |
| `stat_claims` | Up to 4 matches of `<number>+ Students/Learners/Hiring Partners/Alumni/Placed` |
| `h2_list` | First 45 `<h2>` texts, pipe-separated |

**Known limitations.** Regex parsing, not a DOM parser: a heading containing unusual nested markup may be mis-measured. `word_count` includes chrome. `price_shown` detects a currency pattern anywhere in the body, so it does not prove a fee is *stated for that course* — §6 notes where the distinction matters. Content rendered only by client-side JavaScript after hydration is not captured (this materially affects the Rahul Shetty Academy analysis, which is itself a finding — §2.5).

## 3. Data gaps — what to send, exactly

> ## ✅ Status update, 25 November 2026 — most of §3 is closed
>
> | Gap | Status |
> |---|---|
> | GSC Performance (Queries + Pages, 16 months) | ✅ **SUPPLIED** — analysed in [../22-measurement-baseline.md](../Developer%20folder/22-measurement-baseline.md) |
> | GSC Manual actions | ✅ **SUPPLIED** — none |
> | Google Business Profile | ✅ **SUPPLIED** — 9,253 actions, 157 search terms, 432 reviews |
> | Backlink export + competitor link gap | ✅ **SUPPLIED** — 8,080 links, 6,572 domains, 10,000-domain gap matrix |
> | Lighthouse / PageSpeed | ✅ **SUPPLIED** — lab data, staging |
> | GA4 landing pages | ✅ **SUPPLIED** (second attempt — the first file was the *Testriq* property). ⏳ Still needed organic-filtered over 13 months |
> | GSC Links / field CWV / Coverage | ⏳ Still needed |
>
> The remaining asks are restated in [../21-open-decisions.md](../Developer%20folder/21-open-decisions.md) Section C.

### 3.1 Google Search Console — highest priority

| Export | Path | Unblocks |
|---|---|---|
| Performance → Queries | Last 16 months, Web search, **export all rows** | **Now the biggest single gap.** Volumes arrived (§3.3) but no *ranking, click or impression* figure exists for them — so there is no baseline to measure the 90-day plan against, and no way to tell which of the 150 keywords CDPL is already close on. Also drives the §7.B.1 CTR-rewrite ranking |
| Performance → Pages | Last 16 months, export all | Per-URL click/impression data for §6 |
| Performance → Search Appearance | Last 16 months | AEO measurement (§12.5) |
| **Links** → external, top linked pages, linking sites, anchor text, internal links | Full export | ⏳ Still needed. A **Semrush** export arrived 25 Nov (8,080 links / 6,572 domains, 99.92% at authority 0–10 — [../22 §5](../Developer%20folder/22-measurement-baseline.md)), but GSC shows what **Google itself** attributes, which is the figure that matters for the disavow decision |
| **Core Web Vitals** → mobile + desktop URL groups | Export or screenshots | §5.B.1 field data |
| **Pages (Coverage)** → every reason, drill-downs included | Export all | Current index size (§5.A.5) |
| Sitemaps | Screenshot: submitted vs discovered, errors | §5.A.3 |
| Crawl stats | Settings → Crawl stats | Crawl-budget effect of the soft-404 fix |
| Manual actions + Security | Screenshot | Confirms whether the `AggregateRating` issue has already been actioned |
| Whether a **Domain property** exists | Yes/no | Cross-subdomain and protocol coverage |

### 3.2 Google Analytics 4 — ✅ supplied on the second attempt

**The first file was the wrong property.** `Landing_page_Landing_page.csv` (25 Nov) carried the header *Account: Cinute Digital Pvt. Ltd · **Property: Testriq***, and its landing pages were not CDPL routes — `/careers` (14,549 sessions) is Testriq's, and its `/blog/post/` URLs resolved on testriq.com. **Nothing from it was used.**

**The corrected export** — `Landing_page_Landing_page (1).csv`, *Property: Cinute Digital Pvt. Ltd.*, **28 Oct – 24 Nov 2026, All Users** — is analysed in [../22 §7](../Developer%20folder/22-measurement-baseline.md): 1,938 sessions, 22 key events, and the finding that **20% of sessions land on a URL returning 404**.

> **A caution worth recording, because it nearly caused an error.** The Testriq file was rejected partly because its `/blog/post/` URLs 404 on cinutedigital.com. The correct CDPL file **also contains `/blog/post/` URLs** — 136 of them, 319 sessions. The difference is that on CDPL these are *legacy URLs of CDPL's own posts* that now 404, with live equivalents at `/blog/{slug}`; on Testriq they are live pages. Same URL shape, opposite meaning. Each of the 136 was therefore tested individually rather than assumed, and both the legacy path and its modern equivalent were checked — [legacy-blog-urls-2026-11-25.csv](legacy-blog-urls-2026-11-25.csv).

**Still needed:** the same report **filtered to organic**, India, bots excluded, over 13 months, plus the key-event definitions.

**Nothing from that file has been used anywhere in this cycle.** Please re-export from the **Cinute Digital** property with the settings below.



| Export | Settings | Unblocks |
|---|---|---|
| Landing page report, **organic only**, India, bots excluded | Last 13 months | Every conversion figure in §15, §17 |
| Key-event definitions | Admin → Events screenshot | Confirms the §15.5 rebuild |
| Conversions by landing page | Post-fix | §17 Level 3 |
| Traffic acquisition with the session-source list | Last 13 months | AI-referral trend (§13.1.1) |

### 3.3 Keyword tools

| Export | Columns needed | Unblocks |
|---|---|---|
| Semrush / Ahrefs — CDPL organic keywords | keyword, position, volume, KD, URL, intent | §8 volumes and difficulty |
| Semrush / Ahrefs — the 5 competitor domains | same | §4 gap quantification. ⚠ **Besant and Naresh IT block SemrushBot**, so their data will be partial whichever tool is used |
| ~~**Google Keyword Planner / Semrush — the 151-keyword request list**~~ | ✅ **SUPPLIED 24 Nov 2026** | **Closed.** Volume + KD for **150 of 151** keywords → [keyword-volume-filled-2026-11-24.csv](keyword-volume-filled-2026-11-24.csv). §8 and §10 re-prioritised on it. **Outstanding:** (a) `advanced excel course` — the one keyword not returned, and a live CDPL crash course; (b) CPC for the commercial terms, to sanity-check intent value; (c) **`digital marketing course` and `digital marketing courses`** — needed to settle the conflict between this set (7 DM keywords, 3,860 total) and `CDPL Report.xlsx` (14,800 at KD 0.24) |
| Backlink export for all 6 domains | referring domain, URL, anchor, DR/DA | §11 |
| The **`SEO_Keyword_Analysis_for_Cinute_Digital_Pvt._Ltd.pdf`** Cycle 3 saw in Downloads but was not given | — | May already contain much of the above — please share or confirm it should be ignored |

### 3.4 Google Business Profile

Analyst access, or exports of: Performance (views by search/maps, direction requests, calls, website clicks, messages), the queries report, review count and average, primary and secondary categories, **and the exact profile name** — Cycle 3 found a keyword-stuffed suffix ("A Premier Software Training Institute (CDPL)") in the Maps place URL, which is a suspension risk (§14.5.5).

### 3.5 AI platform checks

The 22-prompt set in §13.5, run in **signed-in** ChatGPT, Gemini, Perplexity and Copilot sessions. Record: date · platform · prompt · CDPL mentioned Y/N · CDPL linked Y/N · competitors mentioned · fact or page cited. Neither Cycle 3 nor Cycle 4 could run these — Perplexity gates behind sign-up and the others need accounts.

### 3.6 Business decisions — the real blockers

> **Update, 24 Nov 2026 (later the same day):** the user supplied `CDPL Course Details.xlsx`. It **answers questions 6 (fee ranges) and 5 (named trainers)** and supplies hours, sessions, duration, prerequisites and certificates for 25 courses. See [../19-pricing-and-batches-spec.md](../Developer%20folder/19-pricing-and-batches-spec.md) and [course-pricing-trainers-2026-11-24.csv](course-pricing-trainers-2026-11-24.csv).
>
> Three caveats carried into that document: sheets 1 and 2 **disagree on six prices**; sheet 2 contains internal **"Min fees"** figures that must never be published; and the workbook contains **no salary data at all** (searched for salary/LPA/CTC/package/stipend — zero matches), so the salary pages in §7.A.3 still need externally sourced figures. Question 7 (city-page schema prices) is now sharper, not resolved: those figures match nothing in this workbook, so one of the two sets is wrong.
>
> **Update, 24 Nov (later still): GST is confirmed inclusive.** The workbook never stated it; the user did. That closes the last blocker on publishing prices — [19 §0.1 and §2.2a](../Developer%20folder/19-pricing-and-batches-spec.md). It also raised two new questions that need a person rather than a document: whether online and classroom modes are priced apart, and whether Sales needs a grandfathering line for anyone quoted the superseded ₹15,000 + GST.

| # | Question | Blocks |
|---|---|---|
| 1 | Which student/learner figure, if any, is substantiable? | C4-03, all trust copy, GEO entity consistency |
| 2 | Canonical rating value, count and source? | C4-03, `/reviews` |
| 3 | Can "50+ Hiring Partners" be backed by nameable partners? | C4-03, `/about-us`, home |
| 4 | Real batch dates per course and mode, plus an update process? | C4-09, AEO, conversion |
| 5 | 2–3 named trainers per family with credentials, LinkedIn and consent? | C4-10, E-E-A-T, GEO |
| ~~6~~ | ~~Publishable fee ranges per family?~~ | ✅ **ANSWERED.** `CDPL Course Details.xlsx` supplies them, the user confirmed the Excel is authoritative, and **GST is confirmed inclusive** (24 Nov) — [19 §0](../Developer%20folder/19-pricing-and-batches-spec.md). Outstanding: the six sheet-1/sheet-2 conflicts, ETL and SDET fees, EMI terms, and whether online and classroom are priced apart |
| 7 | Are the city-page schema prices (₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000) real? | C4-26, schema honesty |
| 8 | **Full Stack:** curriculum, stacks, duration, hours, mode, fees, EMI, eligibility, trainers, placement terms | The whole §9 workstream |
| 9 | Was `disavow.txt` uploaded to GSC? | §11 risk status |
| 10 | Is the AI-in-testing content backed by actual curriculum? ⚠ **Still open, and sharper:** all 13 sheets of the 25 Nov workbook contain **no AI-in-testing module** — the only AI content is the Prompt Engineering crash course and the Deep Learning/GenAI course, both in the DS family, not in testing | §7.A.4 hub (spokes can ship regardless). **Also gates the "AI-Powered Software Testing" flagship name** ([19 §1.5](../Developer%20folder/19-pricing-and-batches-spec.md)) |
| ~~11~~ | ~~Is Playwright taught as a module with its own hours?~~ | ✅ **ANSWERED 25 Nov.** Taught **inside** the 55-hour *"Web Automation Testing using Selenium WebDriver/Playwright"* certificate on two programmes — not a standalone module. So: a Playwright **section** on the automation page, not a course page ([07 §A](../Developer%20folder/07-content-gap.md), [10](../Developer%20folder/10-content-calendar-90-day.md) item 25) |
| ~~13~~ | ~~Is SDET a sellable course?~~ | ✅ **ANSWERED 25 Nov.** SDET appears in all 13 sheets **only as a job profile**. Rebuild `…/sdet-course` as a role page; no price needed |
| 12 | Jobs model: curated `JobPosting` feed, or re-purpose `/jobs/live-jobs`? | Cycle 3 open item; 2,700 redirected clicks land there |

## 4. What this cycle deliberately did not do

- **No code changed, no live-site change.** Documentation only, per the brief and the user's instruction that the developer implements.
- **No `next build`, no `ANALYZE=true`** — `CLAUDE.md` forbids exercising the production Sanity token from a dev machine.
- **Cycle 3's stash was not restored or modified** — read-only via `git show fb66073d:…`. See the README for how to preserve it.
- **No invented numbers.** Every backlink, ranking, traffic estimate and AI-citation figure is marked `ND` or NEEDS DATA. **Search volume and keyword difficulty are the exception as of 24 Nov** — they were supplied by the user for 150 keywords and are reproduced exactly as given, with `n/a` kept as `n/a` rather than rounded to zero. No volume is inferred, interpolated or estimated for the keywords that were not measured; those still read `ND`.
- **No full crawl claimed.** 217 sitemap URLs were fetched. Cycle 3's 2,800-URL inventory (including noindexed and legacy URLs) is the wider picture and is cited where relevant; this cycle covered the live indexable set.
- **Rankings: now measured, not checked by a tracker.** Positions come from the 16-month GSC export supplied on 25 Nov ([../22](../Developer%20folder/22-measurement-baseline.md)), which is Google's own averaged data rather than a rank tracker's sample. No position is stated for any keyword absent from that export, and no competitor position is stated anywhere.
