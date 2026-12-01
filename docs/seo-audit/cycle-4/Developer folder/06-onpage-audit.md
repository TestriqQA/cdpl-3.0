# 6 — On-Page SEO Audit (URL-wise)

**Date:** 24 November 2026
**Coverage:** all 217 indexable URLs in the live sitemap, fetched and parsed. Per-URL data for every page — title, title length, meta description, description length, H1, H1 count, H2 count, H3 count, canonical, canonical-self flag, robots meta, schema types, word count, HTML KB, image counts, internal/external link counts, forms, WhatsApp refs, tel links, placement-guarantee flag, price flag, stat claims and the full H2 list — is in **[data/cdpl-onpage-audit-2026-11-24.csv](../data/cdpl-onpage-audit-2026-11-24.csv)** (217 rows, 28 columns). Column definitions: [data/method-and-data-gaps.md](../data/method-and-data-gaps.md).
**Not measured:** rankings, click/impression data, CTR and field Core Web Vitals — **NEEDS DATA**. Where Cycle 3 (9 Nov) had GSC figures, they are cited with their date.

## 1. Overall on-page health

| Check | Result | Verdict |
|---|---|---|
| Pages with a title | 217 / 217 | ✅ |
| Title length | min 24, median 54, max **89**; **16 over 60 chars**, 2 over 65 | ⚠ minor |
| Pages with a meta description | 217 / 217 | ✅ |
| Description length | **43 over 160 chars**, 13 over 170, max **508** | ⚠ |
| Duplicate titles | 1 group (2 URLs) | ✅ |
| Duplicate meta descriptions | **0 groups** | ✅ |
| Duplicate H1s | 1 group (2 URLs) | ✅ |
| Pages with exactly one H1 | 214 / 217 | ⚠ 3 exceptions |
| Self-referencing canonical | 217 / 217 | ✅ |
| Images missing `alt` | 0 of 4,908 | ✅ |
| Median word count, course pages | 3,135 | ✅ competitive |
| Median word count, city pages | 2,307 | ✅ |

**Honest summary: CDPL's on-page fundamentals are in better shape than four of its five competitors.** Titles and descriptions are human-written, specific and mostly well-sized; descriptions are unique across all 217 pages, which is rare. The problems are concentrated, not systemic — a template defect affecting every page (§2), a claims problem affecting 66 pages (§3), and roughly 20 individual page defects (§4–§6). This section does not propose rewriting pages that are already fine.

## 2. The site-wide template defect

**Navigation and footer links are rendered as `<h2>` elements on all 217 pages** — approximately 14 per page, before any content heading:

> Data Science | Artificial Intelligence(AI) | Software Testing Courses | Digital Marketing | Business Development(BI) | Blogs | Services | Certifications and Accreditation | Events | Follow Us On | Follow Us On | Institute | City Wise | Get In Touch | Request a Callback

Measured impact on the heading outline:

| Page | Total H2 | Navigation H2 | Content H2 |
|---|---|---|---|
| `/blog/category/artificial-intelligence-and-machine-learning-ai-ml` | 16 | 14 | **2** |
| `/software-testing-course-in-mira-road` | 21 | 14 | **7** |
| `/courses/software-testing-course/api-testing` | 26 | 14 | 12 |
| `/reviews` | 18 | 14 | **4** |

Three consequences, in order of importance:

1. **AEO/GEO damage.** AI retrievers chunk documents by heading and attribute passages to the nearest heading. Feeding them "Follow Us On" and "Request a Callback" as top-level sections degrades both retrieval and attribution — the mechanism §12 and §13 depend on.
2. **Diluted topical signal.** A page about API testing declares "Digital Marketing" and "Business Development(BI)" as second-level sections.
3. **Redundancy.** `SiteNavigationElement` schema is already emitted on 97 pages, which is the correct expression of navigation. The `<h2>`s add nothing.

**Fix (one template change, affects all 217 pages):** navigation and footer links become `<nav><ul><li>` with identical visual styling. No content change, no copy change. **This is the single highest-leverage on-page fix available** and it is a P1 in [16-developer-requirements.md](16-developer-requirements.md).

## 3. Non-defensible claims in visible copy — P0

### 3.1 Five contradictory student counts across 66 pages

| Page(s) | Claim rendered |
|---|---|
| Home | "600+ Students", "500+ Learners", "50+ Hiring Partners" |
| `/courses` | **"25,000+ Students"** |
| `/courses/software-testing-course` | "600+ Students" |
| `/reviews` | "600+ Alumni" |
| `/about-us` | "50+ Hiring Partners" |
| 6 AI city pages | **"10000+ Students" and "5000+ Students" on the same page** |
| 24 other city pages | "5000+ Students" |
| `/software-testing-course-in-mira-road` | **"500+ Students" and "5000+ Students" on the same page** |
| `/blog/big-data-spark-for-freshers` | "10,000 students" |
| `/blog/web-scraping-beautifulsoup-python-tutorial` | "5,000+ learners" |
| `/blog/share-power-bi-reports-without-pro-license` | "500+ learners" |
| `/blog/top-10-software-testing-courses-2026` | "20 learners" |

Cycles 1–2 removed exactly this class of claim site-wide in June 2026 (BLG-205, 191 files, 5,231 lines). **It has regressed.** Two pages now contradict themselves internally.

### 3.2 Superlative and unsourced-statistic regressions

| Page | Claim in a visible H2 |
|---|---|
| `/courses/software-testing-course/python-course` | "Your Gateway to the **Top 1%** Python Developer" |
| `/courses/software-testing-course/python-course` | "**1.8M+ Python Jobs Worldwide**" — unsourced |
| `/courses/software-testing-course/java-course` | "Why Java is the **#1** Enterprise Language" |
| `/courses/software-testing-course/java-course` | "**500K+ Java Jobs in India**" — unsourced |

BLG-205 specifically removed "best/#1/Top-1% superlatives". These are regressions of a closed ticket.

### 3.3 Placement-guarantee wording — 8 pages

`/courses/software-testing-course/manual-testing-course`, `.../advance-manual-automation-testing`, `.../dbms-course`, `.../etl-testing`, `/data-science-course-in-mumbai`, `/blog/full-stack-comprehensive-guide-for-college-students`, `/blog/power-bi-vs-tableau-2026`, `/blog/top-10-software-testing-courses-2026`.

### 3.4 Review figure inconsistency

`/reviews` meta description says "4.8/5 across 432 reviews". The figure Cycles 1–2 established as defensible was 4.9/5 across 425. Justdial shows 4.8 (479).

**Combined fix:** one management decision on what is substantiable, then one constant in code rendering every instance. Until then, every trust block on the site is actively working against conversion — a prospect comparing `/courses` (25,000+) with the home page (600+) sees a 40× discrepancy.

## 4. Individual page defects — VERIFIED

| URL | Defect | Priority |
|---|---|---|
| `/courses` | **`<h1>` = "Master In-Demand Tech SkillsLaunch Your Career"** — two strings concatenated, missing space. Also title 64 chars | **P1** |
| `/reviews` | **`<title>` = "Student Reviews & Testimonials \| CDPL \| CDPL"** — brand token duplicated | **P1** |
| `/blog/category/artificial-intelligence-and-machine-learning-ai-ml` | Title **89 chars**; description **508 chars** and describes the wrong business: *"We build smart, scalable web applications that automate processes…"* — agency service copy on an education category page | **P1** |
| All 14 blog category pages | Same description pattern — a service-copy paragraph prepended to a generic "Explore N+ in-depth articles" sentence | **P1** |
| `/courses/software-testing-course/automation-testing-course` | Visible H2 asks "Why Master Automation in **2025**?" — stale year on a 2026 page | **P1** |
| `/blog/real-world-pandas-data-manipulation` | **10 `<h1>` elements** | P2 |
| `/blog/simple-machine-learning-algorithms-beginners` | **10 `<h1>` elements** | P2 |
| `/blog/easy-rest-assured-api-testing-guide` | 2 `<h1>` elements | P2 |
| `/blog/author/vaibhav-kakade` + `/blog/author/vaibhav-kakade-2026` | Identical title and H1 — split author entity | P2 |
| `/courses/software-testing-course/sdet-course` | 1,497 words — thinnest money page; positioned as a definition page, no price (§5.2) | **P1** |
| `/courses/software-testing-course/dbms-course` | `<h1>` "Database Management System using MySQL" — nobody searches this phrasing; title contains "Job Placement" claim | P2 |
| `/software-testing-course-in-mumbai` | Title promises "Fees & Placement" and the description promises "fees, batch dates, syllabus" — **no batch dates exist on the page** | **P1** |
| `/events` | 663 words, thinnest hub on the site; no link path to the event detail pages | **P1** |
| 11 pages under 900 words | `/blog/author/*` (654–885), `/events` (663), 6 blog categories (831–881), `/cancellation-refund-policy` (865) | P3 |

## 5. Keyword targeting and intent problems

### 5.1 Python and Java cannibalisation — VERIFIED, P1

Three live pages compete for general "python course in Mumbai" intent, and two for Java:

| URL | Title | Intent it actually serves |
|---|---|---|
| `/courses/software-testing-course/python-course` | "Python Programming Course in Mumbai \| CDPL" | **General programming** — but sits in the *software testing* family |
| `/courses/bi-courses/data-analytics-python` | "Data Analytics with Python Course in Mumbai \| CDPL" | Analytics-specific ✅ |
| `/courses/ds-ml-courses/machine-learning-using-python` | "Machine Learning with Python Course in Mumbai \| CDPL" | ML-specific ✅ |
| `/courses/software-testing-course/java-course` | "Java Programming Course in Mumbai \| CDPL" | **General programming** — in the testing family |

Cycle 3 found all three Python pages carrying near-identical titles; two have since been differentiated, which is real progress. The remaining problem is the **two generic pages sitting in the testing family**: a URL of `/courses/software-testing-course/python-course` targeting "Python programming course" is an intent-to-URL mismatch, and it competes with its own siblings.

**Fix (no new pages):** retarget both to the audience the URL implies — *Python for testers* and *Java for testers/Selenium*. Their own descriptions already hint at it ("automation scripting", "JUnit & Selenium automation foundations"). Titles become "Python for Software Testers – Automation Scripting Course | CDPL" and "Java for Selenium & Automation Testing Course in Mumbai | CDPL". That resolves the cannibalisation and strengthens the testing-specialist position (§3).

### 5.2 The SDET page is an informational page in a commercial slot — VERIFIED, P1

| Element | Current |
|---|---|
| Title | "SDET Full Form: Software Development Engineer in Test \| CDPL" |
| H1 | "SDET Full Form: Software Development Engineer in Test" |
| Content H2s | "SDET vs manual tester", "What an SDET syllabus covers", "FAQs", "Ready to start?" |
| Words | **1,497** (thinnest money page) |
| Price shown | **No** |

This is a definition page occupying `/courses/software-testing-course/sdet-course`. "SDET full form" is a zero-commercial-intent query. Meanwhile "SDET course", "SDET training", "how to become an SDET" and "SDET salary" are the commercial terms, and §2 shows the only real competitor here is Rahul Shetty Academy with client-rendered content.

**Fix:** rebuild as a full course page (curriculum, tools, projects, batch, fee, trainers, placement process, FAQs) at the same URL, and move the definition content into the AEO answer block at the top — which serves both intents on one page. §7 specifies it.

### 5.3 Blog CTR, not blog volume — Cycle 3 VERIFIED

Cycle 3 measured 233K impressions (63% of site impressions) at **0.37% CTR**, 7 topic clusters with 2–3 competing posts, and 17 titles still saying "2025". That diagnosis stands; this cycle verified one of its symptoms independently (the stale "2025" H2 on the automation course page, and `/blog/power-bi-vs-tableau-vs-looker-which-bi-tool-wins-2025` still live alongside `/blog/power-bi-vs-tableau-2026`).

The fix is title/snippet rewrites and merges, specified in [07-content-gap.md](07-content-gap.md) — not new posts.

## 6. Page-wise implementation table

Priority pages only. Pages whose current title and description are already appropriate are **deliberately excluded** — there is no value in rewriting them. `[X]` marks a value that must come from CDPL before publishing.

### 6.1 P0 / P1 rewrites

| URL | Element | Current | Recommended |
|---|---|---|---|
| `/courses` | H1 | `Master In-Demand Tech SkillsLaunch Your Career` | `Master In-Demand Tech Skills and Launch Your Career` |
| `/courses` | Title (64) | `All Courses — Software Testing, Data Science, BI & AI \| CDPL` | `All Courses: Software Testing, Data Science, BI & AI \| CDPL` (58) |
| `/courses` | Claim | "25,000+ Students" | Remove, or replace with the one substantiated figure |
| `/reviews` | Title | `Student Reviews & Testimonials \| CDPL \| CDPL` | `Student Reviews & Success Stories \| CDPL` (41) |
| `/reviews` | Meta | "…rated 4.8/5 across 432 reviews." | `Read verified student reviews and success stories for CDPL's Software Testing, Data Science and AI/ML courses, rated [X]/5 across [X] reviews.` |
| `/reviews` | Claim | "600+ Alumni" | Align to the one substantiated figure |
| `/blog/category/artificial-intelligence-and-machine-learning-ai-ml` | Title (89) | `Artificial Intelligence and Machine Learning (AI/ML) Articles & Tutorials \| CDPL Blog` | `AI & Machine Learning Articles and Tutorials \| CDPL Blog` (55) |
| All 14 blog categories | Meta | Service copy + generic filler, up to 508 chars | Category-specific, ≤155 chars, no service copy. Pattern: `{Topic} tutorials, guides and career advice from CDPL trainers — {2–3 real subtopics from the posts in this category}.` |
| `/courses/software-testing-course/sdet-course` | Title | `SDET Full Form: Software Development Engineer in Test \| CDPL` | `SDET Course in Mumbai: Syllabus, Fees & Placement \| CDPL` (56) |
| `…/sdet-course` | H1 | `SDET Full Form: Software Development Engineer in Test` | `SDET Course – Become a Software Development Engineer in Test` |
| `…/sdet-course` | Meta | definition-led | `SDET course in Mumbai and live online: Java, Selenium, API and CI/CD automation. [X] hours, [X] projects, ISTQB prep, placement support. Next batch [X].` |
| `/courses/software-testing-course/python-course` | Title | `Python Programming Course in Mumbai \| CDPL` | `Python for Software Testers – Automation Scripting \| CDPL` (56) |
| `…/python-course` | H1 | `Master Program in Python Programming` | `Python for Testers: Automation Scripting and Test Data Handling` |
| `…/python-course` | H2 | "Your Gateway to the Top 1% Python Developer" | `What you can build after this course` |
| `…/python-course` | H2 | "1.8M+ Python Jobs Worldwide" | Remove, or cite a named source with a date |
| `/courses/software-testing-course/java-course` | Title | `Java Programming Course in Mumbai \| CDPL` | `Java for Selenium & Automation Testing in Mumbai \| CDPL` (55) |
| `…/java-course` | H1 | `Master Program in Java Programming` | `Java for Selenium and Automation Testing` |
| `…/java-course` | H2 | "Why Java is the #1 Enterprise Language" | `Why automation teams standardise on Java` |
| `…/java-course` | H2 | "500K+ Java Jobs in India" | Remove, or cite a named source with a date |
| `/courses/software-testing-course/automation-testing-course` | H2 | "Why Master Automation in 2025?" | `Why automation testing matters in 2026` |
| `/courses/software-testing-course/dbms-course` | Title | `MySQL Database Course \| Job Placement \| 20-Hour Training` | `MySQL & SQL Course for Testers and Analysts \| CDPL` (50) |
| `…/dbms-course` | H1 | `Database Management System using MySQL` | `MySQL and SQL for Testers: Queries, Joins and Data Validation` |
| `…/dbms-course` | Claim | placement-guarantee wording | Remove |
| `/courses/software-testing-course/manual-testing-course` | Claim | placement-guarantee wording | Remove; replace with the placement-support process |
| `…/advance-manual-automation-testing`, `…/etl-testing`, `/data-science-course-in-mumbai` | Claim | placement-guarantee wording | Remove |
| `/software-testing-course-in-mumbai` | Content | Title and meta promise fees **and batch dates**; no batch dates on page | Add a real batch table, or remove the promise from the meta |
| `/mira-road-campus` | Robots | `noindex, follow`, absent from sitemap | Finish content, set indexable, add to sitemap, link from GBP and every city page |
| `/events` | Content | 663 words, no link path to detail pages | Paginated indexable archive listing all event pages |

### 6.2 Site-wide (one change each)

| Scope | Change |
|---|---|
| All 217 pages | Navigation/footer `<h2>` → `<nav><ul><li>` |
| All 217 pages | Remove `AggregateRating` except where a genuine attributable rating belongs |
| 97 pages | Remove `HowTo`/`HowToStep` |
| 66 pages | Resolve student/learner/partner counts to one substantiated figure |
| 56 course + city pages | Add real batch dates in visible HTML and in `CourseInstance.courseSchedule` |
| 26 course pages | Add 2–3 named trainers with `Person` schema |
| 30 city pages | Add the lead form component already used on course pages |
| 43 pages | Trim meta descriptions to ≤160 chars |
| 16 pages | Trim titles to ≤60 chars |

## 7. Conversion elements by page type — VERIFIED

> ⚠ **Correction (24 Nov):** the "With price" column below counts pages containing a `₹` character, **not** pages that state a course fee. Verified afterwards: only **1 of 26** course pages shows a fee (`manual-testing-course`, ₹15,000 / ₹18,000 + GST, inside an FAQ). On the other pages the `₹` is a **salary range** ("₹4–8 LPA"). City-page fees exist **only in JSON-LD**, invisible to readers. Full correction: [20-report-xlsx-findings.md §1](20-report-xlsx-findings.md).

| Page type | n | With form | With `₹` char *(not a fee)* | With WhatsApp | With `tel:` |
|---|---|---|---|---|---|
| Course detail | 26 | **26 ✅** | 20 — but only **1** is a real fee | 26 | 26 |
| Course hub | 5 | **5 ✅** | 5 — none a real fee | 5 | 5 |
| **City page** | **30** | **0 ❌** | 30 — **JSON-LD only, not visible** | **6** | 30 |
| Blog post | 94 | 93 | 52 | 5 | 94 |
| Home | 1 | 1 | 0 | 1 | 1 |
| Blog category | 14 | 0 | 4 | 0 | 14 |
| Service | 13 | **0 ❌** | 0 | 0 | 13 |
| `/about-us`, `/reviews` | 2 | **0 ❌** | 0 | 0 | 2 |

Two clear gaps: **the 30 city pages** (local commercial intent, no capture — the highest-value conversion fix on the site) and **the 13 service pages** (institutional B2B enquiries worth far more per conversion than an individual admission, with no enquiry mechanism at all). `/about-us` and `/reviews` are both high-intent trust pages with no form.

Detail in [15-cro.md](15-cro.md).
