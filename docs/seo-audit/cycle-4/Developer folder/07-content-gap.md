# 7 — Content Gap Analysis: Create, Improve, Merge

**Date:** 24 November 2026
**Basis:** CDPL's 217 live URLs versus 7,386 classified competitor URLs (§4), plus Cycle 3's GSC impression data (9 Nov) where cited.
**Rule applied throughout:** no page is proposed to chase a keyword variation. Every proposed page has a distinct primary intent, a distinct audience and a product or asset behind it. Cycle 3's `/web-development-course-in-{city}` post-mortem — 272 URLs built for a course that never existed — is the cautionary case.

**Totals: 31 pages to create, 24 to improve, 10 to merge or retire.**

---

## A. Pages to create

### A.1 Course-fee transparency — ↻ **1 page + fee sections, P1**

The open door: Cycle 3 VERIFIED that fee SERPs are owned by third-party blog posts, not institutes.

> **↻ REVISED 24 Nov 2026 on measured volume.** This section originally specified five fee pages. The volumes say one.
>
> | Keyword | Volume | KD | Decision |
> |---|---|---|---|
> | **power bi course fees** | **1,600** | **11%** | ✅ **Build the page** |
> | istqb certification cost in india | **590** | 34% | Answer block on `/istqb-registration` |
> | full stack developer course fees | **590** | n/a | Fee section on the pillar, after launch |
> | digital marketing course fees in mumbai | 390 | 51% | Fee section |
> | data science course fees in mumbai | 110 | 53% | Fee section |
> | software testing course fees in mumbai · data analytics course fees in mumbai · manual testing course fees · qa course fees | **20 each** | n/a | Fee section |
>
> **The intent argument is unchanged and is why this still matters.** Someone searching a fee is costing out enrolment, and `/software-testing-course-in-mumbai` still carries the title *"Fees & Placement"* while showing no fee. Fee transparency stays a P1 **conversion and trust** fix. It is not a traffic programme, and five thin pages competing with the course pages above them would cost more in cannibalisation than they earn.

| # | Suggested URL | Primary keyword | Vol | KD | Decision |
|---|---|---|---|---|---|
| 1 | `/courses/bi-courses/fees` | power bi course fees | **1,600** | **11%** | ✅ **Build** — Month 2, item 15 |
| 2 | `/courses/software-testing-course` *(fee section)* | software testing course fees in mumbai | 20 | n/a | Section on the hub |
| 3 | `/courses/ds-ml-courses/data-science-course` *(fee section)* | data science course fees in mumbai | 110 | 53% | Section |
| 4 | `/courses/digital-marketing-courses/digital-marketing-course` *(fee section)* | digital marketing course fees in mumbai | 390 | 51% | Section |
| 5 | `/istqb-registration` *(cost answer block)* | istqb certification cost in india | **590** | 34% | Section — ⚠ state the ISTQB exam fee is separate |
| 6 | Full Stack pillar *(fee section)* | full stack developer course fees | **590** | n/a | **After §9 launch only** |

The specification below applies in full to page 1, and to each fee **section** in reduced form (the answer-first paragraph, the course/duration/fee table, what is not included, the EMI line, the refund link, and the asterisk with its visible disclaimer).

**Shared specification**

- **H1:** `{Family} Course Fees in Mumbai (2026) — What You Pay and What's Included`
- **H2/H3:** What the fee covers → Fee by course (table: course, duration, mode, fee range, EMI) → What is *not* included → EMI and instalments → Refund and cancellation policy (link) → Scholarships/concessions, if any → Fees vs other institutes in Mumbai (honest, ranges only, no competitor names needed) → Is it worth it? (outcome evidence) → FAQs → `Get an exact quote in 24 hours` form
- **Internal links in:** every course page fee section, every city page, `/courses` hub, main nav under the family
- **Internal links out:** each course page, `/cancellation-refund-policy`, `/contact-us`
- **CTA:** inline fee-quote form (name, phone, course, mode) + WhatsApp
- **AEO:** open with a 40–60 word direct answer stating the range in plain words
- **GEO:** a plain-sentence fee range is the most quotable fact an institute can publish; it is what an AI assistant needs to answer "how much does X cost in Mumbai"
- **Schema:** `FAQPage` + `BreadcrumbList`. **Do not** put a single fake `price` in `Offer` — use `priceSpecification` with `minPrice`/`maxPrice`, or omit
- ✅ **Unblocked 24 Nov 2026:** `CDPL Course Details.xlsx` supplies real list and discounted prices for 24 of 26 course pages — see [19-pricing-and-batches-spec.md §2](19-pricing-and-batches-spec.md). Six prices conflict between two sheets and need confirmation; ETL Testing and SDET have no price at all
- ⚠ **Still open:** the city-page schema prices Cycle 3 flagged (₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000) **match nothing in that workbook**, so one of the two sets is wrong and both are currently live on 30 city pages
- ⚠ **Each fee page must carry the asterisk + "contact us to get the final price" disclaimer as visible text**, and must not emit a firm `Offer.price` that contradicts it (§19.6)
- ✅ **GST confirmed inclusive, 24 Nov 2026.** Every price on the fee page and in every fee section renders **`inclusive of GST`** as visible text beside the figure — exact wording and placement in [19 §2.2a](19-pricing-and-batches-spec.md). The GST label and the asterisk disclaimer are **two separate facts**: one says what the number includes, the other says it may change. Do not merge them. The page's FAQ answers it directly — *"Is GST included in the fee?" → "Yes. The fee shown is inclusive of GST. The only cost paid separately is the ISTQB exam fee, where that certification applies."* No institute in the competitive set publishes an equivalent answer
- ⚠ The ISTQB exam fee, and any EMI interest or processing charge, sit **outside** "inclusive of GST" and need their own line ([19 §2.2a](19-pricing-and-batches-spec.md) rule 5)

### A.2 Interview-question cluster — ↻ **11 pages + 1 restructure, now the cycle's RANK-1 opportunity**

Competitors: Besant 90, Naresh IT 59, TryCatch 19, RSA 14. CDPL 2. Every page below maps to a course CDPL already sells.

> **↻ REVISED 24 Nov 2026 on measured volume — this moved from P1 to the top of the whole strategy.** The cluster measures **29,250 combined searches at median KD 26%**, with 13 of 13 keywords measurable. That is five times the volume of the software-testing commercial cluster (5,540) at under half the difficulty.
>
> Three things changed in the list below: **a hub page was added** (`software testing interview questions`, 1,300 / 17% — nothing here owned it), **`manual testing interview questions` was added as a restructure rather than a new page** (6,600 / 16%, and CDPL's existing 3,580-word post already sits on it), and **two items were folded in** because their volumes do not support a page of their own.

| # | Suggested URL | Primary keyword | Vol | KD | Links to course |
|---|---|---|---|---|---|
| 1 | `/blog/manual-testing-interview-questions` ⚠ **EXISTS — restructure, do not rewrite** | manual testing interview questions | **6,600** | **16%** | manual-testing-course |
| 2 | `/blog/power-bi-interview-questions` | power bi interview questions | **6,600** | **23%** | power-bi-course |
| 3 | `/blog/selenium-interview-questions-answers` | selenium interview questions | **3,600** | 26% | automation-testing-course |
| 4 | `/blog/api-testing-interview-questions-postman` | api testing interview questions | **3,600** | 27% | api-testing |
| 5 | `/blog/playwright-interview-questions` | playwright interview questions | **2,900** | **10%** | automation-testing-course |
| 6 | `/blog/java-selenium-interview-questions` | java selenium interview questions | **1,900** | n/a | java-course |
| 7 | `/blog/software-testing-interview-questions` 🆕 **the cluster hub** | software testing interview questions | **1,300** | **17%** | testing hub |
| 8 | `/blog/etl-testing-interview-questions` | etl testing interview questions | **1,000** | **17%** | etl-testing |
| 9 | `/blog/sdet-interview-questions` | sdet interview questions | 480 | 27% | sdet-course |
| 10 | `/blog/data-analyst-interview-questions-freshers` | data analyst interview questions for freshers | 390 | 29% | data-analytics |
| 11 | `/blog/sql-interview-questions-for-testers` | sql interview questions for testers | 260 | 26% | dbms-course |
| 12 | `/blog/istqb-foundation-exam-questions-practice` | istqb sample questions | 170 | 25% | istqb-registration + mock-test |
| ~~13~~ | ~~`/blog/python-for-testers-interview-questions`~~ | python interview questions for testers | 30 | n/a | **Folded into #11.** A page also already exists at `/blog/python-interview-preparation-questions-tips-and-study-plan` |
| ~~14~~ | ~~`/blog/manual-testing-scenarios-interview`~~ | manual testing test scenarios interview | not measured | — | **Folded into #1** as a scenarios section |

**Item 1 is the cheapest large win in the cycle.** The page exists, runs 3,580 words and holds the biggest keyword in the data set. Its problem is intent and structure, not length: the H1 reads *"How to Answer Manual Testing Interview Questions (2026)?"*, which serves "how to answer" rather than "the questions", and the page emits `BlogPosting` with no Q&A markup. Restructure it so each `<h3>` is a question as searched with a 40–90 word answer, and audit it before writing anything new.

**Shared specification**

- **H1:** `{Topic} Interview Questions and Answers ({N} Questions, 2026)`
- **Structure:** 40–60 word answer-first intro stating what the page covers and who it's for → questions grouped by difficulty (Freshers / 2–4 years / Advanced) with each question as an `<h3>` → answer in 40–90 words, code block where relevant → "How interviewers actually probe this" note from a trainer (E-E-A-T) → downloadable PDF behind the lead form → related course CTA → links to 2–3 sibling interview pages
- **Word count:** 1,500–2,500 — enough for genuine answers, not padded
- **Internal links:** up to the family hub, across to siblings, down to the matching course page
- **CTA:** "Practise these in a live mock interview — book a free session"
- **AEO:** each `<h3>` is the question verbatim as searched; the answer's first sentence is standalone-quotable
- **GEO:** a trainer-attributed note per cluster plus a dated "reviewed by" line gives an AI engine a named expert to cite
- **Schema:** `BlogPosting` + `BreadcrumbList`. `FAQPage` **only** if the Q&A is the page's primary content and visible — do not stack `FAQPage` on top of an article that already has 40 questions
- **Differentiator:** competitor pages are ungrouped lists with no code and no interviewer context. Grouping by experience level and adding a trainer note is the whole quality gap

### A.3 Salary and career-outcome pages — 6 pages, P1

Competitors: Naresh IT 34, Besant 18. CDPL 0 — salary data is trapped inside course pages.

| # | Suggested URL | Primary keyword |
|---|---|---|
| 1 | `/blog/software-tester-salary-in-india` | software tester salary in india |
| 2 | `/blog/automation-tester-sdet-salary-india` | automation tester salary / SDET salary india |
| 3 | `/blog/data-analyst-salary-in-mumbai` | data analyst salary in mumbai |
| 4 | `/blog/power-bi-developer-salary-india` | power bi developer salary |
| 5 | `/blog/data-scientist-salary-in-india-freshers` | data scientist salary in india for freshers |
| 6 | `/blog/full-stack-developer-salary-in-mumbai` | full stack developer salary in mumbai (**after §9**) |

**Shared specification**

- **H1:** `{Role} Salary in {India/Mumbai} (2026): Fresher to Senior`
- **Structure:** direct answer with the range in the first 60 words → salary by experience band (table) → by city → by skill (what raises it) → what the data says vs what hiring managers say → how to move up a band → related course CTA → sources and date
- ⚠ **Hard rule:** every figure carries a named source and the month it was read (AmbitionBox / Glassdoor / Naukri Insights / LinkedIn Salary). **No unattributed salary number.** An unsourced salary table is the same class of claim Cycles 1–2 spent a sprint removing, and competitors' unsourced numbers are their weakness, not their strength
- **Schema:** `BlogPosting` + `BreadcrumbList`; author and reviewer named
- **GEO:** sourced, dated, tabulated salary data is among the most-cited content types in AI answers
- ⚠ **`CDPL Course Details.xlsx` contains no salary data** — all nine sheets searched for salary / LPA / CTC / package / stipend, zero matches. It *does* contain **job profiles and skills per course** (sheet 9: Manual Tester, QA Engineer, Functional Tester, API Tester, SDET, Automation Test Engineer, MySQL DBA, Python Developer, Java Developer…), which is good material for the "Career roles" block on each course page. These six pages still need externally sourced figures

### A.4 AI-in-testing cluster — 1 hub + 4 spokes, P1

The only place a specialist competitor (RSA) is exposed: its pages return 10–11 words of HTML.

| # | Suggested URL | Primary keyword | Type |
|---|---|---|---|
| 1 | `/courses/software-testing-course/ai-in-software-testing` | AI in software testing | **Hub / course module page** |
| 2 | `/blog/ai-testing-tools-2026` | AI testing tools | Spoke |
| 3 | `/blog/will-ai-replace-software-testers` | will AI replace testers | Spoke |
| 4 | `/blog/how-to-test-ai-and-llm-applications` | testing AI systems / LLM testing | Spoke |
| 5 | `/blog/istqb-ct-ai-certification-guide` | ISTQB CT-AI certification | Spoke |

**Hub specification**

- **H1:** `AI in Software Testing: Tools, Skills and What Testers Should Actually Learn`
- **H2/H3:** 50-word direct answer → What AI changes in a QA workflow (and what it does not) → AI-assisted test authoring (Copilot, test-generation tools) → Testing AI systems: LLM, RAG and agent behaviour → Self-healing locators: claim vs reality → The ISTQB CT-AI and CT-GenAI certifications → Skills roadmap for a tester in 2026 → How CDPL covers this in its testing courses → FAQs → CTA
- **Credibility requirement:** this cluster only works if it is honest about limits. "AI will not replace testers but it will change the job" is more citable and more defensible than hype, and it differentiates from the vendor marketing that dominates the topic
- ⚠ **Product check:** the hub must describe what CDPL *actually teaches*. If AI content is not yet in the testing curriculum, publish the four blog spokes first and the hub when the module exists

### A.5 Playwright — 1 page + 2 spokes, P1

Currently Playwright appears only inside a tools list on the automation page. RSA has 2 course pages + 2 interview pages; Naresh IT has 2 blog posts.

| # | Suggested URL | Primary keyword | Vol | KD | Decision |
|---|---|---|---|---|---|
| ~~1~~ | ~~`/courses/software-testing-course/playwright-course`~~ | playwright course | 480 | n/a | ↻ **A section on `…/automation-testing-course` instead** |
| 2 | `/blog/playwright-vs-selenium-2026` | playwright vs selenium | **1,900** | **30%** | ✅ Build — the real opportunity here |
| 3 | `/blog/playwright-tutorial-for-beginners` | playwright tutorial | not measured | — | Deferred to Q2 |

> ✅ **Product check answered, 25 Nov 2026.** All 13 sheets of `CDPL course Details & Fees.xlsx` mention Playwright in exactly one place — the certificate line *"Web Automation Testing using Selenium WebDriver/Playwright — CDPL Certificate — 55 hrs"*, on Advanced Automation Testing and the Master Program.
>
> So Playwright **is** taught, but as part of the 55-hour web-automation module. A standalone course page would have no product behind it, and that is precisely the mistake that produced 272 dead `/web-development-course-in-{city}` URLs. **Serve `playwright course` (480) from a Playwright section on the automation page**, and let the comparison post — `playwright vs selenium`, **1,900 at KD 30%**, four times the volume of the course term — carry the cluster. RSA's two Playwright course pages are client-rendered and return 11 words of HTML, so the comparison post competes against very little.

### A.6 Career roadmaps — 3 pages, P2

Competitors: Naresh IT 69, Great Learning 68, TryCatch 22. CDPL 6.

| # | Suggested URL | Primary keyword |
|---|---|---|
| 1 | `/blog/software-testing-career-roadmap-2026` | software testing career roadmap (**check against existing** `/blog/software-testing-career-2026-roadmap` — optimise that instead if it covers it) |
| 2 | `/blog/manual-tester-to-automation-engineer-roadmap` | manual to automation testing career switch |
| 3 | `/blog/data-analyst-career-roadmap-india` | data analyst career roadmap |

### A.7 Comparison pages — 4 pages, P2

| # | Suggested URL | Primary keyword |
|---|---|---|
| 1 | `/blog/istqb-vs-other-testing-certifications` | ISTQB vs other certifications |
| 2 | `/blog/sdet-vs-automation-tester-vs-manual-tester` | SDET vs automation tester |
| 3 | `/blog/data-analyst-vs-data-scientist-vs-data-engineer` | data analyst vs data scientist |
| 4 | `/blog/classroom-vs-online-training-which-works` | classroom vs online course (**CDPL-specific advantage** — it offers both; competitors offer one) |

### A.8 Structural pages — 3 pages, P1

| # | Page | Why |
|---|---|---|
| 1 | Indexable paginated `/events` archive | 10+ MoU/FDP/placement-drive pages are indexable but have no sitemap entry and no link path. **Free authority, currently switched off** |
| 2 | `/mira-road-campus` — finish and index | Currently `noindex` and unlisted. The single most important local page for a one-campus institute |
| 3 | Indexable paginated blog archive | Cycle 3: `/blog/all-posts` is noindex and 1.15 MB; `/blog` shows a limited set |

### A.9 MMR locality pages — defer, then 4 pages, P2

Cycle 3 recommended 10 cities including **Thane, Delhi, Ahmedabad, Bengaluru**, from GSC demand. Not implemented — current set is Mumbai, Mira Road, Pune, Chennai, Hyderabad, Kolkata.

**Recommendation: do not expand the city set until `/mira-road-campus` is indexed and the 30 existing city pages have forms.** Adding pages to a template that cannot convert multiplies a defect. Then add, in order: **Thane** (campus district, absorbs Dombivli/Kalyan), **Borivali** (TryCatch's base, same Western line), **Bhayandar** and **Dahisar** (campus catchment, realistic local-pack entry).

Delhi/Ahmedabad/Bengaluru are a separate decision: Cycle 3 showed real GSC demand, but they are online-only delivery with no campus, so the honest page is a city-qualified online-course page, not an implied classroom. See [14-local-seo.md](14-local-seo.md).

---

## B. Pages to improve — 24

| # | URL | Problem | Action | Priority |
|---|---|---|---|---|
| 1 | `/courses/software-testing-course/sdet-course` | 1,497 words, definition-led, no price | Rebuild as a full course page; definition becomes the AEO answer block (§6.5.2) | **P1** |
| 2 | `/courses` | Malformed H1, "25,000+ Students" | Fix H1, resolve the claim | **P1** |
| 3 | `/reviews` | Duplicated brand in title, inconsistent rating, "600+ Alumni", no form | Rewrite per §6.6.1; add form; link to Justdial/GBP | **P1** |
| 4 | `/events` | 663 words, no link path | Rewrite as an archive hub (§A.8) | **P1** |
| 5–18 | 14 blog category pages | Service copy in meta, up to 508 chars; 831–881 words | Category-specific descriptions; add a 150-word intro that is genuinely about the topic | **P1** |
| 19 | `/software-testing-course-in-mumbai` | Promises batch dates it does not show | Add a real batch table or remove the promise | **P1** |
| 20 | `/courses/software-testing-course/python-course` | Generic intent in the testing family; "Top 1%" claim; unsourced stat | Retarget to *Python for testers* (§6.5.1) | **P1** |
| 21 | `/courses/software-testing-course/java-course` | Same, plus "#1" claim | Retarget to *Java for Selenium* | **P1** |
| 22 | `/courses/software-testing-course/dbms-course` | Unsearchable H1; "Job Placement" in title; guarantee wording | Retarget to *MySQL & SQL for testers and analysts* | **P1** |
| 23 | `/blog/full-stack-developer-roadmap-6-month-plan-for-freshers` | Will be the roadmap spoke for §9 | Refresh, link to the new pillar on launch | P2 |
| 24 | `/blog/full-stack-comprehensive-guide-for-college-students` | Carries guarantee wording | Remove the claim; link to the pillar on launch | P2 |

Plus the site-wide improvements in [06-onpage-audit.md §6.2](06-onpage-audit.md) (nav headings, schema cleanup, batch dates, trainers, city-page forms, title/meta trims), which touch most of the remaining pages without needing a per-page entry.

### B.1 Blog CTR rewrites — Cycle 3's list, still valid

Cycle 3 identified 30 posts to optimise, 10 at P1 — every post with ≥1,000 impressions and CTR under 1%. Named examples with their 16-month GSC figures (Cycle 3 VERIFIED, 9 Nov):

| Post | Impressions | Clicks |
|---|---|---|
| `/blog/python-oop-concepts-beginners` | 19,008 | 77 |
| `/blog/ai-agents-101-tools-memory-and-planning` | 10,507 | 8 |
| `/blog/power-bi-vs-tableau-2026` | 5,871 | 3 |

The fix is title, snippet and an answer-first opening paragraph — not new content. 17 titles still say "2025". **This is the highest-ROI content work on the site** because the impressions already exist. Requires a fresh GSC Performance export to re-rank the list.

---

## C. Pages to merge, redirect or retire — 10

### C.1 Merges — Cycle 3's analysis, carried forward

8 posts merge into their cluster winner (winner = the URL with more GSC impressions), then 301:

| Loser → Winner | Topic |
|---|---|
| `/blog/4-pillars-of-oops-in-python` → `/blog/python-oop-concepts-beginners` | Python OOP |
| `/blog/power-bi-vs-tableau-vs-looker-which-bi-tool-wins-2025` → `/blog/power-bi-vs-tableau-2026` | BI tools |
| `/blog/load-testing-with-jmeter` → the JMeter complete-guide post | JMeter |
| `/blog/model-deployment-with-flask-land-an-inr8-lpa-ml-job` → `/blog/model-deployment-with-flask` | Flask deployment |
| Two Flask/Django posts → `/blog/flask-vs-django-python-framework` | Flask vs Django |
| Two manual-testing-tools posts → `/blog/manual-testing-tools-qa-jobs` | Manual testing tools |

Both `/blog/power-bi-vs-tableau-2026` and `/blog/power-bi-vs-tableau-vs-looker-which-bi-tool-wins-2025` are still live on 24 Nov — VERIFIED, the merge has not happened. The Java OOP post stays (different language, not a duplicate).

### C.2 Author consolidation

`/blog/author/vaibhav-kakade-2026` → 301 → `/blog/author/vaibhav-kakade`. Identical title and H1; one person, one entity. Use Cycle 2's `previousSlugs` mechanism.

### C.3 Category consolidation — Cycle 3

`ai-ml` and `artificial-intelligence-and-machine-learning-ai-ml` → `artificial-intelligence`; `python-programming` → `python`. Both alias pairs are still live (VERIFIED — all 14 category URLs returned 200 in this crawl), each with its own `AggregateRating`.

### C.4 Retire nothing else

The 1,327 dead legacy URLs Cycle 3 assessed stay dead; its rules 7–9 (301 only where a live equivalent exists and sessions justify it) stand. **One exception on launch:** the ten `/web-development-course-in-{city}` variants for Mumbai, Mira Road, Thane, Pune, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata and Ahmedabad become 301s to the new Full Stack pillar (§9). The rest stay 404/410 — a 301 to an unrelated page is a soft 404.

---

## D. What NOT to create

| Temptation | Why not |
|---|---|
| A page per keyword variation ("full stack course", "full stack training", "full stack classes") | One page, one intent. Variations are H2s and FAQ entries, not URLs |
| City pages for families with no local demand | Cycle 3 VERIFIED zero city-qualified BI queries in the GSC top 1,000 |
| DevOps / cloud / cyber-security content | No product. This is how the web-development URLs happened |
| Free-course or tutorial breadth to match Great Learning | No product to monetise at that funnel stage |
| More blog posts before fixing the 0.37% CTR on existing ones | 233K impressions are already being wasted |
| `/blog/author/*` expansion | 11 author pages at 654–885 words already thin; consolidate rather than add |
