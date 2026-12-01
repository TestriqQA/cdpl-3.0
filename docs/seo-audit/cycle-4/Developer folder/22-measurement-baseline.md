# 22 — Measurement Baseline: GSC, Backlinks, GBP

**Date:** 25 November 2026
**Sources supplied by the user:** Google Search Console *Performance on Search* export (16 months, web search) · **GA4 landing-page report, Cinute Digital property, 28 Oct–24 Nov 2026** · Semrush backlink export (8,080 links) · Semrush backlink gap matrix (10,000 domains × 5 sites) · Google Business Profile platform/device breakdown and 157 search terms · GBP review count · Lighthouse/PageSpeed sheet · "Manual actions: no issues detected"
**Data files:** [gsc-queries](../data/gsc-queries-16mo-2026-11-25.csv) · [gsc-pages](../data/gsc-pages-16mo-2026-11-25.csv) · [gsc-devices](../data/gsc-devices-16mo-2026-11-25.csv) · [gsc-countries](../data/gsc-countries-16mo-2026-11-25.csv) · [gsc-search-appearance](../data/gsc-search-appearance-16mo-2026-11-25.csv) · [backlink-gap-matrix](../data/backlink-gap-matrix-2026-11-25.csv) · [gbp-discovery](../data/gbp-discovery-2026-11-25.csv) · [gbp-search-terms](../data/gbp-search-terms-2026-11-25.csv) · [legacy-blog-urls](../data/legacy-blog-urls-2026-11-25.csv) · [ga4-landing-pages](../data/ga4-landing-pages-28d-2026-11-25.csv)

> ## This is the document the whole cycle was waiting for
>
> Every earlier document in Cycle 4 said *"ranking, click and impression data: NEEDS DATA"*. It no longer does. **The strategy was built on intent, competitor evidence and search volume; this is the first time it can be checked against what actually happens.**
>
> Three of its findings change the plan, and one of them changes it a lot.

---

## 1. The headline — CDPL's organic traffic is not about courses

16 months, web search, all devices: **5,610 clicks from 339,578 impressions, 1.65% CTR.**

Classifying the top 1,000 queries by what the searcher wanted:

| Intent | Clicks | Share of clicks | Impressions | Share of impressions | CTR |
|---|---|---|---|---|---|
| **Deloitte** *(someone else's employer brand)* | **1,392** | **38.4%** | 20,127 | 16.0% | 6.92% |
| **Brand** *(cinute digital, cdpl…)* | **1,275** | **35.2%** | 11,651 | 9.3% | 10.94% |
| **Jobs / internships** | **798** | **22.0%** | 6,368 | 5.1% | 12.53% |
| Other | 86 | 2.4% | 22,732 | 18.1% | 0.38% |
| **Course / training intent** | **66** | **1.8%** | **63,766** | **50.8%** | **0.10%** |
| Local (non-course) | 5 | 0.1% | 904 | 0.7% | 0.55% |

Read the last two columns of that bottom row again.

**Half of everything Google shows CDPL for is a course search. One click in a thousand follows.** Meanwhile 95.6% of all clicks come from the brand, from Deloitte's employer brand, or from job seekers.

### 1.1 What this means — and what it does not

**It does not mean the site is broken.** The pages render, they are crawled, they are indexed, and 63,766 course-intent impressions prove Google understands what CDPL sells. The problem is almost entirely **position and presentation**, not eligibility.

**It does mean the business case for Cycle 4's plan is stronger, not weaker.** Everything in [08 §10](08-keyword-research-mapping.md) and [10](10-content-calendar-90-day.md) is aimed at the one intent category that currently converts at 0.10%. There is no competing interpretation here: course demand reaches CDPL in volume and leaves without clicking.

**And it means one number in Cycle 3 needs restating.** Cycle 3 found that "55% of 16-month clicks came from a Deloitte job listing removed 31 Aug 2026". That is confirmed exactly — `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` and its duplicate account for **3,792 of 6,979 page-level clicks (54.3%)**. The listing is gone, so **more than half of CDPL's organic traffic has an expiry date that has already passed.** What remains after it decays is brand plus a 0.10% course funnel.

---

## 2. Where the impressions are being wasted

The pages with the most impressions are, with two exceptions, not course pages — and they convert terribly.

| Page | Impressions | Clicks | CTR | Position |
|---|---|---|---|---|
| `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` | 22,821 | 2,664 | 11.67% | 5.1 |
| `/` | 21,222 | 1,571 | 7.40% | 8.0 |
| **`/blog/python-oop-concepts-beginners`** | **18,145** | **86** | **0.47%** | **10.8** |
| **`/services/sttp`** | **14,042** | **45** | **0.32%** | **6.4** |
| **`/blog/ai-agents-101-tools-memory-and-planning`** | **10,552** | **8** | **0.08%** | **10.2** |
| `…deloitte-data-analyst-intern-mumbai?jobId=…` *(duplicate)* | 8,414 | 1,128 | 13.41% | 5.2 |
| **`/blog/power-bi-vs-tableau-vs-looker-…-2025`** | **7,989** | **0** | **0.00%** | **10.0** |
| **`/digital-marketing-course`** | **6,169** | **0** | **0.00%** | **7.9** |
| **`/blog/power-bi-vs-tableau-2026`** | **5,886** | **3** | **0.05%** | **8.4** |
| `/blog/easy-rest-assured-api-testing-guide` | 5,643 | 28 | 0.50% | 13.1 |
| `/digital-marketing-course-in-mumbai` | 5,223 | 2 | 0.04% | 52.4 |
| `/our-team` | 4,955 | 34 | 0.69% | 5.9 |
| `/data-science-course-in-ahmedabad` | 3,964 | 1 | 0.03% | 60.6 |
| `/courses/software-testing-course/manual-testing-course` | 2,862 | 30 | 1.05% | 15.7 |

### 2.1 `/services/sttp` — ⚠ corrected 1 Dec: this is **not** a CTR win

> **Correction, 1 Dec 2026, from the live Search Console API.** I called this "the biggest single CTR win on the site" and prescribed an answer block. That was wrong. The definition is **already in the page's title and meta description** (shipped 31 Aug 2026, commit `13fcfd12`), and the monthly trend shows it barely moved:
>
> | Month | Impressions (`sttp` queries) | Clicks | CTR |
> |---|---|---|---|
> | Jun 2026 | 1,103 | 1 | 0.09% |
> | Jul | 996 | 1 | 0.10% |
> | Aug | 600 | 1 | 0.17% |
> | **Sep** *(after the title change)* | 1,483 | 5 | **0.34%** |
> | Oct | 1,640 | 4 | 0.24% |
> | Nov | 1,771 | 3 | 0.17% |
>
> A small bump that faded. **"Full form" queries are zero-click** — Google answers them on the results page, so no on-page block will pull those clicks. The November report ([24](24-gsc-monthly-report-2026-11.md)) reached the same conclusion independently.
>
> **What the page is actually worth:** an **enquiry page for colleges**, sitting beside `faculty development programme` (1,600 searches, KD 15%). The fix is the B2B form (C4-08), not a snippet. The original analysis is kept below so the reasoning is auditable.

14,042 impressions at **position 6.4** and 45 clicks. The queries behind it:

| Query | Impressions | Clicks | Position |
|---|---|---|---|
| `sttp full form` | **4,383** | **1** | 7.5 |
| `sttp` | 3,343 | 9 | 7.4 |
| `sttp meaning` | 933 | 3 | 6.3 |

**People are asking what the acronym means, and the page sells a programme.** Ranking at 6–7 for 8,659 impressions and taking 13 clicks is not a ranking problem; it is an answer problem.

**Fix:** put a 40-word answer block at the top — *"STTP stands for Short Term Training Programme…"* — then the service pitch below it. This is the AEO pattern in [12-aeo-strategy.md](12-aeo-strategy.md), applied to the page that needs it most. It also happens to sit beside the best uncontested commercial keyword in the cycle, `faculty development programme` (1,600 searches, KD 15%) — so the fix and the opportunity share a page family. ⚠ And the service pages still have **no enquiry form** ([16 C4-08](16-developer-requirements.md), now P0).

### 2.2 The two Power BI comparison posts are cannibalising, and now it is quantified

`…vs-looker-…-2025` (7,989 impressions, **0 clicks**) and `power-bi-vs-tableau-2026` (5,886 impressions, 3 clicks) together hold **13,875 impressions and 3 clicks** at positions 8–10. `power bi vs tableau` has 1,300 searches a month at KD 32%.

[07-content-gap.md §C.1](07-content-gap.md) already said merge them. This is the number that justifies doing it first.

### 2.3 `/digital-marketing-course` — 6,169 impressions at position 7.9, zero clicks

Zero. Not "low" — zero. A page ranking on the first page for 6,000 impressions and earning no clicks has a title and description problem so complete it is worth treating as a test case for the rewrite standard in [06 §7.B.1](06-onpage-audit.md).

### 2.4 City pages for cities with no campus are pure waste — confirmed

| Page | Impressions | Clicks | Position |
|---|---|---|---|
| `/data-science-course-in-ahmedabad` | 3,964 | 1 | 60.6 |
| `/artificial-intelligence-course-in-ahmedabad` | 3,943 | 9 | 40.5 |
| `/data-science-course-in-pune` | 3,162 | 0 | 67.1 |
| `/artificial-intelligence-course-in-kolkata` | 2,993 | 2 | 47.3 |
| `/artificial-intelligence-course-in-chennai` | 2,870 | 3 | 57.5 |

~17,000 impressions, 15 clicks, average position above 50. [14-local-seo.md](14-local-seo.md) and [08 §2.4](08-keyword-research-mapping.md) both argued for consolidating these. Confirmed: **they rank nowhere, convert nothing, and dilute the crawl.** The Thane decision ([08 §10](08-keyword-research-mapping.md)) stands — it is the one locality with measurable demand.

### 2.5 A duplicate URL is splitting the best page

`/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` and `…?jobId=deloitte-data-analyst-intern-mumbai` are indexed as two pages, together holding 31,235 impressions. The parameter adds nothing. **Canonicalise the parameterised form to the clean URL** — a small fix with a measurable base.

---

## 3. Ranking reality for the 151-keyword plan

**Only 24 of the 151 planned keywords appear anywhere in the GSC top-1,000 queries.** The other 127 have effectively no visibility. Of the 24 that do appear:

| Keyword | Volume | Impressions | Clicks | Position |
|---|---|---|---|---|
| cinute digital | n/a | 2,654 | 719 | **1.8** |
| **data analyst course** | **74,000** | 47 | 1 | **5.1** |
| **power bi course** | **22,200** | 53 | 0 | **1.7** |
| cinute digital reviews | n/a | 357 | 10 | 9.0 |
| digital marketing course in mira road | 90 | 344 | 0 | 8.0 |
| prompt engineering course in mumbai | n/a | 57 | 0 | 10.1 |
| software testing course in thane | 320 | 251 | 0 | 26.2 |
| sdet course | 260 | 209 | 0 | 36.9 |
| etl testing course | 260 | 175 | 0 | 33.9 |
| power bi course in mumbai | 210 | 147 | 0 | 41.5 |
| software testing course | 3,600 | 20 | 1 | 23.1 |
| data science course in mumbai | 1,600 | 1,442 | 1 | 32.9 |
| artificial intelligence course in mumbai | 2,900 | 109 | 0 | 50.0 |

> ⚠ **Correction, 1 Dec 2026.** In the live API's last three months (31 Aug – 28 Nov), **neither `data analyst course` nor `power bi course` appears at all.** The 16-month positions below were noise from a handful of old impressions. **There is no evidence CDPL ranks for either head term.** The case for the data-analyst cluster rests on search volume and difficulty ([08 §4.1](08-keyword-research-mapping.md)), not on any existing ranking. Current positions for the planned keywords are in §10.2.

⚠ **Read the `power bi course` and `data analyst course` rows carefully.** Position 1.7 and 5.1 on the two biggest keywords in the set — but on 53 and 47 impressions. Those impression counts are far too low for head terms at those positions, which means Google is serving CDPL for a narrow personalised or geographic slice of the query, not the national result. **This is encouraging, not conclusive.** It says the pages are eligible and well-regarded for a small audience; it does not say CDPL ranks 5th in India for a 74,000-volume term. Treat it as a reason to build the data-analyst cluster ([08 §4.1](08-keyword-research-mapping.md)), not as evidence the work is already done.

**The honest summary:** the course pages that exist rank in the **20s–50s**. `sdet course` (KD 18%, the easiest term found) sits at 36.9. `etl testing course` (KD 23%) at 33.9. These are pages that exist, are indexed, and are simply not good enough yet — which is exactly what the rebuild tickets in [16](16-developer-requirements.md) address.

---

## 4. Devices, countries and search appearance

| Device | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| Mobile | 3,073 | 114,124 | 2.69% | **9.8** |
| Desktop | 2,509 | **223,725** | **1.12%** | **22.6** |
| Tablet | 28 | 1,729 | 1.62% | 13.89 |

**Desktop takes twice the impressions at half the CTR and less than half the ranking quality.** Mobile averages position 9.8, desktop 22.6. That gap usually means desktop impressions are coming from broader, more competitive queries where CDPL is deep in the results — consistent with the course-intent picture in §1.

**Countries:** India supplies **5,422 of 5,610 clicks (96.6%)** but only 65% of impressions. The United States generates **61,721 impressions and 39 clicks (0.06% CTR)** — 18% of all impressions from a market CDPL does not serve. Not harmful, but it means any site-wide CTR average is flattered downward by traffic that was never addressable.

**Search appearance** — and this is a striking confirmation:

| Appearance | Clicks | Impressions | CTR |
|---|---|---|---|
| **Job listing** | **2,554** | 27,629 | 9.24% |
| **Job details** | **1,292** | 2,578 | **50.12%** |
| Translated results | 14 | 2,526 | 0.55% |
| Review snippet | 3 | 253 | 1.19% |
| Merchant listings | 0 | 3 | 0.00% |

**Job-related rich results account for 3,846 clicks — 69% of all clicks on the site.** The 50% CTR on "Job details" is what a correctly marked-up, well-matched result looks like. Course pages get none of this because `Course` rich results are not a click-through surface in the same way — but it does show that when CDPL's markup matches what Google wants to show, the clicks follow.

**Review snippet: 253 impressions, 3 clicks.** That is the self-serving `AggregateRating` on 47 pages ([05 §C](05-technical-seo-audit.md)) earning almost nothing while carrying manual-action risk. **Removing it costs 3 clicks over 16 months.** That settles the cost side of ticket C4-02 completely.

✅ **Manual actions: none.** Confirmed by the user. So the risk from the markup and from §5's link profile is latent, not realised.

---

## 5. The backlink profile — 83% of it is link-spam advertising

8,080 links from **6,572 referring domains**, and the distribution is extraordinary:

| Authority score | Referring domains | Share |
|---|---|---|
| 0–10 | **6,567** | **99.92%** |
| 11–20 | 3 | 0.05% |
| 21–30 | 1 | 0.02% |
| 31–50 | 1 | 0.02% |
| 51+ | **0** | **0%** |

**Not one referring domain scores above 35.** The highest is a private-blog-network subdomain.

### 5.1 What the anchor text actually says

| Anchor | Links |
|---|---|
| `High Quality PBN Backlinks for cinutedigital.com to Raise Domain Rating…` | **3,667** |
| `Premium SEO Backlinks cinutedigital.com - High quality backlinks and link-building` | **2,006** |
| `TG @BHS_LINKS - BEST SEO LINKS` | 400 |
| `Learning Management System (LMS)` | 297 |
| `TELEGRAM @SEO_ANOMALY - SEO BACKLINKS, BLACK-LINKS, TRAFFIC BOOST` | 240 |
| `@SEO_CARTEL IN TELEGRAM - SEO BACKLINKS, BULK LINK POSTING` | 238 |
| `High Quality Dofollow Backlinks DA 50 PA 40 Premium PBN Network Service cinutedigital.com` | 170 |
| `Paid blog posts resulted in cinutedigital.com receiving 1K unique visitors weekly` | 27 |

**Roughly 6,750 of 8,080 links (83%) are adverts for link-selling services that name cinutedigital.com as the example domain.** 7,022 of them point at the homepage.

**What this most likely is.** This pattern — spam-forum posts whose anchor text is the vendor's own sales pitch — is how link sellers advertise. CDPL's domain is being used as a **sample in someone else's marketing**, or as the target of a cheap link service someone once bought, or as a negative-SEO nuisance. It is not a portfolio anyone built deliberately for ranking: a bought link does not use "High Quality PBN Backlinks for cinutedigital.com" as its anchor.

**What to do about it, honestly stated.** Google says it ignores most spam links algorithmically and that disavow is rarely necessary, and **there is no manual action against the site**, which is the single most important fact here. So this is not an emergency. But:

1. **Cycle 1 already prepared a disavow file in May 2026 and nobody knows whether it was uploaded** ([21 B11](21-open-decisions.md)). That question is now worth closing — it costs one login.
2. Spam targeting `/web-development-course-in-mumbai` (120 links), `/digital-marketing-courses-in-vashi` (320) and `/data-science-course-in-borivali` (120) points at pages that are dead or slated for consolidation anyway.
3. **Do not buy links to "fix" this.** The profile needs the opposite: a small number of real, nameable links. The college and event links in [11-offpage-strategy.md](11-offpage-strategy.md) are worth more than all 6,572 of these domains combined.

### 5.2 The link gap — who links to competitors and not to CDPL

From the 10,000-domain gap matrix, the realistic targets (ignoring google.com, yahoo.com, wikipedia.org and other unattainables):

| Domain | Authority | Links to | Why it is realistic |
|---|---|---|---|
| **collegedunia.com** | 73 | Naresh IT 3, TryCatch 1, Itvedant 13, Great Learning 19 | A listing, not a link request. Already in [11 §4](11-offpage-strategy.md) |
| **internshala.com** | 57 | Naresh IT 4, TryCatch 4, Itvedant 11, GL 5 | **CDPL runs an internship programme and is absent.** The clearest miss in the set |
| **indeed.com** | 100 | 4 competitors | Employer profile — and CDPL's strongest existing traffic is job-related |
| **glassdoor.com / .co.in** | 78 / 71 | 2–3 competitors | Employer profile |
| yourstory.com | 58 | Naresh IT 1, GL 73 | Startup/education press |
| vocal.media, dev.to, home.blog | 72 / 70 / 65 | Naresh IT 17–24 | Guest content — Naresh IT uses these heavily |
| crunchbase.com | 75 | 2 competitors | Company profile |

**Internshala is the standout.** CDPL has an internship programme, a placement cell and an assured-internship Master Program — and four competitors are listed there while CDPL is not. It is a profile, not an outreach campaign.

---

## 6. Google Business Profile — doing the job the website is not

**9,253 platform/device actions**, split:

| Surface | Actions | Share |
|---|---|---|
| Google Search — mobile | 6,041 | 65% |
| Google Search — desktop | 1,993 | 22% |
| Google Maps — mobile | 1,016 | 11% |
| Google Maps — desktop | 203 | 2% |
| **Search total** | **8,034** | **87%** |
| **Maps total** | **1,219** | **13%** |
| **Mobile total** | **7,057** | **76%** |

### 6.1 The finding that matters

**The GBP search terms are course-intent. The website's are not.**

| GBP search term | Count |
|---|---|
| cdpl | 115 |
| **selenium** | **115** |
| **manual testing** | **98** |
| **software testing** | **85** |
| **data science** | **82** |
| **data analyst course** | **50** |
| training | 48 |
| **data science course** | **42** |
| **software testing course** | **39** |
| internship in mira road | 22 |
| ai automation course | 17 |
| data center management course | 16 |
| *(145 further terms, each under 15)* | — |

Put beside §1: the **website** converts course intent at 0.10%, while the **profile** is found overwhelmingly *through* course intent. Same business, same city, two completely different pictures.

**The reading:** when someone near Mira Road searches "software testing" or "selenium", Google already considers CDPL a relevant answer — it just answers with the *profile* rather than the *site*. That is a strong argument for the sequencing [14-local-seo.md](14-local-seo.md) already recommends — **fix the profile and the campus page before building more city pages** — and it is why `software testing classes near me` (230 searches, KD 38%) was assigned to GBP rather than to a page in [08 §10](08-keyword-research-mapping.md).

### 6.2 Maps is only 13% of discovery

For a local training institute that is low, and it is the measurable form of the local-pack weakness in [14 §5](14-local-seo.md): review velocity, categories, and the keyword-stuffed profile name Cycle 3 flagged as a suspension risk.

### 6.3 Review count: 432 — and now there are five figures

| Source | Figure |
|---|---|
| **GBP, 25 Nov 2026** | **432** |
| Site claim | "425+ reviews" |
| Earlier audit count | 759 |
| Justdial | 479 (rating 4.8) |
| Trustpilot | 13 (rating 4.4) |

The site's "425+" is at least *consistent with* the GBP number, which the 759 figure is not. **Recommendation: publish "432 Google reviews" with the rating, sourced and dated, and drop every other count.** That closes [21 B2](21-open-decisions.md) with a real number rather than a decision. ⚠ It does not change ticket C4-02 — CDPL must still not mark up its *own* rating in schema; citing the Google count as text is fine, self-applying stars is not.

---

## 7. GA4 — ✅ the correct export arrived, and it found a 20% leak

> **First file was the wrong property.** The initial `Landing_page_Landing_page.csv` read *Property: **Testriq***. A corrected export from the **Cinute Digital Pvt. Ltd.** property was supplied the same day and is what §7 analyses. Nothing from the Testriq file was used.

**Scope:** 28 October – 24 November 2026 (28 days), **All Users** — not organic-filtered, so this measures the whole site, not the organic channel. 566 landing-page rows.

| | |
|---|---|
| **Sessions** | **1,938** |
| **Key events** | **22** |
| **Site-wide key-event rate** | **1.14%** |

### 7.1 Where the sessions go

| Section | Sessions | Share | Pages | Key events |
|---|---|---|---|---|
| **Blog** | **1,026** | **52.9%** | 236 | **1** |
| Home | 228 | 11.8% | 1 | 10 |
| **City pages** | 256 | 13.2% | **235** | **0** |
| **Course pages** | **85** | **4.4%** | 31 | 5 |
| Events | 86 | 4.4% | 26 | 0 |
| Jobs | 57 | 2.9% | 4 | 0 |
| Services | 21 | 1.1% | 9 | 0 |
| Contact / thank-you | 24 | 1.2% | 2 | 5 |

**The entire course catalogue — 31 pages, every product CDPL sells — received 85 sessions in 28 days.** Three a day, across everything. The best-performing course page, `manual-testing-course`, had **10 sessions and 2 key events**.

**235 city pages produced 256 sessions and zero key events**, and **94% of them (220 pages) got exactly one session.** [08 §2.4](08-keyword-research-mapping.md) and [14](14-local-seo.md) argued for consolidating these from search data; GA4 says the same thing from the other side.

**The blog is the site.** 52.9% of all sessions, 236 pages, **one key event between them.** That is not an argument for abandoning the blog — it is the argument for the CTR and routing work in [10](10-content-calendar-90-day.md), because the audience is already arriving and going nowhere.

### 7.2 ⚠ 20% of all sessions land on a page that returns 404

This is the most actionable finding in the cycle, and it was invisible until GA4 arrived.

| Dead route | Pages | Sessions (28 days) | Share of all sessions |
|---|---|---|---|
| **`/blog/post/{slug}`** | **136** | **319** | **16.5%** |
| `/event/{slug}` and `/event-venue/{slug}` | 10 | 63 | 3.3% |
| Legacy course URLs + a typo route | 4 | 6 | 0.3% |
| **Total** | **150** | **388** | **20.0%** |

**`/blog/post/*` — 136 URLs, all 404, all with a live equivalent.** Every one of the 136 was tested on 25 Nov 2026:

- **136 of 136 return 404** at `/blog/post/{slug}`
- **136 of 136 return 200** at `/blog/{slug}` — the same slug, one path segment shorter

A perfect one-to-one mapping. **One rewrite rule fixes all 136:** `/blog/post/:slug` → 301 → `/blog/:slug`. The content already exists; nothing has to be written. Full verified map: [data/legacy-blog-urls-2026-11-25.csv](../data/legacy-blog-urls-2026-11-25.csv).

**`/event/` and `/event-venue/` 404 as routes.** `/events/` (plural) works; `/event/` (singular) and `/event-venue/` do not. And the broken forms get **more traffic than the working one** — 63 sessions versus 23. These are the college MoU, FDP and placement-drive pages — **CDPL's single best proof asset** ([11 §3.1](11-offpage-strategy.md), [13](13-geo-strategy.md)) — and the URLs people actually reach are dead.

**`/manual-software-testing` and `/advanced-business-analyst` appear here too**, with live sessions, which independently confirms the 14 dead legacy course URLs in [19 §1.6](19-pricing-and-batches-spec.md).

Ticket **C4-41** covers the blog and event routes; **C4-39** covers the course URLs.

### 7.3 Engagement: a lot of pages hold nobody

28 pages with 10 or more sessions recorded **0 seconds average engagement**, including `/blog/sql-for-testers-15-queries` (22), `/blog/power-bi-vs-tableau-2026` (19), `/blog/step-by-step-tableau-dashboard-creation` (18) and `/blog/load-testing-with-jmeter` (17).

Treat the exact figure cautiously — GA4 reports 0 s when no engagement event fires, which can be a measurement gap rather than a genuine instant bounce, and this property's instrumentation is known to be thin (22 key events in 28 days). But the pattern across 28 pages, and the contrast with pages that *do* record time (`/` 116 s, `manual-testing-course` 75 s, `/blog/manual-testing-basics` 77 s), is consistent with arriving, reading nothing and leaving.

### 7.4 What this does **not** tell us

- **It is All Users, not organic.** No organic conversion rate can be stated from it.
- **It is 28 days**, so no seasonality and no year-on-year.
- **22 key events is too few to draw conclusions from.** Cycle 3 found 19 key events in 13 months; 22 in 28 days is an improvement but still far below what a working funnel produces. [16 C4-21](16-developer-requirements.md) — the measurement rebuild — remains a prerequisite for any conversion target.

**Still worth asking for:** the same report **filtered to organic**, India, bots excluded, over 13 months, plus the key-event definitions.

---

## 8. What this baseline changes

| # | Change | Where |
|---|---|---|
| 1 | **Course intent converts at 0.10% across 63,766 impressions.** The entire Cycle 4 content plan now has a measured problem to solve, not an inferred one | §1 → [08](08-keyword-research-mapping.md), [10](10-content-calendar-90-day.md) |
| 2 | **54.3% of clicks come from one expired job listing.** The traffic base is temporary | §1.1 → [17-kpi-reporting.md](17-kpi-reporting.md) |
| 3 | **`/services/sttp`: 14,042 impressions at position 6.4, 0.32% CTR.** Biggest single CTR fix on the site, and it sits beside the best B2B keyword | §2.1 → **new Month-1 item** |
| 4 | **`/blog/python-oop-concepts-beginners`: 18,145 impressions, 0.47% CTR.** Second biggest | §2 → [10](10-content-calendar-90-day.md) O1–O10 |
| 5 | **The two Power BI posts hold 13,875 impressions and 3 clicks.** Merge quantified | §2.2 → [07 §C.1](07-content-gap.md) |
| 6 | **`/digital-marketing-course`: 6,169 impressions, position 7.9, zero clicks** | §2.3 |
| 7 | **Non-campus city pages: ~17,000 impressions, 15 clicks, position 50+.** Consolidation confirmed | §2.4 → [14](14-local-seo.md) |
| 8 | **Duplicate `?jobId=` URL splits the best page** — canonicalise | §2.5 → new ticket C4-40 |
| 9 | **Only 24 of 151 planned keywords have any visibility**; the course pages that exist rank in the 20s–50s | §3 → [08](08-keyword-research-mapping.md) |
| 10 | **Review snippet earned 3 clicks in 16 months.** Removing `AggregateRating` costs nothing | §4 → C4-02 |
| 11 | **99.92% of referring domains score 0–10; 83% of anchors are link-spam adverts.** No manual action, so not urgent — but close the disavow question | §5 → [11](11-offpage-strategy.md), [21 B11](21-open-decisions.md) |
| 12 | **Internshala links to 4 competitors and not to CDPL**, which runs an internship programme | §5.2 → [11 §4](11-offpage-strategy.md) |
| 13 | **GBP is found through course intent while the site is not** — 87% Search, 13% Maps, 76% mobile | §6 → [14](14-local-seo.md) |
| 14 | **Review count is 432** — settles the figure | §6.3 → [21 B2](21-open-decisions.md) |
| **15** | ⚠⚠ **20% of all sessions land on a 404.** `/blog/post/*` is 136 URLs and 16.5% of traffic; `/event/` and `/event-venue/` are dead routes carrying more traffic than the working `/events/`. **One rewrite rule fixes the 136** | §7.2 → **new ticket C4-41** |
| 16 | **The whole course catalogue got 85 sessions in 28 days** across 31 pages. The blog took 52.9% of sessions and produced 1 key event | §7.1 → [10](10-content-calendar-90-day.md) |
| 17 | **235 city pages: 256 sessions, 0 key events, 94% with exactly one session** | §7.1 → [14](14-local-seo.md) |
| 18 | **22 key events in 28 days site-wide.** The measurement rebuild is still a prerequisite for any conversion target | §7.4 → [16 C4-21](16-developer-requirements.md) |

---

## 9. What is still missing

| Item | Why it matters now |
|---|---|
| **GA4 filtered to organic**, India, bots excluded, 13 months, + key-event definitions | §7.4. The supplied export is All Users over 28 days, so no *organic* conversion rate exists yet |
| GSC **Links** report | The Semrush export shows the spam; GSC shows what Google itself attributes |
| GSC **Core Web Vitals** (field) | The Lighthouse sheet is lab data on staging. Field CWV is what ranks |
| GSC **Coverage / Pages** report | Current index size, and whether the 5 soft-404 routes are inflating it |
| Whether `disavow.txt` was uploaded | §5.2 |
| GBP **date range** for the 9,253 figure | The export did not state the period, so no rate can be derived from it |
| GBP categories and the exact profile name | Cycle 3 flagged a keyword-stuffed name as a suspension risk |

**Method note.** The GSC export caps at 1,000 rows per dimension, so §1's intent split covers the top 1,000 queries (125,548 of 339,578 impressions — 37%) and §2 the top 1,000 pages. The device, country and search-appearance tables are complete. Classification rules and the analysis scripts: `scripts/gsc-analyse.js`, `scripts/backlinks.js`, `scripts/ga4.js`.

---

## 10. Live Search Console API refresh — 1 December 2026

The user granted read-only API access on 30 Nov (scope `webmasters.readonly`). This section uses it to close three gaps the export could not: **all queries instead of the top 1,000**, a **post-Deloitte baseline**, and **URL-level index status**. Raw pulls: [../data/gsc-api-queries-16m-2026-11-28.csv](../data/gsc-api-queries-16m-2026-11-28.csv) (9,347 queries), [../data/gsc-api-pages-16m-2026-11-28.csv](../data/gsc-api-pages-16m-2026-11-28.csv) (1,094 pages), [../data/gsc-api-queries-3m-2026-11-28.csv](../data/gsc-api-queries-3m-2026-11-28.csv). Data to 28 Nov (GSC final data lags ~2 days).

### 10.1 The headline number holds — and the recent picture is worse

**All 9,347 queries, 16 months** (the export covered only the top 1,000, 37% of impressions):

| Intent | Clicks | Impressions | CTR |
|---|---|---|---|
| Deloitte | 1,392 (38.2%) | 20,668 (13.0%) | 6.74% |
| Brand | 1,291 (35.5%) | 11,871 (7.5%) | 10.88% |
| Jobs / internships | 798 (21.9%) | 8,738 (5.5%) | 9.13% |
| **Course / training** | **66 (1.8%)** | **81,463 (51.2%)** | **0.08%** |

§1's 0.10% was not an artefact of the 1,000-row cap — with every query counted it is **0.08%**.

**Last three months — 31 Aug to 28 Nov, after the Deloitte listing came down:**

| | |
|---|---|
| Clicks (all, incl. hidden queries) | **479** — about **160 a month** |
| Impressions | 46,104 |
| Deloitte clicks | **0** — the decay §1.1 predicted has completed |
| Brand share of reported clicks | **82%** |
| **Course-intent** | **3 clicks on 11,711 impressions — 0.03%** |

**This is the real baseline.** Not 5,610 clicks — roughly 160 a month, four-fifths of them brand, and **three course-intent clicks in a quarter.** [17-kpi-reporting.md](17-kpi-reporting.md) is updated to use it.

### 10.2 Where the planned keywords actually rank (last 3 months)

29 of the 151 planned keywords had any impressions. The commercial ones that matter:

| Keyword | Volume | Position | Ranking page |
|---|---|---|---|
| sdet course | 260 | **42.6** | ⚠ `/advance-software-testing` — **not** `/sdet-course` (§10.3) |
| etl testing course | 260 | 37.2 | `/etl-testing` |
| power bi course in mumbai | 210 | 34.5 | — |
| software testing course in thane | 320 | 27.5 | — |
| data science course in mumbai | 1,600 | 49.2 | — |
| prompt engineering course | 14,800 | 44.7 | — |
| digital marketing course fees in mumbai | 390 | 64.2 | — |
| `data analyst course` · `power bi course` | 74,000 · 22,200 | **not present** | — |

**Every commercial term sits on pages 3–7.** This is the starting line for the tracked set — re-pull monthly with `node gsc.mjs query … --dims query,page`.

### 10.3 ⚠ NEW — the SDET page is invisible to Google

URL Inspection on `/courses/software-testing-course/sdet-course`: **"URL is unknown to Google."** Never crawled.

It *is* in `sitemap.xml`, it returns 200 with `index, follow` and a self-canonical — but **no page links to it.** Zero links from `/`, `/courses`, the testing hub, `/advance-software-testing` or `/automation-testing-course`. It is an orphan, and a sitemap entry alone has not been enough for Google to fetch it.

Meanwhile **every SDET query lands on `/advance-software-testing`**: `java sdet course` (126 impressions, pos 27.6), `sdet online training` (125, 27.2), `sdet certification courses` (124, 26.1), `sdet course online` (111), `sdet course` (67, 45.6). Google already associates SDET intent with the programme that leads to the role — which matches the workbook (SDET appears only as a job profile of Advanced Automation Testing and the Master Program, [19 §2.1](19-pricing-and-batches-spec.md)).

**So the SDET rebuild has a prerequisite:** link the page from the testing hub and from `/advance-software-testing` and `/automation-testing-course`, then request indexing. Rebuilding an orphan Google has never seen would change nothing. Ticket **C4-42**.

### 10.4 ✅ The Deloitte job URL already redirects — C4-40 is done

`/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` — 31,235 impressions historically, the biggest page the site ever had — and its `?jobId=` duplicate both return a **308 permanent redirect to `/jobs/live-jobs`** (verified 1 Dec without following redirects). Google treats 308 like 301. Google last crawled the `?jobId=` form on 1 Aug and recorded 404, so the redirect is newer than that crawl.

Every `/jobs/live-jobs/[slug]` — including made-up slugs — redirects the same way. That is a deliberate "expired job → listing" pattern; the URLs collapse to one page rather than forming an unbounded set, so it is **not** part of the C4-01 soft-404 problem.

*(A first reading on 1 Dec called this a soft 404. That was wrong — the check had followed the redirect and read the destination page. Corrected the same day.)*

**So C4-40 needs no work.** The duplicate-URL problem the export showed resolved itself when the listing was redirected.

### 10.5 ✅ The campus page went live — Google has not seen it yet

Production `/mira-road-campus` now serves **`index, follow`** and is **in `sitemap.xml`** (live sitemap: 221 URLs, up from 217). **C4-06 has shipped.**

URL Inspection still says "unknown to Google" because the sitemap was last downloaded on **26 Nov**, before the change. **Request indexing in the GSC UI** — the API scope is read-only, so this has to be done by hand.

⚠ It went live with the **211-word** version: no campus photos, no FAQ, and a "Book a Campus Visit" button that opens the generic "Book a Free Demo" form. The content brief is the next step.

### 10.6 ⚠ NEW — a blog slug with a leading space

The new sitemap contains `https://www.cinutedigital.com/blog/ what-is-selenium-webdriver-beginners-guide` — **a space before the slug.** The post is live only at `/blog/%20what-is-selenium-webdriver-beginners-guide`, self-canonical to the `%20` form. The clean URL `/blog/what-is-selenium-webdriver-beginners-guide` returns 200 **"Post Not Found"** with a canonical to the home page.

So the post can be found only at a malformed URL, and the URL anyone would link to is a soft 404. On a **Selenium** topic, beside `selenium interview questions` (3,600/month) and `selenium course` (480). Ticket **C4-43**: trim the slug in Sanity, 301 `%20…` → clean, and add slug validation so it cannot recur.

### 10.7 Sitemap status

`sitemap.xml` — last submitted 1 Sep 2026, last downloaded 26 Nov, **0 errors, 0 warnings**, 217 URLs at that download. *(The API's "indexed" field returns 0 — Google no longer populates it, so it says nothing about index coverage.)*

### 10.8 What changes because of §10

| # | Change | Where |
|---|---|---|
| 1 | **STTP is not a CTR fix** — the definition is already in the title; queries are zero-click | §2.1 → [10](10-content-calendar-90-day.md) O16 rewritten |
| 2 | **No evidence of ranking for `data analyst course` / `power bi course`** | §3 corrected |
| 3 | **Real baseline: ~160 clicks a month; course intent 3 clicks a quarter (0.03%)** | §10.1 → [17](17-kpi-reporting.md) |
| 4 | **SDET page unknown to Google — orphan** | §10.3 → **C4-42** |
| 5 | **Deloitte URL already 308-redirects to `/jobs/live-jobs`** — C4-40 needs no work | §10.4 → [23](23-developer-handover.md) C4-40 closed |
| 6 | **Campus page shipped (C4-06 done)** — request indexing by hand | §10.5 → [23](23-developer-handover.md) |
| 7 | **Blog slug with a leading space** | §10.6 → **C4-43** |

**Still not obtainable via this API:** the Links report, field Core Web Vitals and the full Pages/Coverage report. Those remain manual exports from the GSC UI.
