# Executive Summary — Cycle 4 Organic Growth Strategy

**Date:** 24 November 2026 · **Site:** https://www.cinutedigital.com/ · **Method:** all 217 sitemap URLs fetched live and parsed; five competitors' sitemaps and sample course pages fetched and parsed; repository source inspected on 167 branches.

> # 🔄 Update, 1 December 2026 — live Search Console API
>
> Read-only API access arrived on 30 Nov. Pulling **all 9,347 queries** (not the export's 1,000), a **post-Deloitte three-month window** and **URL-level index status** changed four things — [22 §10](22-measurement-baseline.md):
>
> 1. **The real baseline is about 160 clicks a month**, 82% brand. Course-intent search produced **3 clicks on 11,711 impressions in three months (0.03%).** Measure the plan against that, not against 5,610.
> 2. **The SDET page is unknown to Google.** It is in the sitemap but nothing links to it, and every SDET query lands on `/advance-software-testing` instead. New ticket **C4-42**.
> 3. **The campus page went live** (`index, follow`, in the sitemap) — C4-06 shipped. Google has not crawled it yet; request indexing by hand.
> 4. **A new Selenium post has a leading space in its slug**, so it is only reachable at `/blog/%20what-is-…` and the clean URL is a soft 404. New ticket **C4-43**.
>
> Two corrections to my own earlier findings: **STTP is not a CTR win** (see below), and **there is no evidence CDPL ranks for `data analyst course` or `power bi course`** — the 16-month positions were noise. The Deloitte duplicate URL (C4-40) turned out to be **already redirected**; no work needed.

> # ⚠ Read this first — 25 November 2026
>
> Search Console, backlink and Google Business Profile data arrived, and **one number reframes the whole cycle**.
>
> ## Course intent converts at 0.10%
>
> Over 16 months: **5,610 clicks from 339,578 impressions.** Classifying the top 1,000 queries by what the searcher wanted:
>
> | Intent | Clicks | Impressions | CTR |
> |---|---|---|---|
> | Deloitte *(someone else's employer brand)* | **38.4%** | 16.0% | 6.92% |
> | Brand | **35.2%** | 9.3% | 10.94% |
> | Jobs / internships | **22.0%** | 5.1% | 12.53% |
> | **Course / training intent** | **1.8%** | **50.8%** | **0.10%** |
>
> **Half of everything Google shows CDPL for is a course search, and one click in a thousand follows.** 95.6% of all clicks come from the brand, from Deloitte, or from job seekers.
>
> And **54.3% of all clicks come from a single Deloitte job listing that was removed in August 2026** — confirming Cycle 3's 55% figure exactly. More than half of CDPL's organic traffic has an expiry date that has already passed.
>
> **This does not weaken the plan in this document — it is the plan's justification.** Everything in §4 and in [08](08-keyword-research-mapping.md)/[10](10-content-calendar-90-day.md) targets the one intent category that currently converts at a tenth of a percent. Full analysis, with the pages and queries responsible: **[22-measurement-baseline.md](22-measurement-baseline.md)**.
>
> ### Three fixes the data moved to the front
>
> 1. ~~**`/services/sttp`** — one answer block is the biggest CTR win on the site.~~ ↻ **Corrected 1 Dec:** the definition is already in the title (shipped 31 Aug) and CTR barely moved — "full form" searches are zero-click. The page's value is as a **college enquiry page**, which needs the form (C4-08), not a snippet. [22 §2.1](22-measurement-baseline.md)
> 2. **`/blog/python-oop-concepts-beginners` — 18,145 impressions, 0.47% CTR.** Now the biggest real CTR opportunity.
> 3. **The two Power BI comparison posts hold 13,875 impressions and 3 clicks between them.** The merge that [07 §C.1](07-content-gap.md) recommended is now quantified.
>
> ### And three facts that settle open questions
>
> - **Review count is 432** (Google Business Profile) — the figure to publish, replacing the four contradictory ones.
> - **The self-applied review stars earned 3 clicks in 16 months.** Removing them (ticket C4-02) costs nothing. ✅ No manual actions.
> - **The Google Business Profile is found through course searches** — `selenium` 115, `manual testing` 98, `software testing` 85, `data analyst course` 50 — while the website is not. Same business, two different pictures.
>
> ### ⚠⚠ And then GA4 arrived — 20% of all sessions land on a 404
>
> The corrected GA4 export (Cinute Digital property, 28 Oct – 24 Nov 2026, 1,938 sessions) found something no crawl could have:
>
> | Dead route | Pages | Sessions | Share |
> |---|---|---|---|
> | **`/blog/post/{slug}`** | **136** | **319** | **16.5%** |
> | `/event/` and `/event-venue/` | 10 | 63 | 3.3% |
> | Legacy course URLs | 4 | 6 | 0.3% |
> | **Total** | **150** | **388** | **20.0%** |
>
> **All 136 `/blog/post/` URLs return 404 — and all 136 have a live equivalent at `/blog/{slug}`.** One rewrite rule fixes every one of them, against content that already exists. The event routes are worse in kind: `/event/` and `/event-venue/` 404 while `/events/` works, and **the broken forms take more traffic than the working one** (63 sessions vs 23) — and those are the college MoU and FDP pages, CDPL's best proof asset.
>
> This was invisible to every previous cycle because nothing on the site links to these URLs and none is in the sitemap. **Ticket C4-41, P0, no dependencies.**
>
> **Three more numbers from the same export:**
>
> - **The entire course catalogue — 31 pages, every product CDPL sells — took 85 sessions in 28 days.** Three a day.
> - **235 city pages: 256 sessions, zero key events, and 94% of them had exactly one session.**
> - **22 key events site-wide in 28 days.** The measurement rebuild (C4-21) is still a prerequisite for any conversion target.
>
> *(The first GA4 file supplied was the Testriq property; it was identified and discarded unused — [22 §7](22-measurement-baseline.md).)*

## 1. The headline

CDPL's technical foundation is genuinely good and has improved in the last fortnight. What is holding back enquiries is not crawling, speed or syllabus depth. It is three things: **a trust layer that contradicts itself**, **local pages that cannot capture a lead**, and **three whole content formats that every competitor publishes and CDPL does not**.

None of the five highest-value moves below requires new technology. Four of them are content and copy work.

> **Two late additions, 24 Nov.** The user supplied `CDPL Course Details.xlsx` (real prices, trainers) and `CDPL Report.xlsx` (real keyword volumes, a 52-query AI-visibility test, a 17-provider price benchmark, a 20-point competitor gap matrix, Lighthouse data). See **[19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md)** and **[20-report-xlsx-findings.md](20-report-xlsx-findings.md)**. The second workbook **corrects one finding in this summary** (course fees — §2 below) and supplies the AI-visibility baseline this cycle could not measure: **1.3 / 10 overall, 0.7 on discovery queries, 0.0 on informational, 7.6 on brand.**

> ## ✅ Third addition, 24 Nov — real search volumes for 150 keywords
>
> Volume and keyword difficulty arrived for 150 of the 151 keywords this cycle requested. [08-keyword-research-mapping.md](08-keyword-research-mapping.md) and [10-content-calendar-90-day.md](10-content-calendar-90-day.md) were **re-prioritised on them**, and four of this summary's judgements changed:
>
> | What I had concluded | What the data says |
> |---|---|
> | Fee pages are the rank-1 opportunity | **Interview-question pages are** — 29,250 combined searches at median KD 26%, and CDPL publishes one of them. `manual testing interview questions` alone is **6,600 at KD 16%** |
> | Software testing is the flagship cluster | It is CDPL's **smallest winnable market**: 5,540 combined across 9 keywords, head term at KD 63%. The informational layer above it is five times larger and a third as hard |
> | Analytics/BI: "play tutorials, not course terms" | **116,670 combined.** `data analyst course` is **74,000 at KD 44%** — softer than Power BI (61%) or ML (70%) — and `sql course` is **6,600 at KD 23%**. This is the largest pool CDPL has a product for, and it was being run as a secondary family |
> | Build five family fee pages | **One.** `power bi course fees` is 1,600 at KD 11%; software testing, data analytics and full-stack fee terms are **20 each**. The rest become fee sections on the course pages |
>
> **The single best uncontested find:** `faculty development programme` — **1,600 searches a month at KD 15%**, and not one of the five competitors has a page for it. CDPL already runs FDPs and has the page live. It is blocked only by the missing enquiry form on all 13 service pages, which promotes that small developer task to **P0**.
>
> **How `n/a` is read.** 35 keywords returned no figure, including all four brand terms — yet Cycle 3's GSC data VERIFIED **1,249 brand clicks in 16 months**. The tool is blind below roughly 10 searches a month. So `n/a` sets *how much effort a page gets*, never *whether it should exist* — which is why the Mira Road campus page stays P1 on a keyword the tool cannot see.

> ## ✅ Fourth addition, 24 Nov — GST settled, and the pricing workstream is unblocked
>
> **The Excel prices are inclusive of GST** (confirmed by the user). Every published price therefore renders as an all-in figure labelled **`inclusive of GST`**, with the asterisk disclaimer kept separate — spec in [19 §0.1 and §2.2a](19-pricing-and-batches-spec.md). This closes the last decision that was blocking a whole workstream: **no month of the 90-day roadmap is now gated on a management decision.** What remains are narrower confirmations that each hold back one row, not a month.
>
> It is also a genuinely strong position. Most institutes quote a bare number and add tax at the counter; "₹24,000, inclusive of GST, one-time payment" is a plainer answer than any of the five competitors gives, and it is the most quotable form for AI answers.
>
> **✅ And one price covers both modes** (confirmed 24 Nov). ₹24,000 is the fee whether the course is taken online or at the Mira Road campus. That settles the schema shape — one `displayPrice`, `offers` once on the `Course` — and it is a differentiator worth saying out loud: Great Learning and Rahul Shetty Academy are **online-only** and cannot make the claim, while TryCatch, Besant and Naresh IT run both modes and publish **no fee at all**. CDPL would be the only institute in the set answering *"does online cost less?"* — now an AEO answer block ([12 §3.1](12-aeo-strategy.md)) and a removed conversion friction ([15 §2.6](15-cro.md)).
>
> ⚠ **One thing for Sales, not for SEO, before the release.** The published price rises: Manual Software Testing is live today at "₹15,000 + GST" online — roughly **₹17,700** all-in at 18% — against **₹24,000** inclusive. That is **+36%**, and anyone who enquired recently holds the lower figure. Confirm the 18% rate too; it is my assumption, not stated in the workbook. ([19 §8](19-pricing-and-batches-spec.md) q15.)

> ## ⚠ Fifth addition, 25 Nov — a second workbook, and a new P1 finding
>
> `CDPL course Details & Fees.xlsx` (13 sheets) superseded the 9-sheet file. It **answered four open questions** and **produced one finding nobody had seen**.
>
> ### 14 of CDPL's original course URLs are dead 404s — VERIFIED, P1
>
> The workbook's legacy sheet lists the original web page link for each of 18 courses. All 18 tested live on 25 Nov: **4 redirect correctly, 14 return 404.** The dead ones include **`/manual-software-testing/`** (the flagship course), **`/advanced-software-testing/`** and **`/advanced-manual-and-automation-testing-master-program/`**.
>
> These were not drafts — **each carried a live Razorpay payment link**, so each was promoted, shared and transacting. Every backlink, brochure, forward and bookmark pointing at them now hits a dead end. It stayed invisible to Cycles 1–3 because nothing on the current site links to these URLs and none is in the sitemap; **the only reason it is known is that a business workbook named them.**
>
> **Fix: 14 one-line 301s.** No content work, no risk to the four that already work. Ticket **C4-39**, map in [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv), detail in [05 §A.5](05-technical-seo-audit.md).
>
> ### What else the workbook settled
>
> | Question | Answer |
> |---|---|
> | The "six conflicting prices" | **Not a conflict.** The tabs are named `V7.0` and `V6.0`; 19 of 25 rows are identical and the six differences are all **price reductions**. V7 is authoritative — [19 §1.1](19-pricing-and-batches-spec.md). *(This corrects my reading of 24 Nov, which called the Hero Program's gap a shifted column.)* |
> | Is SDET a course? | **No — a job profile.** It appears in all 13 sheets only as a career outcome. Rebuild the page as a role page, no price needed |
> | Is Playwright its own module? | **No —** inside the 55-hour automation certificate. So a Playwright *section*, not a course page |
> | The Flagship rebrand | **Not carried into V7** — the five names exist only in V6 |
>
> ### And two things worth acting on
>
> **72 job profiles across 19 courses**, with the skills and tools behind each — written, specific, and used nowhere on the site. It fills exactly the gap after the fee and before the enquiry where course pages currently go generic ([19 §1.7](19-pricing-and-batches-spec.md)).
>
> **The internship has a name: Testriq.** The legacy sheet says *"Assured Internship at TESTRIQ"* on four programmes, where V7 says only "assured paid internship". A named host is far more credible — but it appears only in the older sheet, so confirm it is still live, and if Testriq and CDPL are related companies, say so plainly rather than let it read as an external placement.
>
> ⚠ **For Accounts, not for SEO:** those 18 payment links are tied to **superseded prices** (Manual Testing ₹25,000 against today's ₹24,000; the Master Program ₹1,00,000/₹70,000 against ₹85,000). The audit has not opened them. Someone should check which are still active.

## 2. What changed since Cycle 3 (9 November)

Cycle 3's conclusions were re-tested, not reused. Three have changed:

| Cycle 3 finding (9 Nov) | Status on 24 Nov | Evidence |
|---|---|---|
| "Course pages have no on-page form; CTAs hand off to `/contact-us`" | **FIXED.** All 26 course detail pages and all 5 hubs now carry a lead form, a WhatsApp reference and a `tel:` link | VERIFIED — live crawl |
| "No fees anywhere on course pages" | ~~MOSTLY FIXED~~ → **NOT FIXED. This finding stands.** See the correction in [20-report-xlsx-findings.md §1](20-report-xlsx-findings.md): only **1 of 26** course pages shows a fee, buried in an FAQ. The rupee figures on the other pages are **salary ranges** ("₹4–8 LPA"), not fees | VERIFIED — live crawl, corrected 24 Nov |
| "25 live city pages" | Now **30** (5 families × Mumbai, Mira Road, Pune, Chennai, Hyderabad, Kolkata) | VERIFIED — live sitemap |

Two have **not** moved, and one has got worse:

- Cycle 3's recommended 10-city set (adding Delhi, Ahmedabad, Bengaluru, Thane) is **not implemented** — the three highest-demand non-Mumbai cities Cycle 3 identified from GSC still have no page.
- The self-serving `AggregateRating` markup Cycle 3 flagged as manual-action exposure is **still live and has spread**: it now appears on 47 pages including the cookie policy and the refund policy.
- Non-defensible student counts have **multiplied rather than reduced** — five mutually contradictory magnitudes are live simultaneously (§3.1).

## 3. Top 10 findings

### 3.1 The site states five different student counts — VERIFIED, P0

66 pages carry a student / learner / partner / alumni count, and they do not agree:

| Page | Claim |
|---|---|
| Home | "600+ Students", "500+ Learners", "50+ Hiring Partners" |
| `/courses` | "25,000+ Students" |
| `/reviews` | "600+ Alumni" |
| 12 city pages (AI family) | "10000+ Students" **and** "5000+ Students" on the same page |
| 18 city pages (BI / DS / DM / testing) | "5000+ Students" |
| `/software-testing-course-in-mira-road` | "500+ Students" **and** "5000+ Students" on the same page |

A prospect comparing two CDPL pages sees a 40× discrepancy. An AI assistant asked "how many students has Cinute Digital trained?" has no stable answer to cite, and an inconsistent entity is the single most common reason a brand is omitted from a generated answer. Cycle 1 and 2 ran a site-wide cleanup of exactly these claims in June 2026 (BLG-205, 191 files); the claims have returned. **This is the cheapest high-value fix on the list and it needs one decision, not a sprint: pick the one number that can be substantiated, or remove all of them.**

Related: `/reviews` advertises "rated 4.8/5 across 432 reviews" in its meta description. The figure Cycles 1–2 established as the only defensible social-proof signal was **4.9/5 across 425 reviews**, and Justdial currently shows **4.8 (479)**. Three versions of one number.

### 3.2 47 pages carry review markup, including the cookie policy — VERIFIED, P0

`AggregateRating` is emitted on 47 URLs. Beyond the money pages, it appears on `/cookies-policy`, `/cancellation-refund-policy`, `/istqb-registration`, `/cdpl-affiliate-program`, `/blog`, `/events`, `/jobs/careers`, `/jobs/job-openings`, `/about-us`, `/contact-us` and all 14 blog category pages.

Two separate problems: (a) a rating attached to an *organisation* by that organisation is self-serving review markup, which Google's structured-data policy disallows and which carries manual-action risk — Cycle 3 observed Google honouring it, which increases rather than reduces the exposure; (b) a rating on a cookie policy is not a defect of degree, it is markup describing a thing that was never reviewed. Competitors do this too (§3.8) and it does lift their CTR, but copying a policy violation is not a strategy CDPL should adopt — and three of the five competitors are visibly more exposed than CDPL is.

### 3.3 Placement-guarantee wording is still live on 8 pages — VERIFIED, P0

`/courses/software-testing-course/manual-testing-course`, `.../advance-manual-automation-testing`, `.../dbms-course`, `.../etl-testing`, `/data-science-course-in-mumbai`, plus three blog posts. In the Indian education market this phrasing is both a consumer-protection exposure and, in Google's eyes, an unverifiable claim on a commercial page. It also undercuts the honest placement-support story CDPL can actually tell.

### 3.4 The 30 city pages cannot capture a lead — VERIFIED, P1

Every city page shows a price and a phone number. **None of the 30 contains a form**, and only 6 of 30 reference WhatsApp. These are the pages that answer local commercial intent ("software testing course in Mira Road"), and Cycle 3's GSC data showed `software-testing-course-in-mira-road` ranking at position 3.6 *while noindexed*. The local-intent traffic arrives on a page with no capture mechanism except a phone call. Course pages were fixed this month; city pages were not.

### 3.5 Full Stack Development has no page, and the nearest competitor is 7 km away — VERIFIED, P1

There is no Full Stack course page, route, data file or component anywhere: not in `src/app`, not in `src/data/courses`, not on any of 167 branches, not in the live 217-URL sitemap. The only on-site traces are two blog posts and two blog categories.

Meanwhile **TryCatch Classes sells "MERN Full Stack AI Developer Training" as an offline course in Borivali, Mumbai** — the adjacent locality to CDPL's Mira Road catchment — with full `Course` + `Offer` + `Schedule` + `FAQPage` + `Syllabus` schema, 4,235 words, a student-portfolio section and a "companies where our students are placed" block. They also publish `/how-to-choose-a-full-stack-course-in-mumbai` and `/how-to-become-a-full-stack-developer-in-mumbai-in-2026` — the exact decision-stage queries a Mira Road prospect types.

CDPL additionally has **272 retired `/web-development-course-in-{city}` URLs** that 404 today and that Cycle 3 found still hold impressions. A Full Stack launch is the only honest 301 target for the ten city variants worth recovering.

### 3.6 Three content formats competitors own and CDPL does not — VERIFIED, P1

| Format | Besant | NareshIT | TryCatch | Rahul Shetty | Great Learning | **CDPL** |
|---|---|---|---|---|---|---|
| Interview-question pages | 90 | 59 | 19 | 14 | 3 | **2** |
| Salary / pay pages | 18 | 34 | 3 | 0 | 1 | **0** |
| Fees / cost pages | 3 | 7 | 1 | 4 | 0 | **0** |
| "X vs Y" comparisons | 20 | 119 | 21 | 0 | 7 | **10** |
| Roadmap / career-path pages | 0 | 69 | 22 | 0 | 68 | **6** |

Interview questions, salary and fees are the three formats where the searcher is (a) high-intent, (b) under-served by thin competitor content, and (c) reachable without domain authority. Cycle 3 found the fees SERP is owned by blog posts quoting ranges, not by institutes — an open door. CDPL publishes **zero** fees pages while its own course titles promise "Fees & Placement".

### 3.7 Rahul Shetty Academy proves the specialist position is winnable — VERIFIED, P1

RSA ranks as the testing authority in India on **50 URLs total**. No blog. No city pages. Its architecture is an `/interview-questions/` hub with 13 topic children, plus course pages named for exact long-tail queries (`/playwright-javascript-typescript-automation`, `/istqb-ai-testing-ct-ai-certification`, `/rag-llm-ai-test-automation`).

Two exploitable weaknesses: its pages are **fully client-rendered** — raw HTML returns 10–11 words, no `<h1>` and no body copy, so any crawler or AI retriever that does not execute JavaScript sees a title and nothing else — and it has **no local presence and no campus**. CDPL has 2,900-word server-rendered testing pages, a real campus, ISTQB registration and AAA/ACTD accreditation. On "ISTQB", "SDET", "Playwright", "API testing" and "AI in software testing", CDPL is competing against one rival whose content is invisible to half the retrieval stack.

### 3.8 The competitive field is not one field — VERIFIED

| Competitor | URLs | Model | Threat to CDPL |
|---|---|---|---|
| Great Learning | 2,636 + blog index | National/global platform, free-course funnel, university tie-ups, zero city pages | **Informational SERPs only.** Unbeatable on breadth; irrelevant locally |
| NareshIT | 2,401 (2,189 blogs) | Hyderabad-HQ national brand, 309 full-stack URLs | **Informational + national course queries** |
| Besant | 2,006 (1,770 flat L1) | Bangalore(318)/Chennai(227) locality pages; Mumbai only 24 | **Low locally.** Meets CDPL on national informational queries |
| TryCatch | 293 (all flat L1) | **Mumbai-only**, Borivali campus, AI-framed full-stack | **Highest.** Direct catchment overlap |
| Rahul Shetty | 50 | Testing specialist, global brand, client-rendered | **High on testing topics, nil locally** |
| **CDPL** | **217** | Single Mira Road campus, 5 families, 26 course pages | — |

The strategic conclusion: **CDPL should not fight Great Learning, NareshIT or Besant on breadth.** It should take the specialist-plus-local position — testing authority nationally, full-stack and all families locally in the Mira Road–Borivali–Thane corridor — which is the only quadrant where no competitor is simultaneously strong.

### 3.9 On-page hygiene defects that cost clicks — VERIFIED, P1/P2

- **Navigation and footer links render as `<h2>` elements on every page** (~14 per page). Heading hierarchy is diluted site-wide, which weakens both the on-page keyword signal and the heading-based chunking that AI retrievers rely on.
- `/courses` `<h1>` is malformed: **"Master In-Demand Tech SkillsLaunch Your Career"** (two lines concatenated, no space).
- `/reviews` `<title>` is **"Student Reviews & Testimonials | CDPL | CDPL"** — brand token duplicated.
- Blog category meta descriptions describe the wrong business. The AI/ML category's 508-character description opens *"We build smart, scalable web applications that automate processes…"* — agency service copy on an education category page.
- 16 titles exceed 60 characters (longest 89); 43 meta descriptions exceed 160 characters (13 exceed 170).
- Duplicate author entity: `/blog/author/vaibhav-kakade` and `/blog/author/vaibhav-kakade-2026` share an identical title and `<h1>`.
- 3 blog posts have multiple `<h1>` elements (one has 10).
- `/courses/software-testing-course/automation-testing-course` still asks "Why Master Automation in **2025**?".
- 97 pages emit `HowTo` schema. Google retired HowTo rich results; it is dead weight, and it is present on the cookie policy.

### 3.10 The technical base is sound — VERIFIED

All 217 sitemap URLs return HTTP 200. Every page has a self-referencing canonical, a meta description and at least one `<h1>`. No page in the sitemap is noindexed. Zero images are missing an `alt` attribute across 4,908 images. AI crawlers (GPTBot, ClaudeBot, PerplexityBot, CCBot, Google-Extended and others) are explicitly allowed in `robots.txt`, and `/llms.txt` returns 200 — which Besant and TryCatch do not have.

The real technical weakness is **weight**: median course-page HTML is 504 KB, the home page 670 KB, `/jobs/placements` 939 KB and one blog post 1,083 KB. Field Core Web Vitals are **NEEDS DATA** (no GSC CWV export this cycle).

### 3.11 Lead measurement is still the gating problem — Cycle 3 VERIFIED, unchanged

Cycle 3 found 19 GA4 key events in 13 months against 1,813 form starts and 68 submits, with `generate_lead` not marked as a key event, and bot traffic inflating sessions roughly 3×. Nothing in this cycle's scope could change that. **Until it is fixed, no page-level conversion claim in this strategy can be measured** — which is why it is ticket 1 in the roadmap rather than a reporting footnote.

## 4. The five moves that matter

Ordered by (business impact ÷ effort), not by severity.

### Move 1 — Settle the trust layer. One decision, one release. P0
Pick the single substantiable student number (or publish none), standardise the review figure to one value, strip `AggregateRating` from all 47 pages except where a genuine third-party-sourced rating belongs, and remove placement-guarantee wording from the 8 pages. Zero ranking upside by itself. It removes manual-action exposure, makes the brand quotable by AI assistants, and stops a prospect finding a 40× contradiction mid-comparison. **Owner: Management decision, then Developer + Content.**

### Move 2 — Give the 30 city pages a form. P1
The same component the course pages received this month. Local commercial intent is CDPL's most defensible traffic and it currently lands on pages that can only be converted by telephone. **Owner: Developer.**

### Move 3 — Launch Full Stack as a hub, before TryCatch consolidates. P1
Pillar `/courses/full-stack-developer-course` plus Java, Python and MERN sub-pages, positioned as *testing-first full stack* (every project ships with unit, API and E2E tests — no competitor page says this), with the Mira Road / Borivali / Thane angle and honest fees and batch dates. On launch, 301 the ten worthwhile `web-development-course-in-{city}` URLs to it. Cycle 3's blueprint is reusable; §9 updates it with TryCatch's actual page anatomy as the comparator. **Blocked on product facts from Management** — the page specification is complete and every unverifiable course fact is marked NEEDS INPUT.

### Move 4 — Publish the three missing formats, starting with fees. P1
Interview questions (2 → 20 over 90 days), course-fee transparency pages (0 → 5, one per family), salary and career-path pages (0 → 5). These are high-intent, cheap, and they are the raw material for both AEO answers and AI citations. The 90-day calendar in §10 sequences them. **Owner: Content Writer + SEO Analyst.**

### Move 5 — Claim the testing-specialist position. P1
ISTQB, SDET, Playwright, API testing and AI-in-testing. Rebuild `/courses/software-testing-course/sdet-course` — currently a 1,497-word *"SDET Full Form"* definition page with no price sitting in a commercial course slot — as a real course page, and add the AI-in-testing cluster where RSA is the only competitor publishing and its content is invisible to non-JavaScript crawlers. **Owner: SEO Analyst + Content Writer + Developer.**

## 5. What this cycle could not verify

These are not caveats on the strategy; they are the specific inputs that would convert judgement into measurement. Full list and export instructions in [data/method-and-data-gaps.md](../data/method-and-data-gaps.md).

| Missing | Blocks |
|---|---|
| ~~Semrush / Ahrefs / Keyword Planner exports~~ | ✅ **SUPPLIED 24 Nov** — volume and KD for 150 keywords. §8 and §10 were re-prioritised on them. Still missing: CPC, competitor per-keyword rankings, and a volume for `advanced excel course` |
| GSC Performance, Links, CWV, Crawl stats exports | Ranking baselines, backlink profile, field Core Web Vitals, current index count |
| GA4 organic-filtered export + key-event definitions | All conversion-rate and enquiry attribution |
| GBP access or metrics | Local pack diagnosis, review-velocity baseline (§14) |
| Full Stack product facts | Curriculum, duration, fees, eligibility, trainers, placement terms in §9 |
| Signed-in checks on ChatGPT / Gemini / Perplexity | AI-citation baseline in §13 |
| A decision on the substantiable student / review figures | Move 1, and every trust block in §6 and §15 |

## 6. Honest expectations

Local commercial queries in the Mira Road–Borivali–Thane corridor and specialist testing queries are winnable within 90 days of consistent execution. National queries for "full stack developer course" and "data science course" are not, and §3/§8 mark them accordingly. Local-pack entry in *Mumbai* from a Mira Bhayandar address is unrealistic regardless of SEO work — Google treats them as separate localities — while Mira Road, Bhayandar, Dahisar and Borivali packs are realistic. No ranking position, traffic figure or enquiry volume is guaranteed anywhere in this cycle.
