# 20 — `CDPL Report.xlsx`: Findings, Real Data, and Corrections to This Cycle

**Date:** 24 November 2026
**Source:** `CDPL Report.xlsx`, supplied by the user on 24 Nov 2026. Nine sheets, all read: Bug Tracker · Route Directory · SEO Report · Competitor Prices · PageSpeed Staging 17 Nov · AI Visibility · competitor link · Competitor Gaps · keywords.
**Data as of:** 13–17 November 2026 (one week before this cycle's 24 Nov crawl).
**Exported for reuse:** [report-keywords](../data/report-keywords-2026-11-17.csv) · [report-ai-visibility](../data/report-ai-visibility-2026-11-17.csv) · [report-competitor-prices](../data/report-competitor-prices-2026-11-17.csv) · [report-competitor-gaps](../data/report-competitor-gaps-2026-11-17.csv) · [report-pagespeed](../data/report-pagespeed-2026-11-17.csv)

> **This workbook is good work.** It is a real AI-visibility test across three engines, a 17-provider price benchmark, a 20-point competitor gap matrix with confidence ratings, and Lighthouse data for 19 routes on both devices. It fills four of the gaps this cycle listed as NEEDS DATA — and it **corrects one of my findings**, which §1 deals with first.

---

## 1. ⚠ Correction: I was wrong about course fees

### What I reported

In [00-executive-summary.md §2](00-executive-summary.md) and [15-cro.md §1](15-cro.md) I said Cycle 3's "no fees on course pages" finding was **"MOSTLY FIXED — 20 of 26 course pages now render a rupee figure."**

### What is actually true — VERIFIED 24 Nov

**Only 1 of 26 course pages shows a course fee**, and it is buried inside an FAQ answer:

| Page | Fee shown | Where |
|---|---|---|
| `/courses/software-testing-course/manual-testing-course` | "Online: ₹15,000 + GST. Classroom: ₹18,000 + GST. Pay After Placement available for eligible candidates." | Inside the Payments FAQ |
| **All other 25 course pages** | **No fee at all** | — |

My detection regex matched the bare `₹` character, and on the other 20 pages that `₹` was a **salary range**, not a fee:

- `/courses/software-testing-course/api-testing` → *"Average salary: ₹4–8 LPA"*
- `/software-testing-course-in-mumbai` → *"Salary Range ₹4-8 LPA / ₹5-10 LPA / ₹6-12 LPA / ₹10-18 LPA"*

The method note in [data/method-and-data-gaps.md §2](../data/method-and-data-gaps.md) did warn that `price_shown` "does not prove a fee is stated for that course" — but the executive summary then over-stated it as fixed. **That was my error.** The workbook's own verdict, reached independently by a human reviewer, is right: *"Publishes course fees — **No, form only**"* (Competitor Gaps, confidence High), and *"fees are only in hidden page data, so AI quotes unverified figures"* (AI Visibility, query 6).

**Cycle 3's finding stands: CDPL does not publish course fees.** The fees pages in [07-content-gap.md §A.1](07-content-gap.md) and the pricing work in [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md) are therefore *more* important than I rated them, not less.

### 1.1 And a second, worse problem this uncovered

City pages carry fees **only inside JSON-LD**, invisible to the reader:

```
/software-testing-course-in-mumbai  →  <script>  "price":"29999" … ₹29,999 … ₹19,999
                                        visible text:  no fee at all
```

Structured data must describe what the page shows. A price that exists only in markup is both a policy problem and the direct cause of the AI behaviour the workbook observed — assistants quote a number no human visitor can see or verify.

### 1.2 Manual Testing now has six different prices in circulation

| Source | Figure |
|---|---|
| Live FAQ, `/courses/.../manual-testing-course` | **₹15,000** online / **₹18,000** classroom + GST |
| Live JSON-LD, city pages | **₹19,999** / **₹29,999** |
| `CDPL Course Details.xlsx` sheet 1 (v7 sharable) | ₹30,000 list → **₹24,000** discounted |
| `CDPL Course Details.xlsx` sheet 2 | ₹30,000 list → ₹24,000 |

**₹15,000 · ₹18,000 · ₹19,999 · ₹24,000 · ₹29,999 · ₹30,000** — for one course.

**This must be settled before any price is published.** Loading ₹24,000 from the Excel while the live FAQ says ₹15,000 would put two CDPL prices on the same site, which is exactly the failure mode already damaging the brand on student counts ([06-onpage-audit.md §3](06-onpage-audit.md)). It is now question 1 in [19-pricing-and-batches-spec.md §8](19-pricing-and-batches-spec.md).

### 1.3 A third finding, unprompted

The site already publishes **unsourced salary bands** — "₹4–8 LPA", "₹5-10 LPA", "₹6-12 LPA", "₹10-18 LPA" — on course and city pages, with no source and no date. That is the same class of non-defensible claim as the student counts, and it sits in the sections a prospect reads most closely. The sourcing rule in [07-content-gap.md §A.3](07-content-gap.md) applies to these existing claims too, not just to future salary pages.

---

## 2. Real keyword data — fills the §8 gap

23 keywords with volume and difficulty. **This replaces `ND` for these rows in [08-keyword-research-mapping.md](08-keyword-research-mapping.md).**

> ### ✅ Superseded in scope, later the same day
>
> A second, larger data set arrived on 24 November: **volume and KD for 150 of the 151 keywords this cycle requested** — [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv). [08](08-keyword-research-mapping.md) and [10](10-content-calendar-90-day.md) are now built on that set, and **it is the authority** where the two overlap.
>
> This section stays because the 23 rows below include keywords the larger request did **not** cover — notably the generic plurals `python programming` (74,000), `Data Science course` (40,500), `Digital Marketing courses` (14,800 / KD 0.24) and `data science course fees` (8,100). Those figures are unchallenged but also unconfirmed by the newer set.
>
> **Two rows below need a correction, not a supersession:**
>
> | This sheet | The 150-keyword set | Resolution |
> |---|---|---|
> | "Software testing course fees" — 390, KD **0.18** | `software testing course fees in mumbai` — **20** · `software testing course fees in india` — **n/a** · `manual testing course fees` — **20** · `qa course fees` — **20** | Both can be true: the unqualified national phrase has modest volume, the city- and course-qualified variants have almost none. **The "build five fee pages" conclusion in §2.1 below does not survive it** — see [08 §2.3](08-keyword-research-mapping.md) and [04 §2.3](04-keyword-gap.md) for the revised one-page plan |
> | "Digital Marketing courses" — 14,800, KD **0.24** | not measured; the seven DM keywords that were measured total **3,860** at median KD 51% | The national attempt recommended in §2.1 rests on **one row from a different export**. Re-request `digital marketing course` and `digital marketing courses` before committing content budget to it |
>
> Note also the **difficulty scale differs** between the two sources: this sheet reports KD as a 0–1 decimal (0.18, 0.24, 0.85) while the newer set reports 0–100 (18%, 24%, 85%). They are not directly comparable row-to-row without that conversion, and at least one row in this sheet (`data science course fees`, "46") appears to use the 0–100 scale — flagged ⚠ in the table below.

| Keyword | Volume | KD | Read |
|---|---|---|---|
| **python programming** | **74,000** | 0.85 | Huge, brutal difficulty |
| **Digital Marketing course** | **74,000** | 0.66 | Huge, hard |
| **Data Science course(s)** | **40,500** | 0.77 | Huge, hard |
| python programming course(s) | 14,800 | 0.93 | Highest KD in the set |
| Digital Marketing courses | 14,800 | 0.24 | **High volume, low KD** |
| **data science course fees** | **8,100** | 46 ⚠ | **Big volume, fee intent** |
| data science online course | 6,600 | 0.74 | — |
| Digital Marketing courses in mumbai | 3,600 | 0.54 | Best local volume in the set |
| Automation Testing course(s) | 1,600 | 0.54 | CDPL's core subject |
| Generative AI course free with certificate | 1,300 | 0.63 | "free" intent — not CDPL's model |
| Manual Testing course(s) | 720 | 0.37 | Core subject, moderate KD |
| **Software testing course fees** | **390** | **0.18** | **Lowest KD in the set** |
| python programming online course | 210 | 0.69 | — |
| python programming course near me | 110 | 0.26 | Low KD, local intent |
| **Automation Testing courses in Mumbai** | **30** | 0.0 | — |
| **Manual testing course in mumbai** | **20** | 0.0 | — |
| Best software testing classes in mumbai | 0 | 0.0 | No measurable volume |
| Generative AI course with certificate / Syllabus | 0 | 0.0 | No measurable volume |

⚠ The KD column is inconsistent: most rows are a 0–1 fraction (0.18 = 18%), but `data science course fees` reads `46` — presumably 46 on a 0–100 scale. Worth normalising before this table is used for prioritisation.

### 2.1 What this data changes

**It confirms the fees strategy, emphatically.** "Software testing course fees" = 390 searches at **KD 0.18**, the lowest difficulty of any keyword measured. "data science course fees" = **8,100**. Fee-intent keywords have real volume and almost no competition — exactly what [04-keyword-gap.md §2.3](04-keyword-gap.md) argued from competitor slugs alone, now with numbers behind it.

**It tempers the city-page expectation, and this is the more important lesson.** "Manual testing course in mumbai" = **20** searches. "Automation Testing courses in Mumbai" = **30**. "Best software testing classes in mumbai" = **0**.

City-qualified course terms in Mumbai have almost no search volume. So the 30 city pages are **not** an organic-traffic play — their value is local-pack support, proximity relevance and conversion for people who arrive by other routes. That reinforces the sequencing in [14-local-seo.md §4](14-local-seo.md): fix the campus page and add forms before building more city pages, and treat GBP and reviews as the real local lever. It also means the §7.A.9 recommendation to *defer* city expansion was right for a second, independent reason.

**It confirms "don't chase national course terms."** Data Science course 40,500 at KD 0.77; python programming course at KD 0.93. [03-competitor-comparison-matrix.md §3.3](03-competitor-comparison-matrix.md) ruled these out on competitive evidence; the difficulty scores agree.

**One new opportunity:** "Digital Marketing courses" at 14,800 volume and KD **0.24** is an unusually soft target for its size, and "Digital Marketing courses in mumbai" has 3,600 — the best local volume in the whole set. I had rated digital marketing as hyper-local-only ([03 §3.2](03-competitor-comparison-matrix.md)). The data suggests the plural national term is worth a serious attempt, which is a genuine revision to my recommendation.

---

## 3. AI visibility baseline — fills the §13 gap

52 queries run on 17 Nov 2026 across ChatGPT, Gemini and Perplexity, scored with a stated rubric (#1 = 10, #2 = 8, #3 = 6, #4 = 5, lower = 4, named without rank = 7, not named = 0, +1 if CDPL's site is cited, max 10).

### 3.1 The scores

| Query type | Queries | ChatGPT | Gemini | Perplexity | **All engines** |
|---|---|---|---|---|---|
| **Overall** | **52** | 2.3 | 0.7 | 1.0 | **1.3 / 10** |
| Discovery *(unbranded "best X" — how new students find an institute)* | **41** | 1.8 | 0.2 | 0.2 | **0.7** |
| Local discovery *(Mira Road, Vasai-Virar, "near me")* | 4 | 4.0 | 0.0 | 2.5 | **2.2** |
| **Brand** *(named "Cinute Digital …")* | 3 | 7.3 | 7.3 | 8.0 | **7.6** |
| **Comparison** *(CDPL vs QSpiders)* | 1 | 8.0 | 8.0 | 9.0 | **8.3** |
| **Informational** *(career/learning questions)* | 3 | 0.0 | 0.0 | 0.0 | **0.0** |

Mention and citation counts: **ChatGPT** named CDPL in 14 of 52 answers (#1 in 5) and cited the site 11 times · **Gemini** 5 of 52 (#1 in 0), cited 3 · **Perplexity** 6 of 52 (#1 in 1), cited 6.

### 3.2 What it says, in one line

**CDPL wins when it is already named and loses when it is not.** 7.6/10 on brand queries and 8.3 on the comparison query — but **0.7/10 across the 41 discovery queries**, which is how people who have never heard of CDPL actually search. Informational queries score **0.0**.

This is precisely the diagnosis in [13-geo-strategy.md §2](13-geo-strategy.md) — an entity that contradicts itself gets quoted only when the asker supplies the name — and it is now measured rather than inferred. It also independently validates the whole informational content programme in [10-content-calendar-90-day.md](10-content-calendar-90-day.md): a 0.0 score across informational queries is what "2 interview-question pages versus Besant's 90" looks like from the answer side.

### 3.3 Where CDPL already ranks #1 (ChatGPT)

Worth protecting: *best software testing course in Mumbai* · *best manual testing training institute in Mumbai* · *best automation testing institute in Mumbai* · *best institute for software testing with placement* · *software testing training with live projects*. Also strong: *best software testing course with job assistance* (#4-ish, score 6), *API testing course with Postman in Mumbai* (Gemini #3, Perplexity #2), *manual and automation testing course in Mira Road* (ChatGPT #2, Perplexity #1).

### 3.4 Where CDPL is completely absent

- **Every AI / Generative AI query — 8 of them**, including *best generative AI course in Mumbai*, *AI training institute in Mumbai*, *prompt engineering course for beginners*, *ChatGPT training course in Mumbai*, *AI courses for working professionals*. CDPL sells a Generative AI course and a Prompt Engineering course and is named in none.
- **Every ISTQB query**, despite being an ISTQB training partner. The workbook's note is exactly right: *"The /istqb-registration page alone is not picked up — build a full ISTQB Foundation course page."*
- **All informational queries**, e.g. *manual testing vs automation testing: which should I learn?*, *how can I become a software tester without experience?*
- Power BI, data analytics, Selenium-specific and QA-wording queries.

### 3.5 Who AI names instead

**Quastech (Borivali)** is the most frequently named competitor, followed by **QuickXpert Infotech**, **QSpiders**, **TIIT Computer Education**, **JustAcademy**, **STAD Solution**, **Uncodemy**, **Itvedant**, **FITA Academy**, **4Achievers**, **SQUAD Infotech**, **Testing Shastra**, **Boston Institute of Analytics**, **DataMites**, **ExcelR**, **Imarticus**, **DeveLearn**.

**This revises my competitor picture.** I named TryCatch Classes (Borivali) as the most direct local threat on the strength of its site build, and that still holds for Full Stack. But on the queries that actually generate discovery, **Quastech and QuickXpert are the ones being recommended**, and they appear across local discovery, ISTQB, testing and fees queries. They belong in the tracked competitor set.

### 3.6 Two data problems the test exposed

1. **Rating mismatch:** *"Google 4.8/432 vs site 4.9/425"*, and the Competitor Gaps sheet records *"425+ claimed vs **759 actual**"*. So there are now four review figures in play: 425 (site), 432 (Google), 759 (actual), 479 (Justdial, Cycle 3). [16-developer-requirements.md C4-03](16-developer-requirements.md) needs this resolved to one number with one source.
2. **Wrong addresses in third-party listings:** a *"Thane campus"* and a *"Vasai West"* address appear in listings AI engines read. CDPL has one campus, in Mira Bhayandar. This is the NAP work in [11-offpage-strategy.md §3.4](11-offpage-strategy.md), and it is now shown to be affecting AI answers directly.
3. Also noted: AI answers *"give two phone numbers"* — the same defect found in the `/contact-us` schema ([01-business-website-analysis.md §1.1](01-business-website-analysis.md)).

---

## 4. Competitor price benchmark — 17 providers

Checked 13–17 Nov 2026, with honest confidence flags ("unverified / outdated", "third-party, ~1 yr old"). Full grid in [report-competitor-prices CSV](../data/report-competitor-prices-2026-11-17.csv).

### 4.1 Where CDPL's Excel prices actually sit

| Course | CDPL (Excel, discounted) | Local classroom competitors | Verdict |
|---|---|---|---|
| Manual / general software testing | **₹24,000** | Itvedant 49,000 · SevenMentor 40,999 · QSpiders 29,950–39,950 · Seed 35,000–43,000 · Testing Shastra 25,000 · Besant 21,186 · Naresh IT 6,000 | **Competitively priced** — below every local classroom rival except Besant (online) and Naresh IT |
| Advanced Software Testing | **₹45,000** | Itvedant 49,000 · QSpiders 37,950–39,950 | **In line** |
| Full testing / SDET Master Program | **₹85,000** | Itvedant 49,000 · QSpiders 37,950–39,950 · Besant 42,500 | **Above every local classroom rival.** Below national online (Simplilearn 53,999, StarAgile 99,999, Scaler 3,99,000) |
| Data Science & AI Master Program | **₹1,44,000** | Seed 20,000/55,000 · SevenMentor 70,000–75,000 · Testing Shastra 45,000–1,20,000 | **Well above local**; mid-range nationally (Great Learning 2,10,000 + GST, Scaler 3,99,000, GUVI 1,14,999) |
| Data analytics | **₹45,000** | SevenMentor 35,000–45,000 · Seed 40,000–45,000 · Naresh IT 20,000 | **In line** |
| Power BI | **₹16,000** | Besant 14,999 · SevenMentor 25,000–35,000 · Intellipaat 17,043 · GUVI 999 | **In line** |
| Digital marketing | **₹48,000** | Seed 18,000 · Besant 18,000–20,000 · Naresh IT 12,000 | **Well above local** |

### 4.2 What to do with this

Two of the long programmes (Testing Master ₹85,000, DS & AI Master ₹1,44,000) and digital marketing (₹48,000) sit materially above local classroom competitors. That is **not automatically wrong** — CDPL's programmes are longer (180 h, 255 h) and include an assured paid internship on the Master Program — but it does mean the fee pages must **justify** the number rather than just state it: hours, certificates, internship, trainer ratio, placement process.

This is also the honest-comparison content in [07-content-gap.md §A.7](07-content-gap.md): a "what you actually pay and what's included" page works in CDPL's favour at ₹24,000 against Itvedant's ₹49,000, and needs the value argument at ₹85,000.

---

## 5. Competitor gap matrix — independent confirmation

20 differences across 11 competitors (Quastech, Seed Infotech, EduArt, QuickXpert, FITA Academy, 4Achievers, LearnoVita, Naresh IT, Itvedant, Besant) with confidence ratings. **CDPL's score: 0 "yes" · 6 "partial" · 11 "no".**

| # | Gap | CDPL | Confidence | My cycle |
|---|---|---|---|---|
| 1 | Publishes course fees | **No — form only** | High | §4.2.3, §19 — **confirms, and corrects me (§1)** |
| 2 | Publishes batch dates and seats | **No** — "start within 48 hours" | High | §15.2.4, C4-09 ✔ |
| 3 | Makes a placement promise | No — FAQ says no guarantee | High | **Deliberate and correct.** 7 competitors promise; CDPL should not copy |
| 4 | Placement proof detail | Partial — name + company, no year or salary | High | New — add year and role detail |
| 5 | Publishes salary outcomes | No — "1.5x growth" only | High | §7.A.3 — must be sourced |
| 6 | Documents placement drives | Partial — one drive in events | High | §1.3.2 ✔ — the event pages aren't even in the sitemap |
| 7 | **Hyperlocal page for our catchment** | **No — Mira/Bhayandar/Vasai pages exist but noindexed** | High | §1.3.1, C4-06 ✔ **independently confirmed** |
| 8 | Branch footprint | Mira Road only | High | §5 — structural, accept it |
| 9 | **Names trainers** | **No — Google/Microsoft/Amazon logos only** | High | C4-10 ✔ — and §19.3 now supplies 10 names |
| 10 | Third-party certification | Partial — ISTQB prep, no exam-centre proof | High | §3.3.1 — ISTQB cluster |
| 11 | Packages internship certificate | Partial — Testriq internship not marketed | High | **New** — the Master Program includes an assured 3-month paid internship and it isn't sold |
| 12 | **Sells a career program, not modules** | **No — 15 to 255-hour modules** | High | **New and strategic — see §5.1** |
| 13 | AI-branded curriculum | Partial — AI courses exist, QA page doesn't lead with AI | High | §3.3.1, §7.A.4 ✔ |
| 14 | Scheduled free demo or trial class | No — lead form only | High | **New** — 8 of 11 competitors offer one |
| 15 | EMI and scholarship terms | **No — "0-cost EMI*" with no terms** | High | **New — see §5.2** |
| 16 | Shows review volume on-site | Partial — 425+ claimed vs 759 actual | High | C4-03 ✔ |
| 17 | Active Google Business Profile | Unknown — assumed static | Low | §14 — still needs access |
| 18 | Commercial-intent content on fees and placement | No — blog is top-of-funnel | Medium | §4.2.3, §7 ✔ |
| 19 | Comparison and best-institute content | No | Medium | §7.A.7 ✔ |
| 20 | Weekly social proof cadence | Unknown — assumed ad hoc | Low | §14 — GBP posts |

### 5.1 ↻ The strategic idea CDPL had already written down

> **Correction, 24 Nov.** I called this "the one genuinely new strategic idea". It is not new. **Sheet 2 of `CDPL Course Details.xlsx` contains a "Flagship Programs" block that names five outcome-named programmes** — AI-Powered Software Testing, AI-Driven Test Automation, Data Analytics Mastery, Data Science & ML Mastery, AI-Driven Digital Marketing — each mapped to the existing programme it replaces. I missed it on the first read of that workbook. Detail, and the three things it collides with, in [19 §1.5](19-pricing-and-batches-spec.md).
>
> The analysis below still holds; what changes is the ask. It is not *"consider repositioning"* — the repositioning is drafted and unshipped, so the question is **whether to launch it**, and that is a faster decision than designing it from scratch.

**Gap 12 — CDPL sells modules; everyone else sells a career programme.** Eight of eleven competitors are ahead here, at High confidence.

CDPL's catalogue is 15-hour to 255-hour modules with names like "Course 3: Database Management System using MySQL". Competitors sell "Software Testing with AI, 6 months, placement assistance" as one decision. A prospect choosing between "QA Engineer Career Programme" and a list of seven modules they must assemble themselves will pick the programme.

This does not require new teaching — the Master Programs already *are* bundles (the 180-hour Advanced Manual + Automation includes an assured 3-month paid internship). It is a **packaging and page-structure change**: lead with the outcome-named programme, show the modules inside it, and keep the individual modules as a secondary path for upskillers. Worth a decision, and it would change the shape of the course hub pages.

### 5.2 The asterisk that is already on the site

Gap 15 records **"0-cost EMI\* with no terms"**. So an unexplained asterisk already exists — and the request in [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md) is to add another one for price. **Both must resolve to visible terms.** An asterisk with nothing behind it is worse than no asterisk: it signals a catch and names none. The `pricingSettings` disclaimer in §19.4.2 should be joined by an EMI terms line (provider, tenure, eligibility, any processing fee).

---

## 6. Performance data — fills the CWV lab gap

[PageSpeed CSV](../data/report-pagespeed-2026-11-17.csv) — 19 routes × mobile and desktop, 17 Nov staging.

**Mobile is strong almost everywhere:** Performance 94–100, LCP 1.1–1.9 s, CLS 0.000–0.017 on 17 of 19 routes, and "Agentic Browsing 3/3" on every route.

Two exceptions worth a ticket:

| Route | Problem |
|---|---|
| `/cdpl-affiliate-program` | Mobile Performance **79**, **TBT 650 ms** — the worst on the site by a wide margin |
| `/mira-road-campus` | **Lighthouse SEO 69** — lowest of all 19 routes, because the page is `noindex`. Independent confirmation of [05-technical-seo-audit.md §A.3](05-technical-seo-audit.md) |

The SEO Report sheet also flags `/jobs/careers` at LH SEO 92, and a staging regression of **10 empty-alt images on the home page** (live: 0).

⚠ These are **lab** numbers on staging. Field Core Web Vitals from GSC are still NEEDS DATA — lab scores this good can coexist with poor field data, especially given the 504 KB median course-page HTML in [05 §B.1](05-technical-seo-audit.md).

---

## 7. Bug Tracker and Route Directory

**17 UI/QA bugs**, mostly Medium/Low, 14 on staging or in progress, 3 closed. Two have SEO relevance:

- **BUG-009** — *"Page scrolls horizontally by 5px on every page"* (Header/Footer, global). Horizontal overflow on every page is a mobile-usability signal, and it recurs as BUG-012 and BUG-017 on Mock Test and Reviews.
- **BUG-015** — *"Text and UI elements blend into background due to low contrast"* (Courses/QA). Accessibility, and Lighthouse Accessibility sits at 92–97 rather than 100.

The rest are carousel, alignment and icon issues — real, but not SEO.

**Route Directory** tracks 24 routes through Rework → SEO Checked → Approved. Current state: **1 approved** (`/mira-road-campus`), **0 SEO-checked**. Six routes marked as not needing rework (`/events`, `/jobs/live-jobs`, and the four policy pages).

Note that `/mira-road-campus` is marked **Approved** in this tracker while still being `noindex` and absent from the sitemap on 24 Nov — so the content is signed off and only the indexing switch is pending. That makes ticket **C4-06 a one-line change with no content dependency**, which moves it up: I had listed Content as a blocker, and it is not.

---

## 8. What changes in this cycle

| # | Change | Where |
|---|---|---|
| 1 | **Correction:** CDPL does **not** publish course fees — 1 of 26 pages, inside an FAQ. My "mostly fixed" claim was wrong | §1; fix applied to [00](00-executive-summary.md), [06](06-onpage-audit.md), [15](15-cro.md) |
| 2 | **New P0:** six prices in circulation for Manual Testing. Settle before publishing anything | §1.2 → [19 §8](19-pricing-and-batches-spec.md) q1 |
| 3 | **New P0:** city-page fees exist only in JSON-LD, not visible text | §1.1 → C4-02 scope |
| 4 | **New P1:** unsourced salary bands (₹4–8 LPA etc.) already live on course and city pages | §1.3 → C4-04 scope |
| 5 | Real volumes replace `ND` for 23 keywords — **then superseded later the same day** by the 150-keyword set | §2 → [08](08-keyword-research-mapping.md), [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv) |
| 6 | ~~**Fees strategy confirmed with data**~~ → **partly reversed.** The 150-keyword set measures the city- and course-qualified fee terms at **20 each**; only `power bi course fees` (1,600 / KD 11%) justifies its own page | §2 notice → [04 §2.3](04-keyword-gap.md), [08 §2.3](08-keyword-research-mapping.md) |
| 7 | **City pages are not an organic-traffic play** — Mumbai course terms are 20–30 searches. Local value is pack + conversion | §2.1 → [14](14-local-seo.md) |
| 8 | **Revision, now needing re-confirmation:** "Digital Marketing courses" 14,800 at KD 0.24 rests on one row from this sheet alone. The seven DM keywords measured in the 150-keyword set total **3,860** at median KD 51%, and the two best are informational (`digital marketing interview questions` 1,300 / 26%, `digital marketing salary in india` 1,300 / 21%) | §2 notice → [08 §5](08-keyword-research-mapping.md) |
| 9 | AI visibility baseline established: **1.3/10 overall, 0.7 discovery, 0.0 informational, 7.6 brand** | §3 → [13](13-geo-strategy.md) |
| 10 | **Revision:** Quastech and QuickXpert, not TryCatch, dominate AI discovery answers. Add to the tracked set | §3.5 → [02](02-competitor-analysis.md), [03](03-competitor-comparison-matrix.md) |
| 11 | Review count: a fourth figure (759 actual) | §3.6 → C4-03 |
| 12 | Wrong "Thane campus" and "Vasai West" addresses in third-party listings are affecting AI answers | §3.6 → [11 §3.4](11-offpage-strategy.md) |
| 13 | CDPL's prices are competitive at the short end, above local at the long end — fee pages must justify, not just state | §4 |
| 14 | ~~**New strategic option:**~~ ↻ **not new — already drafted.** Sell outcome-named career programmes, not 15–255 h modules. Sheet 2 of `CDPL Course Details.xlsx` contains a **"Flagship Programs"** block naming five of them, unshipped. I missed it on the first read | §5.1 → [19 §1.5](19-pricing-and-batches-spec.md) |
| 15 | **New P1:** "0-cost EMI\*" asterisk already exists with no terms | §5.2 → [19 §4](19-pricing-and-batches-spec.md) |
| 16 | **C4-06 is unblocked** — campus content is Approved in the Route Directory; only the `noindex` remains | §7 → [16](16-developer-requirements.md) |
| 17 | New tickets: `/cdpl-affiliate-program` TBT 650 ms; global 5px horizontal overflow (BUG-009) | §6, §7 |
| 18 | Still NEEDS DATA: GSC (all reports), GA4 organic + key events, GBP access, field CWV, backlinks | — |

---

## 9. Still missing after this workbook

The `competitor link` sheet has only three rows (`trycatchclasses.com` full organic, `nareshit.com` full organic, `besanttechnologies.com` paid) — a note about traffic mix, not a backlink export. So:

| Still NEEDS DATA | Blocks |
|---|---|
| GSC Performance / Links / CWV / Coverage / Crawl stats | Ranking baselines, backlink profile, field CWV, index size |
| GA4 organic-filtered export + key-event definitions | Every conversion metric |
| GBP access or metrics | Local baseline, gaps 17 and 20 |
| Backlink export for CDPL and competitors | [11-offpage-strategy.md §6](11-offpage-strategy.md) targets |
| ~~Volumes for the keywords not in the 23-row sheet~~ | ✅ **SUPPLIED 24 Nov** — 150 of 151. Outstanding: CPC, competitor per-keyword rankings, a volume for `advanced excel course`, and `digital marketing course` / `digital marketing courses` to settle the §2 conflict |
| Decisions 1–10 in [19 §8](19-pricing-and-batches-spec.md) | Publishing prices and batches |

The AI-visibility test should be **re-run monthly** with the same 52 queries and rubric. It is the best measurement instrument in this programme, and the 1.3/10 baseline is the number to move.
