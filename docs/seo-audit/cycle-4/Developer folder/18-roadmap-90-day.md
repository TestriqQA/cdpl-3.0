# 18 — Prioritised 90-Day Execution Roadmap

**Date:** 24 November 2026 · **Window:** 1 December 2026 – 28 February 2027

**Priority definitions**
**P0** — critical: affects crawling, indexing, policy compliance or major conversion. **P1** — high-impact opportunity. **P2** — medium. **P3** — long-term.

**Owners:** SEO = SEO Analyst · CW = Content Writer · DEV = Developer · DES = Designer · MGT = Management.

**Status column** is left as `☐` for the team to maintain.

---

## Month 1 — December 2026: fix the foundation, unlock the assets

**Objective:** close every P0 defect, unlock the three switched-off assets (campus page, event pages, measurement), and capture fee intent. **Almost no new content writing.**

| Task | URL / scope | Priority | Owner | Expected outcome | Dependencies | Status |
|---|---|---|---|---|---|---|
| **Answer the 7 blocking decisions** (§16) | — | **P0** | MGT | Unblocks 6 tickets and the Full Stack workstream | — | ☐ |
| C4-21 GA4 key events, event taxonomy, bot filter, UTMs | Site-wide | **P0** | DEV + SEO | Enquiries become measurable for the first time | — | ☐ |
| **C4-41 Fix the two dead routes taking 20% of traffic** (`/blog/post/*` → `/blog/*`, plus `/event/` and `/event-venue/`) | 150 URLs | **P0** | DEV | **One fifth of all sessions stop landing on a 404.** One rewrite rule covers 136 of them, against content that already exists | — | ☐ |
| C4-39 301 the 14 dead legacy course URLs | 14 URLs | **P1** | DEV | Flagship Manual Testing, Advanced Software Testing and the Master Program stop 404ing | — | ☐ |
| ~~C4-40 Canonicalise the duplicate `?jobId=` URL~~ | — | ✅ | — | **Already done** — both URLs 308-redirect to `/jobs/live-jobs` (verified 1 Dec) | — | ☑ |
| **C4-42 Link the orphan SDET page** + request indexing | 3 pages | **P1** | DEV | Google has never crawled `/sdet-course` (URL Inspection, 1 Dec) | — | ☐ |
| **C4-43 Trim the leading-space blog slug** + slug validation | 1 post | **P1** | DEV | The Selenium post gets a real URL | — | ☐ |
| C4-01 Dynamic routes return 404 | 5 routes | **P0** | DEV | Unbounded soft-404 set closed; crawl budget recovered | — | ☐ |
| C4-02 Remove `AggregateRating` | 47 pages | **P0** | DEV | Manual-action exposure removed | — | ☐ |
| C4-03 One source of truth for trust figures | 66 pages | **P0** | DEV | 5 contradictory counts → 1 or none | MGT decision | ☐ |
| C4-04 Remove placement-guarantee + superlative claims | 8 + 2 pages | **P0** | CW + DEV | Consumer-protection and policy exposure removed | — | ☐ |
| C4-05 Navigation out of the heading outline | 217 pages | **P1** | DEV | AEO extraction unlocked site-wide | — | ☐ |
| Finish `/mira-road-campus` content | 1 page | **P1** | CW | Campus page publishable | — | ☐ |
| C4-06 De-noindex + sitemap the campus page | 1 page | **P1** | DEV | Local anchor page live | Content above | ☐ |
| C4-07 Event pages into sitemap + indexable archive | 11+ pages | **P1** | DEV | Authority asset becomes crawlable | — | ☐ |
| **C4-08 Lead form on 13 service pages** ↻ **promoted to P0** | 13 pages | **P0** | DEV | Unblocks `faculty development programme` — **1,600 searches/month at KD 15%, zero competitor pages.** Without the form that demand has nowhere to land | — | ☐ |
| C4-08 Lead form on 30 city pages | 30 pages | **P1** | DEV | Local intent becomes capturable | — | ☐ |
| C4-12 Fix `/contact-us` schema NAP | 1 page | **P1** | DEV | One canonical phone and email | — | ☐ |
| C4-13 Individual page defects (`/courses` H1, `/reviews` title, 2025 heading, 14 category metas, multi-H1, title/meta trims) | ~35 pages | **P1** | DEV + CW | On-page hygiene clean | CW copy | ☐ |
| C4-14 Consolidate duplicate author + category URLs | 4 URLs | **P1** | SEO | One entity per person and topic | — | ☐ |
| ~~Publish 4 course-fee pages~~ ↻ **deferred to Month 2, and reduced to 1** | 1 new | **P1** | CW + DEV | Measured volume: `power bi course fees` **1,600 / KD 11%**; the other three fee terms are **20–390**. The rest become fee sections (see below) | ⏳ §1.1 price conflicts only | ☐ |
| **↻ Publish 5 interview-question pages** (manual testing **restructure**, Power BI, Selenium, API testing, Playwright) + the cluster hub | 5 new + 1 restructure | **P1** | CW | ↻ **Now the cycle's rank-1 move.** 29,250 combined searches at median KD 26%, and **no blocker** — no price, no product decision, no trust-layer dependency | — | ☐ |
| **↻ Optimise `/services/faculty-development` + B2B form copy** | 1 page | **P1** | CW | 1,600 searches at KD 15% with no competitor page anywhere in the set | C4-08 (service forms) | ☐ |
| 10 blog title/snippet rewrites (≥1,000 impressions, <1% CTR) | 10 pages | **P1** | CW + SEO | Blog CTR starts moving off 0.37% | GSC export | ☐ |
| Remove "2025" from 17 stale titles/headings | 17 pages | **P1** | CW | Freshness signal corrected | — | ☐ |
| Request GSC + GA4 + GBP exports and access | — | **P1** | MGT | Baselines become possible | — | ☐ |
| Email 8–10 partner colleges requesting event-page links | — | **P1** | SEO + MGT | 10 asks out; CDPL's best link lever activated | C4-07 | ☐ |
| Shiksha + CollegeDunia listings (institute + 26 courses) | — | **P1** | SEO | 2 profiles, NAP-consistent | NAP decision | ☐ |
| ~~Publish 2 interview-question pages (Selenium, API testing)~~ | — | — | — | **Merged into the 5-page interview row above** | — | ☐ |
| ~~Publish 1 salary page (software tester)~~ ↻ **moved to Month 2** | — | **P2** | CW | Needs externally sourced bands — `CDPL Course Details.xlsx` has **no salary data**, and the existing unsourced "₹4–8 LPA" claims are a live liability (C4-04) | Sourcing | ☐ |
| Confirm whether `disavow.txt` was uploaded | — | **P2** | MGT | Open question since Cycle 3 closed | — | ☐ |
| C4-19 OG image re-export (1200×630, WebP) | 73 files | **P2** | DES | Social cards stop cropping | — | ☐ |

**Month 1 exit criteria:** 6 of 6 P0 tickets closed (including service-page forms and **C4-41**) · **0% of sessions landing on a 404** (from 20%) · 0 pages with contradictory claims · 0 pages with `AggregateRating` · campus page indexed · 11+ event pages in the sitemap · 13 service pages **and** 30 city pages with forms · `generate_lead` a key event · 0 navigation `<h2>` · **6 new pages live + the manual-testing interview post restructured + FDP optimised**.

> **↻ Month 1 was re-ordered on 24 Nov** when real volumes arrived. Fee pages moved out on volume (20–390 searches each, except Power BI at 1,600); the interview-question cluster and Faculty Development moved in, because together they are **~31,000 monthly searches at low difficulty with no blocking decision attached.** The P0 defect work is unchanged. Detail in [10-content-calendar-90-day.md](10-content-calendar-90-day.md).
>
> The fee pages were *also* waiting on the GST decision at the time. **That was answered later the same day — prices are inclusive of GST** — so the Month-2 pricing rollout is no longer blocked; the move out of Month 1 stands on the volume argument alone.

---

## Month 2 — January 2027: conversion mechanics and the interview/salary clusters

**Objective:** make the money pages convert and own interview and salary intent.

| Task | URL / scope | Priority | Owner | Expected outcome | Dependencies | Status |
|---|---|---|---|---|---|---|
| **Set numerical targets from the first clean month of data** | — | **P0** | SEO + MGT | Real baseline replaces guesswork (§17.1) | Month 1 measurement | ☐ |
| C4-09 Real batch dates: visible + `courseSchedule` | 56 pages | **P1** | DEV | The most-asked unanswered question answered; GEO fact published | MGT batch data | ☐ |
| C4-10 Named trainers with `Person` schema | 26 pages | **P1** | DEV + MGT | E-E-A-T and conversion gap closed | MGT trainer data | ☐ |
| C4-11 Retarget Python / Java / MySQL course pages | 3 pages | **P1** | DEV + CW | Cannibalisation resolved | — | ☐ |
| Rebuild `/courses/.../sdet-course` as a real course page | 1 page | **P1** | CW + DEV | 1,497-word definition page → commercial page | — | ☐ |
| ↻ **Pricing rollout: Excel prices + asterisk + visible disclaimer + `inclusive of GST` label + context block on 25 course pages**, and remove the superseded live fees | 25 pages + C4-36 | **P1** | DEV + CW | Fee transparency complete and consistent — one price per course, one tax treatment, not two | ✅ GST answered; ⏳ 6 of 25 courses held on the §1.1 conflicts | ☐ |
| ↻ **Publish `/courses/bi-courses/fees`** | 1 new | **P1** | CW + DEV | `power bi course fees` 1,600 / **KD 11%** — the only fee keyword that earns a page | Pricing rollout | ☐ |
| ↻ **Rebuild `/courses/bi-courses/data-analytics` as the cluster hub** | 1 page | **P1** | CW + DEV | `data analyst course` **74,000 / KD 44%** — the largest keyword in the set and CDPL has the product | — | ☐ |
| ↻ **SQL course page** ⚠ product decision | 1 new | **P1** | MGT → CW | `sql course` **6,600 / KD 23%** — cheapest large win available. If SQL is not sellable standalone, build it as a module page under the analytics hub | MGT product call | ☐ |
| ↻ **Retitle `…/api-testing` around Postman** | 1 page | **P2** | CW | `api testing course` measures **0**; `postman course` 90. Same URL, honest retitle | — | ☐ |
| ↻ **ISTQB cost answer on `/istqb-registration`** | 1 page | **P1** | CW | `istqb certification cost in india` **590 / KD 34%**. ⚠ Must state the exam fee is paid separately to ISTQB | MGT | ☐ |
| ↻ Publish 6 interview-question pages (Java+Selenium, ETL, SDET, SQL, ISTQB, data analyst) | 6 new | **P1** | CW | Cluster completed; 2 → 12 pages. Python and manual-scenario posts folded in, not built | — | ☐ |
| Publish 2 salary pages (automation/SDET, data analyst Mumbai) | 2 new | **P1** | CW | Sourced career content | Sourcing | ☐ |
| Publish 1 data-analyst interview page | 1 new | **P1** | CW | BI cluster started | — | ☐ |
| Answer blocks on course, city and hub pages | 61 pages | **P1** | CW | AEO extraction surface built | C4-05 | ☐ |
| Answer-first openings on the 30 CTR-loss posts | 30 pages | **P1** | CW | Blog CTR improvement | GSC export | ☐ |
| UrbanPro + Sulekha listings | — | **P1** | SEO | 2 more NAP-consistent citations | — | ☐ |
| Review-request workflow (demo, completion, placement) | — | **P1** | DEV + MGT | Review velocity toward 20–30/month | — | ☐ |
| C4-20 `VideoObject` + transcripts; retitle YouTube uploads | video pages | **P1** | DEV + CW | 0 of 79 indexed videos starts moving | — | ☐ |
| Follow up college link asks; document 2–3 new partner events | — | **P1** | SEO | 4–6 college links live | Month 1 asks | ☐ |
| Run the §13 AI prompt set; record the baseline | 22 prompts | **P1** | SEO | First real GEO baseline | Signed-in access | ☐ |
| Baseline the 7×7 local grid for 6 terms | — | **P2** | SEO | Local rank baseline | Tool or manual | ☐ |
| GBP: weekly posts, 10 seeded Q&As, 26 service listings, 20+ photos | — | **P2** | SEO | GBP fully built out | GBP access | ☐ |
| C4-15 Remove `HowTo` schema | 97 pages | **P2** | DEV | Dead payload removed | — | ☐ |
| C4-17 Merge 8 duplicate blog posts | 8 → 301 | **P2** | SEO + DEV | Cannibalisation resolved | — | ☐ |
| 2 guest-post pitches from genuine differentiators | — | **P2** | CW | 2 pitches, 1 placement | — | ☐ |
| Syllabus-PDF lead magnet behind the form | 26 pages | **P2** | DEV + CW | Lead capture deepened | — | ☐ |

**Month 2 exit criteria:** batch dates live on 56 pages · named trainers on 26 · 12 interview pages live · 3 salary pages live · answer blocks on 61 pages · SDET page rebuilt · AI baseline recorded · numerical targets agreed.

---

## Month 3 — February 2027: claim AI-in-testing, open the B2B channel, expand local

**Objective:** take the specialist position where the only competitor is invisible without JavaScript, open the uncontested institutional channel, and extend local coverage now that the template converts.

| Task | URL / scope | Priority | Owner | Expected outcome | Dependencies | Status |
|---|---|---|---|---|---|---|
| Publish the AI-in-testing cluster (hub + 4 spokes) | 5 new | **P1** | CW + SEO | Specialist position claimed where RSA is client-rendered | Curriculum check | ☐ |
| Publish Playwright pages (comparison + tutorial; course page if taught) | 2–3 new | **P1** | CW | Under-served commercial topic covered | Product check | ☐ |
| ↻ Optimise the remaining 12 B2B service pages (STTP, industrial visits, campus-to-corporate, corporate training) | 12 pages | **P1** | CW + SEO | Uncontested high-value channel completed. `campus to corporate training` is **KD 7%** — the lowest measured anywhere. FDP itself shipped in Month 1 | C4-08 | ☐ |
| ↻ Publish 4 comparison pages (**Playwright vs Selenium 1,900 / 30%**, **Power BI vs Tableau optimise 1,300 / 32%**, data analyst vs data scientist 480 / 38%, Cypress vs Selenium 170 / 29%) | 3 new + 1 optimise | **P1** | CW | Decision-stage intent covered. *Classroom-vs-online and ISTQB-vs-others measure `n/a` — now FAQ answers, not pages* | — | ☐ |
| ↻ Publish 3 roadmap/career pages (**full stack developer roadmap 1,600 / 31%**, manual→automation 590 / 32%, is-software-testing-a-good-career 210 / 27%) | 3 new | **P1** | CW | Career intent covered. The Full Stack roadmap **ships without the product** and measures demand for it | — | ☐ |
| ↻ **C4-23 Add Thane pages (testing + data science)** — Borivali deferred | 2 new | **P1** | DEV + CW | `software testing course in thane` **320 / KD 18%** and `data science course in thane` **480 / KD 9%** — the only locality with measurable volume. Borivali measures 20; every other catchment term is `n/a` | C4-06, C4-08 | ☐ |
| Add "areas we serve" to the campus page with travel times | 1 page | **P2** | CW | Sub-locality searches served without new URLs | C4-06 | ☐ |
| C4-16 Reduce HTML payload (median 504 KB → <350 KB) | 217 pages | **P2** | DEV | Mobile headroom recovered | C4-05, C4-15 | ☐ |
| C4-18 Indexable paginated blog archive | — | **P2** | DEV | Every post within two clicks | — | ☐ |
| C4-24 Consolidate BI/DM city pages outside demand cities | ~7 pages | **P2** | DEV | Crawl budget focused | MGT sign-off | ☐ |
| Founder/trainer answers on 6–8 Quora/Reddit threads | — | **P2** | MGT + trainers | Community and GEO presence established | — | ☐ |
| Pitch `/mock-test` + ISTQB practice page to 10 placement cells | — | **P2** | SEO | 3–5 resource links | Month 1–2 content | ☐ |
| 2 more guest posts; 1 podcast or interview | — | **P2** | CW + MGT | Authority building | — | ☐ |
| Local press on a campus milestone or placement drive | — | **P3** | MGT | 1–2 brand mentions | — | ☐ |
| Quarterly NAP sweep across 25 listings | — | **P2** | SEO | Citation consistency verified | — | ☐ |
| Re-run the §13 prompt set; compare to the Month 2 baseline | 22 prompts | **P1** | SEO | First GEO trend reading | Month 2 baseline | ☐ |
| Quarterly competitor re-check (sitemaps + sample pages) | 5 domains | **P2** | SEO | Competitive movement tracked, esp. TryCatch | — | ☐ |
| 90-day review and Cycle 5 scoping | — | **P1** | All | What worked, what to do next | — | ☐ |

**Month 3 exit criteria:** AI-in-testing cluster live · B2B pages converting · **29 new pages published in total** · Thane live on a converting template · payload reduced · GEO trend reading available.

---

## Full Stack: a parallel workstream, not a month

**Not scheduled above, deliberately.** It is blocked on Management confirming the product (§9). The moment it is confirmed it becomes the **highest-priority P1** and displaces Month 3's P2 items, because TryCatch is actively building the same position in the adjacent locality.

| Step | Owner | Sequence |
|---|---|---|
| Confirm curriculum, stacks, duration, hours, mode, fees, EMI, eligibility, trainers, placement terms, batch dates | **MGT** | **Blocker** |
| Build the pillar on a lighter template (≤250 KB) | DEV | +2 weeks |
| Build Java, Python and MERN sub-pages | DEV + CW | +3 weeks |
| `Course` + `CourseInstance` + `FAQPage` + `Person` + `Syllabus` schema with real values | DEV | with build |
| Nav, footer, `/courses`, sitemap, `llms.txt`, `llms-full.txt` | DEV | +1 day |
| 301 the 10 `web-development-course-in-{city}` variants to the pillar | DEV | launch day |
| Internal links from Java/Python/API course pages and both blog posts | SEO | launch day |
| Spokes 1–4 (fees, stack comparison, salary, interview questions) | CW | +30 days |
| GBP post + service listing | SEO | launch week |
| Spokes 5–8 + Thane/Borivali Full Stack city pages | CW + DEV | +60 days |

---

## Effort summary

| Owner | Month 1 | Month 2 | Month 3 |
|---|---|---|---|
| **MGT** | 7 decisions, 3 access grants | Batch + trainer data, targets | Sign-offs, outreach, press |
| **DEV** | 9 tickets (4 P0) | 5 tickets | 4 tickets |
| **CW** | Campus page, 6 interview posts (1 a restructure), FDP page, 17 freshness fixes, 14 metas | Analytics hub rebuild, SQL page, BI fees page, SDET rebuild, 6 interview posts, 3 salary posts, 61 answer blocks, 30 openings | 10–12 new pages, 14 page optimisations |
| **SEO** | 2 directories, 10 link asks, GSC/GA4 setup | 2 directories, AI baseline, grid, GBP | Outreach, re-checks, review |
| **DES** | OG re-export | — | — |

## The dependency that governs everything

```
MGT decisions ─┬─> C4-03 trust figures ──> GEO + CRO + local credibility
               ├─> C4-09 batch dates ─────> AEO + conversion + schema honesty
               ├─> C4-10 named trainers ──> E-E-A-T + conversion
               ├─> GST treatment ─────────> 1 fee page + 25 fee sections + C4-36
               ├─> SQL sellable standalone?> the 6,600-volume SQL page
               └─> Full Stack product ────> the entire §9 workstream

GA4 rebuild ───> every conversion metric ─> target setting ──> Cycle 5 scoping

C4-05 nav fix ─> AEO extraction ──────────> answer blocks ──> AI citation eligibility

C4-06 campus ──> local strategy ──────────> GBP + Thane pages + sub-locality reach
C4-07 events ──> college link asks ───────> referring domains + GEO corroboration
C4-08 forms ───> B2B conversion ──────────> the 1,600-volume FDP keyword can convert
```

**Nine developer tickets need no decision at all** (C4-01, 02, 04, 05, 07, 08, 11, 12, 13), and they include every P0 technical defect plus the highest-leverage on-page change. **Work starts on 1 December whether or not the decisions arrive** — but the decisions determine whether Month 2 delivers, so they are the first row of the first month for a reason.

> ### ↻ What the volume data changed about this dependency graph
>
> **Month 1 is now almost decision-free.** The interview-question cluster — the cycle's largest low-difficulty opportunity at 29,250 combined searches — needs no price, no product confirmation and no substantiable statistic. Neither does the FDP page, beyond the service-page form (C4-08, now P0). So the month that used to wait on the fee decision no longer waits on anything.
>
> **✅ And Month 2's pricing rollout is unblocked too.** The GST question was answered on 24 Nov — **the Excel prices are inclusive of GST** ([19 §0.1](19-pricing-and-batches-spec.md)). C4-27, C4-29, C4-30, C4-31, C4-32 and C4-36 can all start; C4-28 loads the 19 unconflicted courses and holds the six that sheets 1 and 2 disagree on.
>
> **So no month of this roadmap is now gated on a decision.** What remains outstanding are narrower confirmations, not blockers: the six price conflicts, ETL and SDET fees, EMI terms, the 30%-tier call, whether SQL sells standalone, batch dates, trainer consent, and the Full Stack product — each of which holds back one row rather than a month. The two that need a *person* rather than a document are in [19 §8](19-pricing-and-batches-spec.md) questions 14 and 15: whether online and classroom are priced apart, and whether Sales needs a line for anyone quoted the old ₹15,000 + GST before the new ₹24,000 goes live.
