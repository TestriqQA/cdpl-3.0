# 4 — Competitor Keyword and Content Gap Analysis

**Date:** 24 November 2026
**Method:** 7,386 competitor URLs classified by slug pattern; CDPL's 217 URLs classified identically. A competitor slug is treated as evidence that the competitor is *targeting* that query — which is verifiable — **not** as evidence that they rank for it, which would need Semrush/Ahrefs.
**Search volume and keyword difficulty: ✅ SUPPLIED 24 Nov 2026** for 150 keywords — see [08-keyword-research-mapping.md](08-keyword-research-mapping.md) and [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv). **Ranking positions: still NEEDS DATA** (no GSC, no rank tracker). The gap ratings below were set on intent, business relevance and competitive weakness *before* volumes arrived; they are kept as written so the shift is auditable, and the three places the data changed them are flagged inline with **↻ REVISED ON DATA**.

> **Summary of what the volumes did to this document.** Two gaps got bigger: the **interview-question format gap (§2.1)** is now the top-ranked opportunity in the whole cycle — 29,250 combined volume at median KD 26% — and the **B2B gap (§5)** holds `faculty development programme` at **1,600 / KD 15%**, the best commercial ratio measured. One gap got smaller: **fee pages (§2.3)** have far less volume than competitor slug evidence implied, except for Power BI. The ordering in [08 §10](08-keyword-research-mapping.md) is the current authority.

## 1. How to read this document

Each gap is rated on three axes:

- **Intent value** — how close the searcher is to enrolling (transactional > commercial > informational).
- **Winnability** — INFERRED from the competitive evidence in §2 and §3: how weak the incumbents' pages are and whether CDPL has an existing asset to build on.
- **Product fit** — whether CDPL actually sells the thing. A gap with no product behind it is not an opportunity; it is the mistake that created 272 dead `/web-development-course-in-{city}` URLs.

## 2. Format gaps — the big three

These are not individual keywords; they are whole URL formats that every competitor publishes and CDPL does not.

### 2.1 Interview-question pages — CDPL 2, competitors up to 90

**Verified competitor targeting** (sample of exact live slugs):

| Competitor | Example slugs |
|---|---|
| Besant | `/top-50-selenium-interview-questions-and-answers`, `/software-testing-interview-questions`, **`/etl-testing-interview-questions-and-answers`**, `/performance-testing-interview-questions-and-answers`, `/selenium-with-python-interview-questions-and-answers`, `/sql-interview-questions-and-answers`, `/core-java-interview-questions-and-answers`, `/python-interview-questions-answers` |
| Naresh IT | `/blogs/top-50-interview-questions-in-selenium`, `/blogs/top-100-python-interview-questions-you-must-prepare`, `/blogs/top-40-core-java-interview-questions-you-must-prepare` |
| Rahul Shetty | `/interview-questions` hub + `/interview-questions/{api-testing, selenium, sql, java-programming, python-programming, playwright-javascript-typescript, playwright-python-pytest, coding-logic, behavioral-interview-questions, gen-ai-agents, testing-ai-systems}` |
| TryCatch | `/full-stack-developer-interview-questions-for-freshers/`, `/data-science-interview-questions-for-freshers/`, `/data-analyst-interview-questions-for-freshers/` |

**CDPL has exactly two:** `/blog/manual-testing-interview-questions` and `/blog/python-interview-preparation-questions-tips-and-study-plan`.

| Axis | Assessment |
|---|---|
| Intent value | High. An interview-prep searcher is a working or job-seeking tester — the exact audience for an upskilling course |
| Winnability | **High.** Besant's and Naresh IT's pages are thin list posts; RSA's are client-rendered and return 11 words of HTML. A 1,500-word, answer-first, server-rendered page with real code examples outranks a 40-item list — INFERRED from the page-anatomy evidence in §2 |
| Product fit | **Exact.** Every subject maps to a live CDPL course page |

**Highest-value targets, because CDPL already owns the matching course page:** Selenium, API testing/Postman, **ETL testing** (Besant is the only competitor targeting it and CDPL has a 2,844-word course page), SQL/MySQL, manual testing scenarios, Java for testers, Python for testers, SDET, Playwright, ISTQB.

> **↻ REVISED ON DATA — this is now the cycle's rank-1 opportunity.** The volumes confirm the gap is larger than the slug count suggested: **29,250 combined searches at median KD 26%**, with 13 of 13 keywords measurable.
>
> | Keyword | Volume | KD |
> |---|---|---|
> | manual testing interview questions | **6,600** | **16%** |
> | power bi interview questions | **6,600** | **23%** |
> | selenium interview questions | **3,600** | 26% |
> | api testing interview questions | **3,600** | 27% |
> | playwright interview questions | **2,900** | **10%** |
> | java selenium interview questions | 1,900 | n/a |
> | software testing interview questions | 1,300 | 17% |
> | etl testing interview questions | 1,000 | 17% |
> | sdet interview questions | 480 | 27% |
> | data analyst interview questions for freshers | 390 | 29% |
> | sql interview questions for testers | 260 | 26% |
> | istqb sample questions | 170 | 25% |
> | python interview questions for testers | 30 | n/a |
>
> Two of these — **Power BI (6,600)** and **Playwright (2,900 at KD 10%)** — were missing from the original target list above and are the first two to build. CDPL's one existing post, `/blog/manual-testing-interview-questions`, already sits on the biggest keyword in the set and should be audited before anything new is written: it may need rebuilding, not replacing.

### 2.2 Salary and career-outcome pages — CDPL 0, Naresh IT 34

**Verified competitor targeting:** `/blogs/what-is-salary-of-data-scientist-in-india-per-month-for-freshers`, `/blogs/what-is-the-starting-salary-of-a-data-scientist-in-india`, `/blogs/full-stack-python-developer-salary-in-india`, **`/blogs/full-stack-tester-salary-in-india`**, `/blogs/role-career-opportunities-and-salary-of-full-stack-java-developer`, `/blogs/devops-vs-developer-salary-india-2025`; Besant `/full-stack-developer-salary-in-india-for-freshers-and-experienced`.

**CDPL has zero.** Salary data exists only *inside* course pages ("Career & Salary Outcomes" sections), where it cannot rank for "software tester salary in Mumbai".

| Axis | Assessment |
|---|---|
| Intent value | Medium-high. Salary research is the standard precursor to course research, and it is the query most likely to be answered by an AI assistant — which makes it a GEO asset as well as an SEO one |
| Winnability | **High**, with one condition: figures must carry a named source and date (AmbitionBox / Glassdoor / Naukri Insights, month cited). Competitors publish unsourced numbers; a sourced page is both more citable and more defensible |
| Product fit | Good — each page routes to the relevant course |

**Targets:** software tester salary India/Mumbai (fresher → 5 years), automation tester / SDET salary, data analyst salary Mumbai, Power BI developer salary, data scientist salary India, full-stack developer salary (after §9 launches).

⚠ **Constraint:** do not publish a salary figure CDPL cannot attribute. An unsourced salary table is exactly the class of non-defensible claim Cycles 1–2 spent a sprint removing.

### 2.3 Course-fee pages — CDPL 0, and CDPL's own titles promise fees

Cycle 3 VERIFIED that the SERP for "full stack developer course fees in india" is owned by **third-party blog posts quoting ranges** (Codegnan, Scaler, WsCube, Awdiz, DeveLearn) rather than by institutes, and that "data science course in Mumbai fees" and "software testing course in Mumbai fees" surface in PAA and related searches.

The field is open because institutes are afraid to publish fees. **CDPL is not half-way there, as I first wrote — it is at the start:** only **1 of 26** course pages states a fee (inside an FAQ), and city-page fees exist **only in JSON-LD** ([20 §1](20-report-xlsx-findings.md)). There is **no fees page**, and `/software-testing-course-in-mumbai` carries the title *"Software Testing Course in Mumbai - Fees & Placement"* and a meta description promising *"Get fees, batch dates, syllabus"* while showing no batch dates at all (§6).

| Axis | Assessment |
|---|---|
| Intent value | **Highest in this document.** Someone searching fees is costing out enrolment |
| Winnability | **High** — no institute competitor in the set publishes a fees page |
| Product fit | Exact, and partially built already |

**Targets (as originally written):** one fee-transparency page per family (5 pages): software testing, data science, data analytics/BI, digital marketing, and full stack on launch. Each states a real range, what is included, EMI availability, the refund policy link, and a "fee quote in 24 hours" form. Never "starts at lowest price" — the placeholder text Cycle 3 found on city pages.

> **↻ REVISED ON DATA — five fee pages become one.** The competitor slug evidence was right that the field is open; it was wrong about the size of it.
>
> | Keyword | Volume | KD |
> |---|---|---|
> | **power bi course fees** | **1,600** | **11%** |
> | istqb certification cost in india | **590** | 34% |
> | full stack developer course fees | **590** | n/a |
> | digital marketing course fees in mumbai | 390 | 51% |
> | data science course fees in mumbai | 110 | 53% |
> | automation testing course fees | 50 | n/a |
> | manual testing course fees · qa course fees · software testing course fees in mumbai · data analytics course fees in mumbai · full stack developer course fees in mumbai | **20 each** | n/a |
> | software testing course fees in india | n/a | n/a |
>
> **Revised plan:** build **one** fee page, for BI/Power BI (1,600 at KD 11% — a genuinely strong keyword). Put the ISTQB cost answer on `/istqb-registration` (590). Make every other family's fee a **section on the course page**, carrying the Excel price, the asterisk and the visible disclaimer from [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md).
>
> **The intent argument survives intact and is the reason to still do this.** A 20-volume fee searcher is nearly ready to enrol, and `/software-testing-course-in-mumbai` still carries the title *"Fees & Placement"* while showing no fee. Fee transparency remains a conversion and trust fix of the first order — it is just not a traffic programme, and it does not warrant five thin pages competing with the course pages they sit under.

## 3. Topic gaps

### 3.1 AI-in-testing — the one place a specialist competitor is exposed

**Verified:** Rahul Shetty Academy is the only competitor with a developed AI-testing cluster — `/generative-ai-agents-qa-automation`, `/agentic-ai-multi-agent-workflows`, `/rag-llm-ai-test-automation`, `/machine-learning-ai-model-testing`, `/istqb-ai-testing-ct-ai-certification`, `/istqb-genai-testing-ct-genai-certification`, `/ai-testing-learning-path`, plus `/interview-questions/{gen-ai-agents, testing-ai-systems}`. Naresh IT has fragments (`/blogs/ai-tools-transforming-software-testing`). TryCatch applies AI framing to full-stack products, not testing.

**Why this is CDPL's opening:** RSA's pages return 10–11 words of HTML. CDPL has a stated ISTQB training-partner relationship (making CT-AI and CT-GenAI coverage legitimate rather than opportunistic), a Generative AI course, a Prompt Engineering course, and ten testing course pages. The intersection — *AI for testers* — is a product CDPL can credibly assemble from assets it already has.

**Priority: P1.** Targets: "AI in software testing", "testing AI systems", "ISTQB CT-AI certification", "AI test automation tools", "agentic AI in QA", "will AI replace testers".

### 3.2 Playwright — under-served relative to demand

**Verified:** RSA has 2 Playwright course pages plus 2 Playwright interview-question pages; Naresh IT has `/blogs/introduction-to-playwright-automation-with-javascript` and `/blogs/how-to-set-up-playwright-in-a-javascript-project`. Cycle 3 VERIFIED that CDPL mentions Playwright only inside a tools list on the automation page.

**Priority: P1** — a dedicated Playwright module page or course page plus a tutorial cluster. Fits the automation product exactly.

### 3.3 Full Stack — see §9

309 (Naresh) / 51 (Besant) / 18 (TryCatch) / 8 (GL) / 3 (RSA) URLs versus CDPL's **0**, against **no product**. Treated separately in [09-full-stack-course-strategy.md](09-full-stack-course-strategy.md) because the gap is a product decision before it is a keyword decision.

### 3.4 B2B / institutional — a gap in CDPL's *favour*

**Verified:** none of the five competitors publishes faculty-development, STTP, campus-to-corporate, industrial-visit or train-the-trainer content. CDPL has 13 such service pages live, plus documented delivery (FDP at Bhavan's College, MoU with St. Francis, industrial visits with Thakur College and VIVA Institute).

**Priority: P1 on both axes.** ↻ **REVISED ON DATA — I rated this P2 by volume and the data says otherwise.**

| Keyword | Volume | KD |
|---|---|---|
| **faculty development programme** | **1,600** | **15%** |
| **campus to corporate training** | 110 | **7%** |
| corporate training company in mumbai | 30 | n/a |
| industrial visit for engineering students | 20 | n/a |
| train the trainer programme india | **0** | n/a |
| fdp / sttp for engineering colleges · corporate software testing training · internship programme for engineering students in mumbai | n/a | n/a |

`faculty development programme` is **1,600 searches a month at KD 15% — the best commercial volume-to-difficulty ratio in the entire 150-keyword set** — and not one of the five competitors has a page for it. `campus to corporate training` is **KD 7%, the lowest measured anywhere.** One institutional conversion is worth many individual admissions, so this was already the most under-valued asset in CDPL's portfolio; the volumes make it the clearest uncontested commercial opportunity the cycle found.

⚠ **It is gated on one small thing.** All 13 service pages have **no enquiry form** (§6.7). Pointing a 1,600-volume keyword at a page that cannot capture a lead is worth nothing. That makes ticket C4-19 a **P0**, not a nice-to-have — see [16-developer-requirements.md](16-developer-requirements.md).

### 3.5 Gaps CDPL should deliberately ignore

| Gap | Competitor coverage | Why ignore |
|---|---|---|
| DevOps / cloud | Naresh 368, Besant 216, GL 175 | No product |
| Cyber security | Naresh 68, GL 48, Besant 30 | No product |
| Free courses / certifications | Great Learning's core funnel | Nothing to monetise |
| .NET full stack | Naresh, Besant, TryCatch | No product; only add if Java/Python/MERN succeed |
| Regional-language course pages | StarAgile had Telugu variants (Cycle 3) | Hindi/Marathi for MMR is plausible later; not now |

## 4. Prioritised gap summary

| # | Gap | Format | Intent | Winnability | Product fit | Priority |
|---|---|---|---|---|---|---|
| 1 | Course fees per family | 5 new pages | Transactional | High | Partially built | **P1** |
| 2 | Interview questions (testing-first) | 12–20 new pages | Commercial | High | Exact | **P1** |
| 3 | AI in software testing | 1 hub + 4–6 spokes | Commercial + informational | High | Strong | **P1** |
| 4 | Full Stack hub + 3 stacks | 4 new pages | Transactional | Medium (local only) | **Blocked — no product** | **P1 on product confirmation** |
| 5 | Salary / career outcomes | 5–6 new pages | Informational | High (if sourced) | Good | **P1** |
| 6 | Playwright | 1 page + 2–3 tutorials | Commercial | High | Exact | **P1** |
| 7 | Batch dates / schedule on every course page | Template change | Transactional | n/a — pure conversion | Exact | **P1** |
| 8 | SDET as a real course page | Rebuild existing | Commercial | High | Exact | **P1** |
| 9 | "X vs Y" comparisons | 8–10 new pages | Informational | Medium | Good | **P2** |
| 10 | Career roadmaps per family | 5 new pages | Informational | Medium | Good | **P2** |
| 11 | B2B institutional content | Optimise 13 existing | Commercial (high value) | **Very high** | Exact | **P2** |
| 12 | MMR locality expansion (Thane, Borivali, Dahisar, Bhayandar) | City pages | Transactional | High | Exact | **P2** |
| 13 | Projects / portfolio content | 3–5 pages | Informational | Medium | Good | **P3** |
| 14 | ISTQB deep cluster | 2–3 pages | Commercial | High | Exact | **P2** |

## 5. What is NOT a gap

Worth stating so effort is not wasted:

- **Course page depth.** CDPL's course pages run 1,497–6,069 words (median 3,135) against TryCatch 4,235, Naresh IT 3,828, Besant 3,790. CDPL is competitive. Only the SDET page is genuinely thin.
- **Course schema.** CDPL emits `Course` + `CourseInstance` + `FAQPage` on 67 pages. Naresh IT emits none; Besant uses `Article`; RSA has none at page level. CDPL is ahead — the gap is *honest data inside* the schema (real prices, real `courseSchedule` dates), not the markup.
- **Blog volume.** 94 posts is not the problem. Cycle 3 VERIFIED the blog earns 233K impressions at **0.37% CTR** with 7 clusters cannibalising themselves. The fix is titles, snippets and merges — in [07-content-gap.md](07-content-gap.md) — not more posts.
- **Crawlability.** All 217 URLs return 200 with self-referencing canonicals. There is no technical gap to close here.
