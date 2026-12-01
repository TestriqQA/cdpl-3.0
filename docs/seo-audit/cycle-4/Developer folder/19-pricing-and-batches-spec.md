# 19 — Pricing and Batch Dates: Data Contract

**Date:** 24 November 2026 · **updated 25 November 2026** against a second, fuller workbook
**Source:** `CDPL course Details & Fees.xlsx`, supplied 25 Nov 2026 — **13 sheets**, which supersedes the 9-sheet `CDPL Course Details.xlsx` of 24 Nov. **§1.0 says which tab is which.** `CourseDetails_V7.0_Sharable` is the price source; `CourseDetails_V6.0` supplies trainer names and the old→new course-name map; `CourseList`, `Short Term Courses` and `CourseWiseJobProfiles` give the product list, the crash courses and 72 job profiles; `Sheet5` holds the legacy catalogue (§1.6).
**Machine-readable output:** [data/course-pricing-trainers-2026-11-24.csv](../data/course-pricing-trainers-2026-11-24.csv) (25 priced courses, live URL mapped — **re-verified unchanged against V7 on 25 Nov**) · [data/course-job-profiles-2026-11-25.csv](../data/course-job-profiles-2026-11-25.csv) (72 rows) · [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv) (18 legacy URLs, 14 of them dead)

> ## Implementation note — 25 Nov 2026
>
> **Prices and batches will be managed in Sanity by the developer.** This document is therefore the **data and content contract**, not a build instruction: what the numbers are, what must appear beside them, and what must never be published. The Sanity field shapes in §4 and §5 remain as a reference for whoever configures the CMS — they are not work for this cycle, and nothing here requires a code change from the audit side.

**Unblocks:** decision 6 (publishable fees) and decision 5 (named trainers) from [data/method-and-data-gaps.md](../data/method-and-data-gaps.md). Partially unblocks decision 4 (batch dates — the model is specified here, the actual dates are still needed).

---

## 0. Decisions taken, 24–25 November 2026

### 0.1 ✅ GST: the Excel prices are **inclusive of GST**

**The user confirmed: including.** Every published price is therefore a GST-inclusive, all-in figure, and must be labelled as such. This closes question 11 and **unblocks the pricing rollout** (C4-28, C4-37) — see §2.2a for the exact wording and §4.1 for the field default.

This is a commercially strong position and the right one: in a market where most institutes quote a bare number and add tax at the counter, "₹24,000, inclusive of GST, one-time payment" is a plainer answer than any competitor gives. It is also the most quotable form for AI answers and for the `power bi course fees` page.

**Two consequences that need handling in the same release:**

1. **The live "+ GST" wording is now doubly wrong** and must go. `/courses/software-testing-course/manual-testing-course` says *"Online: ₹15,000 + GST. Classroom: ₹18,000 + GST"* — wrong figure **and** wrong tax treatment. Covered by ticket C4-36, now **P0 with no remaining dependency**.
2. ⚠ **The published price rises, and someone should know that before it ships.** For Manual Software Testing, taking 18% as the applicable rate on private coaching services:

   | | Live site today | Excel, GST-inclusive | Change |
   |---|---|---|---|
   | Online | ₹15,000 + GST ≈ **₹17,700** all-in | **₹24,000** all-in | **+36%** |
   | Classroom | ₹18,000 + GST ≈ **₹21,240** all-in | **₹24,000** all-in | **+13%** |

   This is not an SEO problem and it is not mine to decide — but anyone who enquired recently was quoted the lower figure. **Confirm with Sales before the release**, and confirm the 18% rate itself, which is my assumption and not stated in the workbook.

### 0.1a ✅ One price covers both modes

**The user confirmed: online and classroom are priced the same.** ₹24,000 is the fee for Manual Software Testing whichever way it is taken, and the same holds for every other course in §2 — one figure per course, not per mode.

That settles question 14 and simplifies the build: **one `displayPrice` per course, no per-mode price object, no variant rows.** It also means the live page's mode split is not just out of date on the numbers — the *distinction itself* is gone, so C4-36 is a copy rewrite rather than a find-and-replace (see §7, C4-36).

**And it is worth saying out loud on the page, because it is a real differentiator.** Of the five competitors, Great Learning and Rahul Shetty Academy are online-only; CDPL runs both and now charges the same for both. "Same fee online or in the classroom" answers a question prospects actually weigh, it removes a reason to hesitate, and no competitor in the set can publish it. Three places it belongs:

1. **Beside the price**, as part of the context block: `₹24,000* · inclusive of GST · one-time payment · same fee online or classroom`.
2. **As an AEO answer block** — *"Does the online course cost less than the classroom course?" → "No. The fee is the same for both. You choose the mode that suits you; the syllabus, hours and certificate are identical."* ([12-aeo-strategy.md](12-aeo-strategy.md))
3. **On the mode-choice decision point** in [15-cro.md](15-cro.md) — a prospect comparing modes is no longer comparing prices, which moves the conversation to schedule and travel, where the Mira Road campus helps.

⚠ **One check before this is published as copy:** confirm the *delivery* is genuinely equivalent too — same hours, same sessions, same trainer, same certificate. If the classroom batch includes something the online one does not (lab access, in-person mock interviews), say what it is rather than implying the two are identical. Equal price with unequal content is a complaint waiting to happen.

### 0.2 Use the Excel prices, with their context

**The user confirmed: use the Excel prices, with the context supplied alongside them.** That settles two things:

1. **The Excel overrides the live site.** `/courses/software-testing-course/manual-testing-course` currently states "Online: ₹15,000 + GST. Classroom: ₹18,000 + GST" in its FAQ, and the city pages carry ₹19,999 / ₹29,999 in JSON-LD. **All of those are superseded** by the table in §2 and must be removed in the same release that loads the new prices — otherwise the site shows two CDPL prices at once (ticket C4-36).
2. **The context travels with the price.** The discounted figure is not a bare number: it applies to a one-time payment, it buys a stated number of hours and sessions over a stated duration, it carries named certificates, and on one programme it includes a paid internship. §2.2 specifies exactly what must appear beside each price.

Sheet 1 (`course detail_v7 sharable`) remains the price source; sheet 2 supplies additional context. The six sheet-1-vs-sheet-2 conflicts in §1.1 are still worth one confirmation, because they are a 10–80% difference, not a rounding difference.

## ⚠ 1. Read this before publishing any number

### 1.0 Which sheet is which

The 25 Nov workbook has **13 tabs**, and — unlike the 24 Nov file — the version numbers are now **in the tab names**, which settles the authority question outright.

| # | Tab name | What it is | Used here for |
|---|---|---|---|
| **1** | **`CourseDetails_V7.0_Sharable`** | 31 rows, 12 columns (A–L). **The price source.** Newest version, explicitly marked *Sharable* | Every price in §2 |
| **2** | **`CourseDetails_V6.0`** | 36 rows, 15 columns (A–O). The previous version. Three things only this tab has: **`Old Course Name`** (col B), **`Trainers Name` + `Main Trainer`** (cols D, E), and internal **`Min fees`** notes inside the price column | All 10 trainer names in §3; the old→new course-name map; the context in §2.2 |
| 3 | `CourseList` | The official product list — 25 courses in 5 families | What CDPL actually sells (§2.1) |
| 4 | `CourseDetails_V5.0` | Superseded | Price history (§1.1) |
| 5 | `Syllabus_Pages` | The page-by-page structure of the syllabus PDF | Syllabus-page content spec |
| 6 | `Short Term Courses` | The four 20-hour crash courses. Header says *"Final price 20% discounted **(1 time payment)**"* | §2.2 payment basis, §5.1 batch group |
| 7 | `CourseDetails_V4.0` | Superseded | Price history |
| 8 | `CourseList_V4.0` | Superseded | — |
| 9 | `CourseWiseJobProfiles` | **72 job profiles with skills and tools, across 19 courses** | §1.7 — a content asset, not just reference |
| 10 | `CourseDetails_V3.0` | Superseded | Price history |
| 11 | `CourseDetails_V2.0` | Superseded | Price history |
| 12 | `CourseDetails_V1.0` | Superseded | Price history |
| 13 | **`Sheet5`** | **The legacy catalogue** — 18 courses with course IDs, tools, *legacy web page URLs* and *Razorpay payment links* | §1.6 — **this one produced a new P1 finding** |

**How to tell V7 and V6 apart at a glance:** V6 has a **Trainers Name** column; V7 has none. V7 has 12 columns, V6 has 15.

**Neither can simply be discarded.** V7 has the current prices but no trainers; V6 has the trainers but older prices. This spec therefore takes **prices from V7** and **trainers and context from V6**.

### 1.1 ✅ The "six conflicting prices" are resolved — they were two versions, not a conflict

> **Correction, 25 Nov 2026.** Yesterday I flagged six courses whose prices disagreed between the two course-detail tabs, and I wrote that Advanced Data Analytics – Hero Program *"is not version drift, it is a different product position — one of the two sheets has had a column shifted or a programme re-scoped."* **That reading was wrong.** The new workbook names the tabs `V7.0` and `V6.0`, and a full row-by-row diff shows the difference is a single coherent repricing.

A complete diff of all 25 priced rows between V6 and V7:

- **19 rows are identical.**
- **6 rows differ — and every single one is a price *reduction*.** Nothing went up.

| Course | V6 | V7 *(authoritative)* | Change |
|---|---|---|---|
| Advanced Software Testing | ₹60,000 → ₹48,000 | ₹50,000 → **₹45,000** | list −17% |
| Advanced Automation Testing | ₹60,000 → ₹48,000 | ₹50,000 → **₹45,000** | list −17% |
| Advanced Manual + Automation Master Program | ₹1,20,000 → ₹1,00,000 | ₹1,00,000 → **₹85,000** | list −17% |
| Advanced Data Science & ML Masterclass | ₹1,40,000 → ₹1,12,000 | ₹1,20,000 → **₹1,00,000** | list −14%, final −11% |
| **Advanced Data Analytics – Hero Program** | ₹90,000 → ₹72,000 / ₹63,000 / ₹45,000 | ₹50,000 → **₹45,000** | **list −44%** |
| Data Analytics with BI & Big Data Engineering Master Program | ₹1,10,000 → ₹88,000 | ₹1,00,000 → **₹85,000** | list −9%, final −3% |

**Use V7 for all six.** A uniform downward revision across exactly the six advanced and master programmes is a pricing decision, not a spreadsheet error — and the old `Min fees` floors [internal — removed] now sit *below* the new published prices, which is what you would expect after a reset.

**The Hero Program's −44% has a visible explanation.** The version history shows it was priced upward for years and then reset:

| Version | List | Final |
|---|---|---|
| V1 | ₹35,000 + ₹15,000 | ₹40,000 |
| V3 | — | ₹62,000 |
| V4 / V5 | — | ₹72,000 / ₹63,000 / ₹45,000 |
| V6 | ₹90,000 | ₹72,000 / ₹63,000 / ₹45,000 |
| **V7** | **₹50,000** | **₹45,000** |

V7's ₹45,000 is **exactly V4–V6's 50% tier.** So the deepest discount became the published price — the same move as publishing a floor, done deliberately. That is consistent with the other five reductions, and with ₹45,000 being the figure Sales was already closing at.

⚠ **One line of confirmation is still worth having**, because a 44% cut on the family whose fee page we build first is worth being sure about — but it is now a *confirmation*, not an investigation. Everything can load against V7 in the meantime.

### 1.2 "Min fees" must never reach the website

Sheet 2 carries a negotiation floor for several courses [figures internal — removed from this document]. These are **internal sales figures**. They must not appear in Sanity, in visible copy, in schema, in `llms.txt` or in any API response. Publishing a floor price destroys the discount's commercial value and invites every prospect to ask for it.

**Developer rule:** only the `displayPrice` and `listPrice` fields defined in §4 may be rendered. No other price field is public.

### 1.3 The "20% discounted" column header is not always 20%

The implied discount varies: 20% on most courses, but **10%** (Advanced Software Testing, Advanced Automation Testing, Advanced Data Analytics Hero), **15%** (both Master Programs) and **17%** (DS & ML Masterclass). Three courses carry two tiers (20% and 30%) and Big Data Engineering carries only a 30% tier.

**Do not render a computed "X% off" badge from these numbers** — it would contradict the column label and vary oddly between sibling courses. Render the two rupee figures and let the strike-through imply the saving.

### 1.4 There is no salary data in this workbook

Searched all nine sheets for `salary`, `LPA`, `CTC`, `package`, `stipend`, `per annum`, `pay scale` — **zero matches**.

Sheet 9 (`coursewise jobprofile`) contains **job profiles and skills/tools per course**, which is genuinely useful for the "Career roles" sections and the job-profile content, but not salary figures. Examples: Manual Software Testing → Manual Tester / QA Engineer / Functional Tester; Advanced Automation Testing → SDET / Automation Test Engineer / QA Automation.

**Consequence:** the 5 salary pages in [07-content-gap.md §A.3](07-content-gap.md) still require externally sourced figures (AmbitionBox / Glassdoor / Naukri Insights, each with the month cited). The sourcing rule there is unchanged.

### 1.5 ⚠ Something I missed on the first read — sheet 2 already contains a rebranding plan

Rows 31–38 of sheet 2 carry a block headed **"Flagship Programs"** that has no equivalent in sheet 1 and that I did not record when I first wrote this spec. It maps five existing programmes to new, outcome-named titles:

| Draft flagship name | Maps to (stated in the cell) |
|---|---|
| Course 01: **AI-Powered Software Testing** – Manual, API & Database Mastery | Advanced Software Testing Program |
| Course 02: **AI-Driven Test Automation** – Programming, Selenium & Framework Design Mastery | Advanced Automation Testing Program |
| Course 03: **Data Analytics Mastery** – Excel, Power BI, Tableau & DBMS Mastery | Advanced Data Analytics |
| Course 04: **Data Science & ML Mastery** – From Excel to AI/ML | Advanced Data Science and Machine Learning Master Program |
| Course 05: **AI-Driven Digital Marketing & Analytics** | *(no mapping stated)* |

**Why this matters more than a naming note.** [20-report-xlsx-findings.md §5.1](20-report-xlsx-findings.md) raised "sell outcome-named career programmes rather than 15–255-hour modules" as a **new strategic option** drawn from the competitor-gap sheet. It is not new — **CDPL has already drafted it**, in this workbook, and it has not shipped. That changes the recommendation from *"consider repositioning"* to *"the repositioning exists on paper; decide whether to launch it."*

**It also collides with three things in this cycle, which is why it needs a decision rather than a mention:**

1. **URLs.** Renaming a programme means either a new URL plus a 301, or keeping the slug and changing only the H1 and title. Keeping the slug is almost always right — the existing pages hold the internal links and whatever equity they have. **Do not create `/ai-powered-software-testing` alongside `/advance-software-testing`.** That is how the 272 dead `/web-development-course-in-{city}` URLs happened.
2. **Keyword mapping.** Three of these names lead with "AI", and the measured data says AI terms are **expensive**: `ai in software testing` 880 at KD 55%, `ai testing tools` 1,600 at KD 66%. Meanwhile the terms CDPL can actually win are the plain ones — `sdet course` 260 at **KD 18%**, `selenium course` 480 at 30%, `etl testing course` 260 at 23%. **An AI-led page title can cost rankings on the term that converts.** The resolution is ordinary: keep the searchable term in the `<title>` and the H1, and use the flagship name as the on-page programme branding — `Advanced Software Testing Course (AI-Powered) — Manual, API & Database` rather than dropping "Software Testing" from the title.
3. **Honesty.** "AI-Powered" and "AI-Driven" must describe something real in the curriculum. This is the same open question as the AI-in-testing hub ([data §3.6 q10](../data/method-and-data-gaps.md)): if the AI module does not exist yet, the name is a claim CDPL cannot substantiate, and it sits in the `<title>` of a commercial page.

**Recommendation:** treat the rebrand as a **separate decision from the pricing rollout** and do not let it delay the price load. Prices can go in against the current names today; titles can change later without touching the price data, because §4.1 keeps them in different fields. Added as question 17.

> **↻ Update, 25 Nov 2026 — V7 dropped it.** In the new workbook, `CourseDetails_V7.0_Sharable` **has the "Flagship Programs" header row but nothing under it.** The five named programmes exist only in `CourseDetails_V6.0`. So the rebrand was drafted in V6 and **not carried into V7** — which is weak but real evidence that it was shelved, or is still being thought about, rather than approved.
>
> That lowers the urgency but does not remove the question: an unshipped rebrand sitting in the authoritative file's predecessor is exactly the kind of thing that gets half-implemented later. **Worth one line from Management: shelved, or still coming?** The recommendation above is unchanged either way — names can change, URLs and title keywords should not.

### 1.6 ⚠ NEW P1 FINDING — 14 legacy course URLs are dead 404s

`Sheet5` of the new workbook is the **legacy catalogue**: 18 courses with course IDs (`Course 001`–`Course 018`), hours, old fees, certificates, topics, **tools covered**, a **course web page link** and a **Razorpay payment link** each.

Those web page links are the old flat URLs — `cinutedigital.com/manual-software-testing/`, not today's `/courses/software-testing-course/manual-testing-course`. **I tested all 18 live on 25 Nov 2026.** Result:

| Outcome | Count |
|---|---|
| ✅ 301s correctly to the current page | **4** |
| ❌ **Returns 404** | **14** |

The four that work: `/advanced-automation-testing/`, `/api-testing/`, `/java-programming/`, `/prompt-engineering-with-generativeai/`.

**The 14 that are dead include the most important pages CDPL ever had:**

| Dead legacy URL | Should 301 to |
|---|---|
| **`/manual-software-testing/`** — the flagship course | `/courses/software-testing-course/manual-testing-course` |
| **`/advanced-software-testing/`** | `/courses/software-testing-course/advance-software-testing` |
| **`/advanced-manual-and-automation-testing-master-program/`** — the Master Program | `/courses/software-testing-course/advance-manual-automation-testing` |
| `/database-management-system/` | `/courses/software-testing-course/dbms-course` |
| `/python-programming/` | `/courses/software-testing-course/python-course` |
| `/data-analysis-with-bi-big-data-engineering-master-program/` | `/courses/bi-courses/masters-in-data-engineering` |
| `/machine-learning-and-data-science-with-python/` | `/courses/ds-ml-courses/machine-learning-using-python` |
| `/deep-learning-nlp-and-generativeai/` | `/courses/ds-ml-courses/generative-ai-course` |
| `/advanced-data-science-and-machine-learning-masterclass/` | `/courses/ds-ml-courses/data-science-course` *(nearest)* |
| `/comprehensive-data-science-and-ai-master-program/` | `/courses/ds-ml-courses/ai-course` *(nearest)* |
| `/advanced-machine-learning-and-data-visualization/` | `/courses/ds-ml-courses/machine-learning-course` *(nearest)* |
| `/advanced-business-analyst/` | `/courses/bi-courses/data-analytics` *(nearest)* |
| `/big-data-engineering/` | `/courses/bi-courses/masters-in-data-engineering` *(nearest)* |
| `/turbocharged-data-science-course/` | `/courses/ds-ml-courses/data-science-course` *(nearest)* |

Full map with verified status codes: [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv).

**Why this matters, and why it is not just housekeeping.** These were not draft URLs. Each one had a **live payment link attached**, which means each was promoted, shared and paid against. Any backlink, printed brochure, old social post, WhatsApp forward or bookmark pointing at them now lands on a 404. Cycle 1 spent a sprint on redirect hygiene and Cycle 3 found 272 dead `/web-development-course-in-{city}` URLs — **this is the same class of loss, on CDPL's best pages, and it was invisible until this workbook named the old URLs.**

Fourteen 301s is a small, safe, one-release change. It is specified as ticket **C4-39** in [16-developer-requirements.md](16-developer-requirements.md).

⚠ **Separately, and for the business rather than the site: `Sheet5` contains 18 live-looking Razorpay payment links tied to the OLD prices** — Manual Testing at ₹25,000, API Testing at ₹10,000, Advanced Software Testing at ₹50,000 (₹35,000), the Master Program at ₹1,00,000 (₹70,000). If any of those links still resolve, someone could pay a superseded amount. **I have not opened or tested them** — testing a payment link is not something an audit should do. The links are in the workbook; please have Accounts or whoever owns the Razorpay account check which are still active and deactivate the stale ones. I have deliberately **not copied the payment URLs into this repository**, since they are commercial links and the docs may be shared.

### 1.7 A content asset nobody has used — 72 job profiles

`CourseWiseJobProfiles` gives, for 19 courses, the **job titles the course leads to** and the **skills and tools** behind each. 72 rows, extracted to [data/course-job-profiles-2026-11-25.csv](../data/course-job-profiles-2026-11-25.csv).

| Course | Job profiles listed |
|---|---|
| Advanced Manual + Automation Master Program | 8 |
| **ETL Testing & Development** | **6** |
| Advanced Software Testing | 5 |
| Each of 10 further courses | 4 |
| Manual Software Testing · Advanced Automation Testing | 3 each |

Examples of the detail available: *Manual Software Testing → Manual Tester (SDLC / Software Testing / Bug Reporting / JIRA), QA Engineer (TestRail / JIRA / Agile Process), Functional Tester (Test Case writing / Bug Reporting)*; *Advanced Automation Testing → SDET, Automation Test Engineer, QA Automation*.

**Three uses, all of which the measured keyword data supports:**

1. **"Career outcomes" blocks on every course page.** This is what a prospect wants after the fee and before the enquiry, and it is currently generic. Real job titles with real tool lists are also highly extractable for AI answers ([12-aeo-strategy.md](12-aeo-strategy.md)).
2. **The salary cluster finally has its role list.** The workbook still has **no salary figures** (§1.4 — searched all 13 sheets, zero matches), but it now gives the exact roles to source bands *for*: `software tester salary in india` 260/KD 23%, `sdet salary in india` 140/KD 21%, `qa engineer salary in india` 170/KD 16%, `data analyst salary in mumbai` 110/KD 23%.
3. **ETL Testing has six job profiles and no price.** That is the cheapest page upgrade in the set — 260 searches at KD 23%, Besant the only competitor targeting it, a 2,844-word syllabus already live, and now six named career outcomes to add. It needs one number (§2.1).

---

## 2. Price table — ready to load

From sheet 1, mapped to the live URLs verified in the 24 Nov crawl. `display_price` is the discounted figure to show; `list_price` is the strike-through.

| Live URL | List | **Show** | Hours | Weeks |
|---|---|---|---|---|
| `/courses/software-testing-course/manual-testing-course` | ₹30,000 | **₹24,000** | 50 | 8 |
| `/courses/software-testing-course/api-testing` | ₹13,000 | **₹10,400** | 15 | 2 |
| `/courses/software-testing-course/dbms-course` | ₹20,000 | **₹16,000** | 30 | 4 |
| `/courses/software-testing-course/java-course` | ₹20,000 | **₹16,000** | 30 | 4 |
| `/courses/software-testing-course/advance-software-testing` | ₹50,000 | **₹45,000** ⚠ | 95 | 14 |
| `/courses/software-testing-course/automation-testing-course` | ₹50,000 | **₹45,000** ⚠ | 85 | 12 |
| `/courses/software-testing-course/advance-manual-automation-testing` | ₹1,00,000 | **₹85,000** ⚠ | 180 | 26 |
| `/courses/software-testing-course/python-course` | ₹20,000 | **₹16,000** | 30 | 4 |
| `/courses/ds-ml-courses/machine-learning-using-python` | ₹30,000 | **₹24,000** | 45 | 7 |
| `/courses/ds-ml-courses/machine-learning-course` | ₹60,000 | **₹48,000** | 95 | 12 |
| `/courses/ds-ml-courses/data-visualization-in-r-programming` | ₹15,000 | **₹12,000** | 20 | 3 |
| `/courses/ds-ml-courses/generative-ai-course` | ₹40,000 | **₹32,000** | 55 | 8 |
| `/courses/ds-ml-courses/data-science-course` | ₹1,20,000 | **₹1,00,000** ⚠ | 200 | 30 |
| `/courses/ds-ml-courses/ai-course` | ₹1,80,000 | **₹1,44,000** | 255 | 36 |
| `/courses/bi-courses/data-analytics-python` | ₹15,000 | **₹12,000** | 20 | 2 |
| `/courses/bi-courses/data-analytics-and-visualization` | ₹20,000 | **₹16,000** | 20 | 3 |
| `/courses/bi-courses/power-bi-course` | ₹20,000 | **₹16,000** | 20 | 3 |
| `/courses/bi-courses/data-analytics-with-tableau` | ₹20,000 | **₹16,000** | 20 | 3 |
| `/courses/artificial-intelligence-courses/prompt-engineering-course` | ₹20,000 | **₹16,000** | 20 | 3 |
| `/courses/bi-courses/data-analytics` | ₹50,000 | **₹45,000** ⚠ | 110 | 16 |
| `/courses/bi-courses/masters-in-data-engineering` | ₹1,00,000 | **₹85,000** ⚠ | 160 | 23 |
| `/courses/digital-marketing-courses/ai-bootcamp` | ₹30,000 | **₹24,000** | 30 | 5 |
| `/courses/digital-marketing-courses/digital-marketing-course` | ₹60,000 | **₹48,000** | 80 | 12 |
| `/courses/digital-marketing-courses/ai-in-digital-marketing` | ₹60,000 | **₹48,000** | 80 | 12 |

⚠ = one of the six conflicts in §1.1. Also note three courses have a second 30% tier (DS & AI Master ₹1,26,000; both DM Master programs ₹42,000) and one has only a 30% tier (Big Data Engineering ₹42,000) — held in `all_discount_tiers` in the CSV, **not** for display.

### 2.2 The context that must appear with every price

The Excel does not just give a number — it gives the terms that make the number meaningful. **Each of these is a Sanity field, not prose to be retyped per page.**

| Context | Source in the Excel | How it appears on the page |
|---|---|---|
| **One-time payment** | Sheet 6 column header is explicit: *"Final price 20% discounted **(1 time payment)**"* | `₹24,000* — one-time payment`. This is the single most important qualifier: it explains *why* there is a discount and sets up the EMI alternative. Without it the discounted figure looks like the list price |
| **Hours** | "Hours" column (15–255) | "50 hours of training" |
| **Sessions** | "Sessions" column (8–128) | "25 sessions" |
| **Session length** | Family header rows: *"2 hours of session"* | "2 hours per session" |
| **Weekly commitment** | Family header rows: *"6 to 8 hours a week"* | "6–8 hours a week" |
| **Duration** | "Duration in Weeks" / "in Months" | "8 weeks (1.5 months)" |
| **Prerequisite** | "Difficulty Level - Pre-requisite" — Beginner · "Need Manual Testing Knowledge" · "Python knowledge is must" · "Need knowledge of Course 3" · "1 and 2" · "1,2 and 3" | "Beginner — no prior experience needed" or the stated prerequisite. The numeric ones ("1 and 2") refer to sibling courses and must be rewritten as course names |
| **Eligibility note** | "Eligibility Criteria" column, e.g. *"Participants should have prior knowledge of Manual Software Testing"* | Shown under "Who this is for" |
| **Certificates included** | "Certificates" column — often several, e.g. the Master Program lists 5 CDPL certificates + 2 AAA certificates | A list, not a sentence. This is a large part of what the fee buys |
| **Paid internship** | V7 Course 7 (Advanced Manual + Automation) certificates column: *"Assured Paid Internship for 3 months"*; V6 adds *"final price as it includes paid internship"*. ⚠ **And `Sheet5` names the host: *"Assured Internship at TESTRIQ"*** — on four separate programmes | **Call this out prominently on that programme.** It is the strongest single justification for ₹85,000 against local classroom rivals at ₹37,000–49,000, and the Competitor Gaps sheet records it as currently un-marketed. **See the note below on naming Testriq** |
| **ISTQB is extra** | Advanced Software Testing / Advanced Automation / Master Program certificates column: *"ISTQB Certification (with additional ISTQB fees)"* | Must be stated plainly: *"ISTQB exam fee is paid separately to ISTQB."* Omitting this is the kind of surprise that generates refund disputes |
| **Discount tiers** | 20% and 30% variants on four courses | See §2.3 |
| **GST** | ✅ **Confirmed by the user 24 Nov: inclusive.** Not stated in the workbook itself; the live FAQ's "+ GST" is superseded | `inclusive of GST` on every price — see §2.2a. An unlabelled price is the most common fee complaint in Indian EdTech, so this label is not optional |

> ### Naming the internship host — a real E-E-A-T opportunity, with one check
>
> V7 says *"Assured Paid Internship for 3 months"*. The legacy `Sheet5` says *"Assured Internship at **TESTRIQ**"*, on four programmes.
>
> **A named host is far stronger than an unnamed promise.** "Assured paid internship" from a training institute reads like marketing; "a 3-month paid internship at Testriq, a software testing services company" is a checkable fact — the kind an AI assistant will repeat and a parent will believe. It is also exactly the sort of corroborating, off-site-verifiable detail [13-geo-strategy.md](13-geo-strategy.md) argues CDPL is short of.
>
> ⚠ **Two things to confirm before it is published, though, and they matter:**
>
> 1. **Is it still true?** The Testriq naming appears only in the *legacy* sheet, not in V7. If the arrangement lapsed, publishing it is a non-defensible claim on a commercial page — the same category as the student counts.
> 2. **Disclose the relationship.** If Testriq and CDPL are related companies, saying "assured internship at Testriq" without that context reads as an external placement when it is an internal one. State it plainly — *"a 3-month paid internship at Testriq, our software-testing services partner"* — rather than letting a reader assume an arm's-length placement. Being straight about it costs nothing and protects the claim; being vague about it is the kind of thing that gets picked apart in a review.
>
> Added as question 18.

**Worked example — Manual Software Testing**

> **₹24,000\*** ~~₹30,000~~ · **inclusive of GST** · one-time payment · same fee online or classroom
> 50 hours · 25 sessions · 2 hours per session · 6–8 hours a week · 8 weeks
> Beginner — no prior experience needed
> Includes: Manual Software Testing — CDPL Certificate (50 hrs)
> \* Contact us to get the final price.

**Worked example — Advanced Manual and Automation Testing (Master Program)**

> **₹85,000\*** ~~₹1,00,000~~ · **inclusive of GST** · one-time payment · same fee online or classroom
> 180 hours · 92 sessions · 26 weeks (6.5 months)
> Beginner — no prior experience needed
> Includes: 5 CDPL certificates (Manual Testing 50 h, API Testing 15 h, MySQL 30 h, Python/Java/JavaScript 30 h, Selenium/Playwright 55 h) + Advanced Software Testing (AAA) + Advanced Automation Testing (AAA)
> **Includes an assured paid internship for 3 months**
> ISTQB certification available — exam fee paid separately to ISTQB
> \* Contact us to get the final price.

### 2.2a The GST label — exact wording and placement

Confirmed GST-inclusive (§0.1), so every price carries the label. Rules:

1. **Wording:** `inclusive of GST`. Not "incl. GST", not "GST included", not "all taxes included" — one phrase site-wide, so the entity is consistent for AI answers and so Sales, the site and the invoice agree.
2. **Placement:** on the same line as the price, after the struck-through list price, before "one-time payment", and before the mode line from §0.1a. The full sequence is:

   > **₹24,000\*** ~~₹30,000~~ · **inclusive of GST** · one-time payment · same fee online or classroom

   It must be **visible text**, never a tooltip or a footnote marker.
3. **It is not the disclaimer.** The asterisk and "Contact us to get the final price." stay exactly as specified in §4.3. The GST label states what the number *includes*; the disclaimer states that the number may *change*. Two different facts — do not merge them into one sentence.
4. **The struck-through list price carries the same treatment.** `~~₹30,000~~ ₹24,000 inclusive of GST` reads as both figures being GST-inclusive, which is what the Excel means. If the list prices are *not* GST-inclusive, that is a different spec and needs saying now.
5. **ISTQB stays outside it.** *"ISTQB exam fee is paid separately to ISTQB"* is not covered by "inclusive of GST" and must remain its own line on the three affected programmes. Same for any EMI interest or processing charge (C4-38).
6. **Schema:** `priceSpecification.valueAddedTaxIncluded: true` alongside `minPrice`. Do **not** emit a firm `Offer.price` while the page says "contact us for the final price" — §6 explains why.
7. **The fee FAQ answers it directly:** *"Is GST included in the fee?" → "Yes. The fee shown is inclusive of GST. The only cost paid separately is the ISTQB exam fee, where that certification applies."* That is an AEO answer block, 40 words, and no competitor in the set publishes its equivalent.

### 2.3 How to handle the two-tier discounts

Four courses carry both a 20% and a 30% figure; one carries only 30%.

| Course | 20% | 30% |
|---|---|---|
| Comprehensive Data Science & AI — Master Program | ₹1,44,000 | ₹1,26,000 |
| Digital Marketing With AI — BootCamp | ₹24,000 | ₹21,000 |
| Digital Marketing and Analytics — Master Program | ₹48,000 | ₹42,000 |
| Digital Marketing With AI — For Business Owners | ₹48,000 | ₹42,000 |
| Big Data Engineering | — | ₹42,000 *(only tier given)* |

**Recommendation: publish the 20% figure only** (the 30% where it is the sole tier), and hold the deeper tier as a sales lever behind the "contact us for the final price" disclaimer — which is exactly what that disclaimer is for. Publishing both invites every prospect to ask for the lower one, and a public two-tier price with no stated qualifying condition reads as arbitrary.

If Management wants the deeper tier public, it needs a **stated condition** ("early-bird, 15 days before batch start", "full-programme enrolment"). A discount with no condition is not a discount, it is the price.

⚠ The 50% tier on Advanced Data Analytics in sheet 2 (₹45,000) is **sales-only** and must not be published, same rule as "Min fees" (§1.2).

### 2.1 Coverage gaps

| Gap | Detail | Action |
|---|---|---|
| `/courses/software-testing-course/etl-testing` | **Still no price**, re-checked across all 13 sheets on 25 Nov. But `CourseList` **does** list "ETL Testing & Development" as a product, and `CourseWiseJobProfiles` gives it **6 job profiles** — more than any course except the Master Program. So the product is real and well-defined; only the fee is missing | Management: supply the fee. Until then, "Fee on request" |
| `/courses/software-testing-course/sdet-course` | ✅ **Effectively answered by the new workbook.** SDET appears in all 13 sheets **only as a job profile** — the career outcome of Advanced Automation Testing and of the Master Program. It is in no course list and no price table, in any version from V1 to V7 | **SDET is a role, not a course.** Rebuild the page as the career/role page for `sdet course` (260 searches at **KD 18%**, the lowest of any CDPL course term) that routes to the two programmes which actually lead there. No price needed — which removes this from the pricing blockers |
| "Course 7: Big Data Engineering" (80 h, ₹60,000 → ₹42,000) | **Priced in V7 but absent from `CourseList`** — so the authoritative price table and the authoritative product list disagree about whether it exists. `Sheet5` shows it *was* a standalone course (`Course 017`, ₹35,000) with its own page, now a 404 (§1.6). It has 4 job profiles | Management: decide. If sold → build the page and 301 `/big-data-engineering/` to it. If not → remove the V7 price row so the two sheets agree. `big data course` is 480 searches at KD 41% |
| Playwright | ✅ **Answered.** Across all 13 sheets Playwright appears only inside one certificate line: *"Web Automation Testing using Selenium WebDriver/Playwright — CDPL Certificate — 55 hrs"*, on Advanced Automation Testing and the Master Program | **Playwright is taught inside the 55-hour web-automation module, not as a standalone course.** So publish the comparison post (`playwright vs selenium`, 1,900 / KD 30%) and a Playwright *section* on the automation page — **not** a standalone Playwright course page. This closes question 11 in [data/method-and-data-gaps.md](../data/method-and-data-gaps.md) and changes Month-3 item 25 in [10-content-calendar-90-day.md](10-content-calendar-90-day.md) |

**So 24 of 26 live course pages can show a price today.** Currently 20 render some rupee figure, 6 render none — this table closes that gap and replaces whatever is currently hard-coded.

---

## 3. Named trainers — unblocks ticket C4-10

Ten named trainers, from sheet 2. **Consent and LinkedIn URLs still needed from Management** before publishing with `Person` schema.

| Trainer | Courses |
|---|---|
| Vaibhav Kakade | Manual Testing, API Testing, DBMS, Advanced Software Testing, Advanced Manual+Automation |
| Pooja Bombatkar | Manual Testing, API Testing, Advanced Software Testing, Advanced Manual+Automation |
| Teshoo Rai | Manual Testing, API Testing, Java, Advanced Software Testing, Automation Testing, Advanced Manual+Automation |
| Shoeb Shaikh | Manual Testing, API Testing, DBMS, Advanced Software Testing, Automation Testing, Advanced Manual+Automation, Python, ML Hero, R, GenAI, DS Masterclass, DS & AI Master, BI & Big Data Master |
| Esha Prakash | DBMS, ML Algorithms using Python |
| Cezzane Khan | Python, ML Hero, R, GenAI, DS Masterclass, DS & AI Master, Data Analytics (Python/Excel/Power BI/Tableau/Hero), BI & Big Data Master |
| Rehmat Shaikh | Python, ML using Python, ML Hero, R, GenAI, DS Masterclass, DS & AI Master, all Data Analytics, BI & Big Data Master |
| Ashish Shetty | Power BI, Tableau, Prompt Engineering, Advanced Data Analytics Hero |
| Khushbhu Mali *(Main Trainer)* | All 3 Digital Marketing courses |
| Aman Shaikh | All 3 Digital Marketing courses |

**Useful E-E-A-T connection:** `Vaibhav Kakade` and `Teshoo Rai` are already blog authors on the site (`/blog/author/vaibhav-kakade`, `/blog/author/teshoo-rai`). Link the trainer `Person` entity to the author page and vice versa — one person, one entity, two proof points. This also makes the duplicate-author cleanup in ticket C4-14 more valuable, since `vaibhav-kakade-2026` currently splits that entity.

---

## 4. Sanity schema — pricing

### 4.1 Per-course fields (extend the existing course document)

```ts
// pricing object on the course document
defineField({
  name: 'pricing',
  title: 'Pricing',
  type: 'object',
  fields: [
    { name: 'showPrice',    type: 'boolean', title: 'Show price on the page', initialValue: true },
    { name: 'listPrice',    type: 'number',  title: 'List price (₹) — shown struck through' },
    { name: 'displayPrice', type: 'number',  title: 'Price to display (₹) — the discounted figure',
      validation: Rule => Rule.custom((v, ctx) =>
        ctx.parent?.showPrice && !v ? 'Required when “Show price” is on' : true) },
    { name: 'priceNote',    type: 'string',  title: 'Short note beside the price (optional)',
      description: 'e.g. “one-time payment”. Keep under 40 characters.' },
    { name: 'emiAvailable', type: 'boolean', title: 'EMI available', initialValue: false },
    { name: 'emiTerms', type: 'string', title: 'EMI terms (provider, tenure, eligibility)',
      description: 'Required if EMI is on. The site currently shows "0-cost EMI*" with no terms at all.' },
    { name: 'paymentBasis', type: 'string', title: 'What the price applies to',
      initialValue: 'one-time payment' },
    { name: 'gstTreatment', type: 'string', title: 'GST',
      initialValue: 'inclusive',                       // confirmed 24 Nov 2026 — see §0.1
      options: { layout: 'radio', list: [
        { title: 'Inclusive of GST',  value: 'inclusive' },
        { title: 'Plus GST',          value: 'plus' } ] },
      validation: Rule => Rule.required(),
      description: 'Confirmed inclusive of GST (24 Nov 2026). Renders as "inclusive of GST" beside the price — see §2.2a. Change this only on written confirmation from Management.' },
    { name: 'disclaimerOverride', type: 'text', rows: 2,
      title: 'Override the global price disclaimer (leave empty to use the global one)' },
  ],
})
```

### 4.1b Course-fact fields the price depends on (§2.2)

These may already exist on the course document; if so, reuse them rather than duplicating. The point is that the price block renders **from data**, so the terms can never drift from the fee.

```ts
// alongside `pricing`
{ name: 'hours',            type: 'number', title: 'Total hours' },
{ name: 'sessions',         type: 'number', title: 'Number of sessions' },
{ name: 'sessionLength',    type: 'string', title: 'Session length', initialValue: '2 hours' },
{ name: 'weeklyCommitment', type: 'string', title: 'Weekly commitment', initialValue: '6–8 hours a week' },
{ name: 'durationWeeks',    type: 'string', title: 'Duration in weeks' },
{ name: 'durationMonths',   type: 'string', title: 'Duration in months' },
{ name: 'prerequisite',     type: 'string', title: 'Prerequisite / difficulty' },
{ name: 'eligibilityNote',  type: 'text',   rows: 2, title: 'Eligibility note' },
{ name: 'certificates',     type: 'array',  of: [{ type: 'string' }], title: 'Certificates included' },
{ name: 'includesInternship', type: 'boolean', title: 'Includes an assured paid internship',
  initialValue: false },
{ name: 'internshipTerms',  type: 'string', title: 'Internship terms (e.g. “3 months, paid, assured”)',
  hidden: ({ parent }) => !parent?.includesInternship },
{ name: 'externalExamNote', type: 'string', title: 'External exam note',
  description: 'e.g. “ISTQB exam fee is paid separately to ISTQB.”' },

// confirmed 24 Nov 2026 (§0.1a): the fee does not vary by delivery mode
{ name: 'modesOffered', type: 'array', title: 'Delivery modes offered',
  of: [{ type: 'string' }],
  options: { list: [
    { title: 'Live online', value: 'online' },
    { title: 'Classroom',   value: 'classroom' } ],
    layout: 'grid' },
  initialValue: ['online', 'classroom'],
  validation: Rule => Rule.required().min(1) },
{ name: 'priceVariesByMode', type: 'boolean', title: 'Does the fee differ by mode?',
  initialValue: false, readOnly: true,
  description: 'Confirmed false on 24 Nov 2026 — one fee covers online and classroom. '
             + 'Kept as a read-only flag so the renderer has something to branch on if that ever changes. '
             + 'If it does change, this becomes editable and `displayPrice` becomes a per-mode object — '
             + 'do not work around it by creating duplicate course documents.' },
```

All of these are populated in [data/course-pricing-trainers-2026-11-24.csv](../data/course-pricing-trainers-2026-11-24.csv) for the 25 courses.

**On `priceVariesByMode`.** There is a real temptation, when one fee covers both modes, to model nothing at all — just print the price. The reason to keep an explicit flag is that the *live site already contains the other model* (₹15,000 online / ₹18,000 classroom), so "one price for both" is a decision the code should state rather than merely assume. A renderer that simply never mentions mode will silently produce the wrong page the day Sales introduces an online discount. One read-only boolean and one `modesOffered` array cost nothing now and make that change a config edit rather than a refactor.

### 4.2 Global singleton `pricingSettings`

```ts
{
  name: 'pricingSettings', type: 'document', title: 'Pricing settings',   // singleton
  fields: [
    { name: 'disclaimer', type: 'text', rows: 2, title: 'Price disclaimer',
      initialValue: 'Contact us to get the final price.' },
    { name: 'disclaimerMarker', type: 'string', title: 'Marker shown next to the price',
      initialValue: '*' },
    { name: 'currency', type: 'string', initialValue: 'INR', readOnly: true },
  ]
}
```

**Why a global default with a per-course override:** 24 courses share one disclaimer. Editing it in 24 places guarantees drift — which is the exact failure mode behind the five contradictory student counts in [06-onpage-audit.md §3](06-onpage-audit.md).

### 4.3 Rendering rules

1. Render as `₹24,000*` with `₹30,000` struck through beside it, then **`inclusive of GST`** from `gstTreatment`, then `paymentBasis`, then the mode line from §0.1a. Marker from `disclaimerMarker`. Full wording and placement rules in §2.2a.
2. **The disclaimer must be visible text on the page**, immediately below the price block — not a tooltip and not hover-only. Tooltip-only text is invisible to crawlers and to AI retrievers, which is the whole point of publishing a price (see [12-aeo-strategy.md](12-aeo-strategy.md) and [13-geo-strategy.md §3.2](13-geo-strategy.md)).
3. Accessibility: the marker gets `aria-describedby` pointing at the disclaimer's `id`, and the marker itself is `aria-hidden` so screen readers hear the price then the disclaimer, not "asterisk".
4. Format Indian-style with `Intl.NumberFormat('en-IN')` → `₹1,00,000`, not `₹100,000`.
5. If `showPrice` is false, render the fee section as "Fee on request" + the enquiry form. **Never** render ₹0, "N/A" or an empty row.
6. The same `displayPrice` must drive the visible price, the schema (§6) and any fees page — one value, one source.
7. `gstTreatment` must render on **every** surface that shows a price: course page, the BI fees page, city pages, the batch table and the schema (`valueAddedTaxIncluded`). A price shown anywhere without its GST label is a defect, not a styling choice.

### 4.4 Suggested disclaimer wording

The user's wording, kept as the Sanity default:

> **Contact us to get the final price.**

If Management wants something fuller, this stays honest and still reads well — and it answers the question a prospect actually has:

> *Prices shown are current discounted fees for a one-time payment. Final payable amount depends on the batch, mode and any applicable concession — **contact us to get the final price**.*

⚠ **Do not** write "limited time offer", "offer ends soon" or a countdown unless there is a real, dated deadline. A permanent "limited time" discount is a dark pattern, and it is the same class of unverifiable claim that §6.3 is already cleaning up.

---

## 5. Sanity schema — batches

Two document types, so a batch can belong to one course, several courses, or a named group (crash courses, bootcamps).

### 5.1 `batchGroup` — a named set of courses that share batches

```ts
{
  name: 'batchGroup', type: 'document', title: 'Batch group',
  fields: [
    { name: 'title', type: 'string', title: 'Group name',
      description: 'e.g. “Crash Courses (20 hr)”, “Weekend Bootcamp”, “Short-Term Data Analytics”' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'label', type: 'string', title: 'Label shown on the course page',
      description: 'e.g. “Common crash-course batch”' },
    { name: 'courses', type: 'array', title: 'Courses in this group',
      of: [{ type: 'reference', to: [{ type: 'course' }] }],
      validation: Rule => Rule.min(1) },
  ]
}
```

**Starting group, from sheet 6 (`short term courses`)** — four 20-hour / 3-week courses that naturally share a batch calendar:

| Group | Courses |
|---|---|
| **Crash Courses (20 hr)** | Advanced Excel for Data Analytics, Data Analytics with Power BI, Data Analytics with Tableau, Prompt Engineering with Gen AI |

The workbook also references *"Data Science Bootcamp / Data Science Crash Course / Turbocharged Data Science"*, which suggests a second group once those are productised.

### 5.2 `batch` — one concrete batch

```ts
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
        { title: 'Open',          value: 'open' },
        { title: 'Filling fast',  value: 'filling' },
        { title: 'Closed',        value: 'closed' } ] } },

    // ---- the conditional part ----
    { name: 'appliesToType', type: 'string', title: 'This batch is for',
      validation: Rule => Rule.required(), initialValue: 'courses',
      options: { list: [
        { title: 'Specific course(s)', value: 'courses' },
        { title: 'A batch group',      value: 'group' } ],
        layout: 'radio' } },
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
  preview: { select: { date: 'startDate', mode: 'mode' } },
  orderings: [{ title: 'Start date', name: 'startAsc', by: [{ field: 'startDate', direction: 'asc' }] }],
}
```

`appliesToType` as a radio with `hidden` on the two branches is what makes it genuinely conditional in the Studio — an editor sees either a course picker or a group picker, never both.

### 5.3 Resolution logic on a course page

```
upcomingBatches(course, today, limit = 3):
  perCourse = batches where appliesToType == 'courses'
                        and course ∈ batch.courses
  viaGroup  = batches where appliesToType == 'group'
                        and course ∈ batch.group.courses
  all = (perCourse ∪ viaGroup)
          filter startDate >= today
          filter status != 'closed'
          sort by startDate asc
  return all.slice(0, limit)
```

GROQ sketch:

```groq
*[_type == "batch"
  && startDate >= $today
  && status != "closed"
  && (
    (appliesToType == "courses" && $courseId in courses[]._ref) ||
    (appliesToType == "group"   && group._ref in *[_type=="batchGroup" && $courseId in courses[]._ref]._id)
  )
] | order(startDate asc) [0...3] {
  startDate, endDate, mode, days, timeFrom, timeTo, note, status,
  "groupLabel": group->label
}
```

**Display rules**

1. A per-course batch shows no group label. A group batch shows `groupLabel` (e.g. "Common crash-course batch") so the table is honest about what it is.
2. Past batches disappear automatically — `startDate >= today` in the query, **not** a manual `status` flip. The batch table going stale is the single most likely failure mode here.
3. Show at least 2 upcoming batches where they exist; `limit` of 3 is a sensible default.
4. **Fallback when there is no upcoming batch:** render "New batches start every month — request the next dates" plus the enquiry form. **Never an empty table** and never a fabricated date.
5. Render as crawlable visible text in a `<table>`, not inside an accordion — Google and AI retrievers must see it (see [12-aeo-strategy.md §4.2](12-aeo-strategy.md)).
6. Dates in IST. Format `Sat, 7 Dec 2026`.
7. Cache/revalidate: batches change weekly at most, but a stale date is worse than a slow page — revalidate the course route on batch publish via the existing Sanity webhook (Cycle 2 BLG-006).

---

## 6. Schema.org — and one consistency trap

### 6.1 The trap

If the page says *"contact us to get the final price"*, then emitting `Offer.price: 24000` as a firm price **contradicts the visible page**. That is exactly the schema-vs-visible mismatch flagged on `/contact-us` in [05-technical-seo-audit.md §C.5](05-technical-seo-audit.md), and it is a structured-data policy problem, not a nitpick.

**Correct approach:** express the shown figure as a *minimum / indicative* price via `priceSpecification`, which is honest about there being a final amount to agree.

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
    {
      "@type": "CourseInstance",
      "courseMode": "Onsite",
      "courseSchedule": {
        "@type": "Schedule",
        "startDate": "2026-12-07",
        "endDate": "2027-02-01",
        "repeatFrequency": "Weekly",
        "byDay": ["Saturday", "Sunday"]
      },
      "location": { "@type": "Place", "name": "CDPL Mira Road Campus" }
    },
    {
      "@type": "CourseInstance",
      "courseMode": "Online",
      "courseSchedule": {
        "@type": "Schedule",
        "startDate": "2026-12-14",
        "endDate": "2027-02-08",
        "repeatFrequency": "Weekly",
        "byDay": ["Monday", "Wednesday", "Friday"]
      }
    }
  ]
}
```

**Note the shape.** `offers` sits once on the `Course`, not on each instance — that is the correct expression of "one fee covers both modes" (§0.1a). The two instances differ only in mode, schedule and whether they carry a `location`. If `offers` were repeated per instance, a crawler would reasonably read it as mode- or batch-specific pricing, which is no longer what CDPL does.

### 6.2 Rules

| Do | Don't |
|---|---|
| `priceSpecification.minPrice` = `displayPrice` | A firm `Offer.price` while the page says "contact us for the final price" |
| **One `offers` object on the `Course`**, since the fee does not vary by mode (§0.1a) | An `offers` on each `CourseInstance`, which implies the price varies per batch or per mode |
| `valueAddedTaxIncluded: true` on the `priceSpecification` (§0.1) | Leaving tax treatment unstated while the page says "inclusive of GST" |
| Omit `offers` entirely when `showPrice` is false | `price: 0`, `price: null` or a placeholder |
| One `CourseInstance` per **future** batch, from the same data as the visible table | Invented or past dates |
| `courseMode`: `Onsite` (classroom), `Online`, `Blended` (hybrid) | — |
| `timeRequired` from the Excel hours (`PT50H`) | Guessed durations |
| `location` only on classroom/hybrid instances | A Mira Road `location` on a live-online batch |
| Keep `Course` + `CourseInstance` + `FAQPage` | Adding `AggregateRating` back (ticket C4-02 removes it from 47 pages) |

---

## 7. Developer tickets

Appends to [16-developer-requirements.md](16-developer-requirements.md). C4-09 and C4-10 there are now **unblocked in part** by this document.

| ID | Task | Priority | Effort | Depends on |
|---|---|---|---|---|
| **C4-27** | Add the `pricing` object to the course schema + the `pricingSettings` singleton (§4.1–4.2) | **P1** | S | — |
| **C4-28** | Load the §2 price table into Sanity for 24 courses; remove every hard-coded rupee figure from `src/`. **GST unblocked (§0.1)** — load the 19 unconflicted courses now, hold the 6 in §1.1 | **P1** | M | C4-27 |
| **C4-29** | Render price + strike-through + marker + **visible** disclaimer, Indian number formatting, a11y wiring (§4.3) | **P1** | M | C4-27 |
| **C4-30** | Create `batchGroup` and `batch` document types with the conditional `appliesToType` branch (§5.1–5.2) | **P1** | M | — |
| **C4-31** | Implement `upcomingBatches` resolution + the visible batch table + the no-batch fallback (§5.3) | **P1** | M | C4-30 |
| **C4-32** | Seed the "Crash Courses (20 hr)" group with the 4 short-term courses (§5.1) | **P1** | S | C4-30 |
| **C4-33** | Emit `priceSpecification.minPrice` and per-batch `CourseInstance.courseSchedule` from the same Sanity data (§6) | **P1** | M | C4-28, C4-31 |
| **C4-34** | Named trainers from §3 as `Person` with LinkedIn `sameAs`; link trainer ↔ blog-author entity for Vaibhav Kakade and Teshoo Rai | **P1** | M | Consent + LinkedIn URLs |
| **C4-35** | Surface price (with its GST label) and next batch on the 30 city pages and the **BI fees page** from the same source | **P1** | S | C4-28, C4-31 |
| **C4-36** | **Remove the superseded live prices in the same release as C4-28.** Two parts: **(a)** the FAQ answer on `/courses/software-testing-course/manual-testing-course` — *"Online: ₹15,000 + GST. Classroom: ₹18,000 + GST"* — is wrong on the figure, the tax treatment **and the mode split** (§0.1, §0.1a), so it is a **copy rewrite, not a find-and-replace**: the new answer states one GST-inclusive fee for both modes. Suggested wording below. **(b)** the ₹19,999 / ₹29,999 JSON-LD values on the 30 city pages | **P0** | S | C4-28 |
| **C4-37** | Render the §2.2 context block (one-time payment, hours, sessions, duration, prerequisite, certificates, internship, external-exam note) **and the `inclusive of GST` label per §2.2a** from the §4.1b fields | **P1** | M | C4-27, C4-29 |
| **C4-38** | Add visible EMI terms wherever "0-cost EMI*" appears — or remove the asterisk | **P1** | S | C4-27 |
| **C4-39** | **301 the 14 dead legacy course URLs** in [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv) to their mapped targets (§1.6). Four others already redirect correctly and must not be touched | **P1** | **S** | **none** |

### C4-36(a) — replacement FAQ copy

The live answer prices the two modes apart. The new one must not, because they are not priced apart any more (§0.1a). Suggested replacement, written answer-first so it works as an AEO block:

> **How much does the Manual Software Testing course cost?**
>
> The fee is **₹24,000, inclusive of GST**, as a one-time payment. It is the **same whether you attend online or at the Mira Road campus** — the syllabus, the 50 hours across 25 sessions, and the certificate are identical. EMI options are available. *Contact us to get the final price.*

Three things that answer deliberately does: it leads with the figure, it states the tax treatment, and it kills the mode question in one sentence. Two things it must **not** acquire later: a percentage-off badge (the discount varies by course, §4.3) and a "limited time" line without a real deadline.

If the Pay-After-Placement line currently in that FAQ is still a live offer, keep it as a **separate** answer with its own eligibility terms — it should not be folded into a fee answer, and an unexplained "Pay After Placement available for eligible candidates" is the same unterms'd-asterisk problem as C4-38.

### Acceptance criteria

1. All 24 priced course pages render `₹{displayPrice}*` with `₹{listPrice}` struck through, **`inclusive of GST`**, the payment basis, the mode line, and a **visible** disclaimer below it.
2. `grep -rE "₹|Rs\.?\s?[0-9]|INR\s?[0-9]" src/` returns no hard-coded course price.
3. No "Min fees" value appears anywhere in Sanity, the rendered HTML, the schema or `llms.txt`.
4. `/courses/software-testing-course/etl-testing` and `.../sdet-course` either show a confirmed price or render "Fee on request" — never an empty or zero price.
5. Each course page shows ≥2 upcoming batches where they exist; the four crash courses inherit the group batches with the group label shown.
6. A batch whose `startDate` has passed disappears with no editor action.
7. A course with no upcoming batch renders the fallback copy and the form, not an empty table.
8. `priceSpecification.minPrice` matches the visible `displayPrice` on every page, carries `valueAddedTaxIncluded: true`, and no firm `Offer.price` is emitted while the disclaimer is shown.
9. **`offers` appears once per `Course`, never on a `CourseInstance`** — the fee does not vary by mode or batch (§6.2).
10. **No page states, in copy or in schema, a different fee for online than for classroom.** `grep -riE "online.{0,40}₹|classroom.{0,40}₹" src/` returns nothing that implies two prices.
11. The rewritten Manual Testing FAQ states one GST-inclusive fee covering both modes, and the string `+ GST` appears nowhere in `src/`.
9. `CourseInstance.courseSchedule` entries match the visible batch table exactly, and contain no past dates.
10. Prices and batch dates are editable in Sanity with no deploy.

---

## 8. Still needed from Management

| # | Question | Blocks |
|---|---|---|
| 1 | **Confirm the six conflicting prices in §1.1** — is sheet 1 (v7 sharable) authoritative? | C4-28 |
| 2 | **ETL Testing fee** — the one genuinely missing number. The product is in `CourseList` and has 6 job profiles; only the price is absent | The ETL page's fee section |
| ~~3~~ | ~~Is SDET a sellable course?~~ | ✅ **ANSWERED by the new workbook (§2.1).** SDET appears in all 13 sheets only as a **job profile**. It is a role, not a course — rebuild the page as a role page, no price needed |
| 4 | Is "Big Data Engineering" sold separately? **V7 prices it (₹60,000 → ₹42,000) but `CourseList` omits it** — the two authoritative sheets disagree | Page decision + a 301 for `/big-data-engineering/` |
| 5 | Should the 30% tiers be public, or sales-only? | C4-29 |
| 6 | **Real batch dates** for at least the next two batches per course or group | C4-31 |
| 7 | Trainer consent + LinkedIn URLs for the 10 names in §3 | C4-34 |
| 8 | Final disclaimer wording — the user's short version, or the fuller §4.4 variant? | C4-29 |
| 9 | Is EMI genuinely available, and through whom? | C4-27 |
| 10 | Are the old city-page schema prices (₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000) now superseded by this table? | C4-26, C4-35 |
| ~~11~~ | ~~**Are the Excel prices inclusive of GST or plus GST?**~~ | ✅ **ANSWERED 24 Nov — inclusive.** C4-28 and C4-37 unblocked. See §0.1 and §2.2a |
| 12 | Publish the 20% tier only, or make the 30% tier public with a stated qualifying condition? (§2.3) | C4-29 |
| 13 | EMI terms — provider, tenure, eligibility, any processing fee | C4-38 |
| ~~14~~ | ~~Are the online and classroom modes priced differently?~~ | ✅ **ANSWERED 24 Nov — same price for both.** One `displayPrice` per course, `offers` once on the `Course`, and the mode split in the live FAQ is rewritten rather than renumbered. See §0.1a, §6.2, C4-36(a) |
| **17** | The **"Flagship Programs" rebrand** is drafted in V6 and **absent from V7** (§1.5). Shelved, or still coming? | §1.5 — **decide separately from pricing** |
| **18** | **New, from `Sheet5` (§2.2):** the legacy sheet names the internship host as **Testriq**. Is that arrangement still live, and may we name it? If Testriq and CDPL are related companies, we will say so plainly rather than let it read as an external placement | The internship claim on 4 programmes — a strong proof point, or a non-defensible claim |
| **19** | **New (§1.6):** 18 **Razorpay payment links** in `Sheet5` are tied to superseded prices. Which are still active? | Not an SEO item — a commercial risk for Accounts to close |
| **16** | **New, raised by the same-price answer:** is the *delivery* equivalent too — same hours, sessions, trainer and certificate in both modes? If the classroom batch includes anything extra (lab access, in-person mocks), name it | §0.1a copy — equal price with unequal content is a complaint waiting to happen |
| **15** | **New:** anyone quoted the old ₹15,000 + GST recently was quoted ~₹17,700 all-in against the new ₹24,000. Does Sales need a grandfathering line before the release? | C4-36 release timing — **a Sales question, not an SEO one** |

**Question 10 is now answered in principle** by the decision in §0.2: the Excel supersedes the live figures, so those city-page schema prices come out (ticket C4-36). It still needs a one-line confirmation that no other system depends on them.

### What is left before prices can ship

| Item | Status |
|---|---|
| GST treatment | ✅ **Answered — inclusive** |
| Price source | ✅ Settled — `CourseDetails_V7.0_Sharable` |
| Context fields | ✅ Specified (§2.2, §4.1b) |
| Disclaimer + asterisk UX | ✅ Specified (§4.3, §4.4) |
| ~~The six price conflicts~~ | ✅ **RESOLVED 25 Nov (§1.1)** — they were V6 vs V7, and V7 is a single coherent price reduction on six programmes. 19 of 25 rows were identical all along. One courtesy confirmation on the Hero Program's −44% is still worth having, but nothing waits on it |
| SDET price | ✅ **Not needed (§2.1)** — SDET is a job profile, not a course |
| Playwright as a course | ✅ **Answered (§2.1)** — taught inside the 55-hour automation module |
| 30% tier: publish or hold? (q12) | ⏳ Decision — recommendation is hold, behind the disclaimer |
| ETL Testing and SDET have no price at all | ⏳ Needed, or those two pages render "Fee on request" |
| EMI terms (q13) | ⏳ Needed, or the existing "0-cost EMI\*" asterisk must come down (C4-38) |
| Online vs classroom pricing (q14) | ✅ **Answered — same price for both.** Schema shape settled: one `displayPrice`, one `offers` per `Course` |
| Delivery equivalence across modes (q16) | ⏳ A copy check, not a blocker — confirm before publishing "identical" |

**The schema is now fully specified and the rollout is no longer blocked.** C4-27, C4-29, C4-30, C4-31, C4-32 and C4-36 can all start today. C4-28 can load the **19 unconflicted courses** immediately and hold the six in §1.1. Only two course pages (ETL Testing, SDET) have no price to load at all, and they render "Fee on request" until one arrives.

**Two answers, two days of ambiguity removed.** GST-inclusive settled *what* the number means; one-price-per-course settled *how many* numbers there are. Between them they fixed the field shape (`gstTreatment` defaulted and required, `priceVariesByMode` false, one `displayPrice`), the schema shape (`offers` on the `Course`, `valueAddedTaxIncluded: true`) and the copy shape (C4-36 is a rewrite, not a renumber). What remains is data entry and four narrow confirmations.
