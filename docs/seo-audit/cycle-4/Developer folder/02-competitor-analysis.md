# 2 — Individual Competitor Analysis

**Date:** 24 November 2026
**Method:** `robots.txt` and XML sitemaps fetched live for all five domains; URL sets classified by pattern (2,006 + 293 + 2,636 + 50 + 2,401 = 7,386 URLs); 10 representative course/landing pages fetched and parsed for word count, heading structure, schema, forms, fees, batch dates and trust blocks. Raw URL sets are in [data/](../data/).
**Availability (updated 25 Nov):** ✅ **CDPL's own** ranking, click, impression and backlink data is now in — see [22-measurement-baseline.md](22-measurement-baseline.md). ⏳ **Still NEEDS DATA for the competitors in this document:** their backlink counts, traffic estimates and per-keyword ranking positions (the supplied Semrush export covers cinutedigital.com plus a 5-site referring-domain *gap matrix*, not competitor link or ranking profiles). AI-assistant citation checks need signed-in sessions — **NEEDS DATA**.

A note on method honesty: page count is not success. Each profile below separates *scale* from *quality*, and §7 states plainly where a competitor is weaker than its size suggests.

---

## 1. Naresh IT — nareshit.com

**Who they are:** Hyderabad-headquartered national brand, online + classroom, developer-heavy catalogue. Analysed in Cycle 3 as well; re-verified here.

| Dimension | Finding | Label |
|---|---|---|
| Sitemap size | **2,401 URLs** — 2,189 blogs, ~134 course pages, 41 at depth 1, 2,359 at depth 2 | VERIFIED |
| Architecture | `/courses/{course}-online-training` for products, `/blogs/{slug}` for content, flat two-level | VERIFIED |
| Full Stack | **309 full-stack-matching URLs**, 23 non-blog: `/full-stack-courses` hub, `/fullstack-development-courses`, plus `/courses/full-stack-java-online-training`, `-python-`, `-dot-net-core-`, `-data-science-ai-`, `ui-full-stack-web-with-react-`, `full-stack-software-testing-`, and two `*-placement-assistance-program-online-training` variants | VERIFIED |
| Content formats | 59 interview-question URLs, **119 "X vs Y"**, 34 salary, 69 roadmap/career-path, 7 fees/cost | VERIFIED |
| City pages | Almost none — 23 city-bearing URLs, 22 of them Hyderabad | VERIFIED |
| Course page anatomy (`/courses/full-stack-java-online-training`) | 3,828 words, 307 KB, **10 `<h2>` — all module names** (Core Java, ADV.JAVA, Oracle, HTML, CSS, JavaScript, BootStrap, ReactJS, Spring Boot & MicroServices, Tools), **empty `<h1>`**, **no JSON-LD schema at all**, 13 forms / 44 inputs, 12 WhatsApp refs, 3 `tel:`, 20 "placement" mentions, "New Batches" and "Upcoming Batches" blocks, no fee figure, no explicit dates | VERIFIED |
| `robots.txt` | Blocks SemrushBot and all its variants, plus WebDataStats | VERIFIED |
| `llms.txt` | Present (200) | VERIFIED |

**What actually drives them:** volume plus brand. 2,189 blog posts and a 22-year legacy claim. Their *course* pages are technically poor — no schema, no `<h1>`, headings are bare module names — so their rankings are carried by domain authority and internal link volume, not page craft.

**What CDPL should take:** the blog slug taxonomy. Naresh IT's 119 comparisons, 59 interview-question pages, 34 salary pages and 69 roadmaps are, in effect, a published keyword map for this industry. That is the content-gap list in §4 and §7.

**What CDPL should not take:** publishing 2,000 posts. CDPL cannot out-publish them and does not need to; see §7 of this document.

---

## 2. Besant Technologies — besanttechnologies.com

**Who they are:** multi-city institute, Bangalore and Chennai first, with locality-level landing pages. Not primarily a Mumbai competitor.

| Dimension | Finding | Label |
|---|---|---|
| Sitemap size | **2,006 URLs** across three sitemaps (`post-sitemap.xml` 511, `page-sitemap1.xml` 974, `page-sitemap2.xml` 521) | VERIFIED |
| Architecture | **Radically flat — 1,770 of 2,006 URLs at depth 1.** Everything is a root-level slug | VERIFIED |
| City strategy | **952 city-bearing URLs.** Bangalore 318, Chennai 227, Pune 40, then *locality* level: Marathahalli 37, BTM 34, Electronic City 28, Kalyan Nagar 25, Jayanagar, Rajajinagar, Indira Nagar. **Mumbai only 24**, Delhi 25, Hyderabad 25, Ahmedabad 23 | VERIFIED |
| Full Stack | 51 matching URLs. Informational: `/what-is-full-stack-developer`, `/full-stack-developer-course-syllabus`, `/how-to-become-a-full-stack-web-developer`, `/java-full-stack-vs-python-full-stack`, `/full-stack-developer-salary-in-india-for-freshers-and-experienced`. Commercial: `/mean-stack-training-in-{locality}` × many | VERIFIED |
| Content formats | **90 interview-question URLs** (most in the set), 20 "vs", 18 salary, 3 fees/cost, 0 roadmap | VERIFIED |
| Topic breadth | DevOps/cloud 216, programming 294, testing 143, data-analytics/BI 135, data-science/AI 119, digital marketing 47, cyber-security 30 | VERIFIED |
| Page anatomy (`/full-stack-developer-course-syllabus`) | 3,790 words, 157 KB, **`<h1>` is literally "General"**, 7 `<h2>` — **all footer navigation** ("Students Zone", "Follow Us!", "Company", "Top Online Courses", "Locate Us!", "Top Chennai Courses", "Top Bangalore Courses"), content sits in 16 `<h3>`s, 180-char meta description, `Article` schema (not `Course`), 2 forms, 8 WhatsApp refs, 6 `tel:`, **no fee figure despite the title promising "Duration \| Fees"** | VERIFIED |
| `robots.txt` | Blocks SemrushBot, MJ12bot, GermCrawler, Sogou | VERIFIED |
| `llms.txt` | **Absent (404)** | VERIFIED |

**Read:** Besant is a South-India brand with a long tail of locality pages and an interview-question library. Its on-page quality is genuinely weak — an `<h1>` of "General" and an all-footer `<h2>` outline on a page targeting "full stack developer course syllabus" is the kind of defect that only domain strength survives.

**Threat to CDPL:** low locally (24 Mumbai URLs). Real on **national informational queries** — "what is full stack developer", "full stack developer salary in india", interview questions — where Besant has 90 pages and CDPL has 2.

**What CDPL should take:** the interview-question library concept, and the observation that locality-level pages work when each one is genuinely about that locality. **What to avoid:** flat root-level URL sprawl, and titles that promise fees the page never shows (CDPL already does this on `/software-testing-course-in-mumbai`, §6).

---

## 3. TryCatch Classes — trycatchclasses.com

**Who they are:** a **Mumbai-only** institute with an offline campus in **Borivali** — the locality adjacent to CDPL's Mira Road catchment on the Western line. **This is CDPL's most direct competitor in the set.**

| Dimension | Finding | Label |
|---|---|---|
| Sitemap size | **293 URLs**, all at depth 1, WordPress + All-in-One SEO Pro, regenerated daily | VERIFIED |
| City strategy | 61 city-bearing URLs — **Mumbai, 61 of 61.** No other city | VERIFIED |
| Full Stack | **18 URLs.** Products: `/mern-stack-training-course/`, `/java-fullstack-training-course/`, `/python-fullstack-course/`, `/dot-net-full-stack-training/`. Decision-stage content: `/how-to-choose-a-full-stack-course-in-mumbai/`, `/how-to-become-a-full-stack-developer-in-mumbai-in-2026/`, `/mern-vs-java-full-stack/`, `/full-stack-developer-interview-questions-for-freshers/`. AI-framed: `/java-full-stack-with-ai-career-roadmap-and-salary-guide-for-mumbai-students-in-2026/`, `/python-full-stack-with-ai-why-this-is-the-most-in-demand-course-for-developers-in-mumbai/`, `/ai-in-mern-stack-development-…-2026/`, `/5-full-stack-ai-projects-to-get-hired-…-2026/`, `/how-to-use-github-copilot-and-chatgpt-for-full-stack-development-…/`, `/top-5-ways-ai-is-transforming-full-stack-web-development-in-2026/` | VERIFIED |
| Content formats | 19 interview-question, **21 "vs"**, 22 roadmap/career-path, 3 salary, 1 fees | VERIFIED |
| Topic coverage | data-science/AI 66, data-analytics/BI 47, programming 34, testing 25, devops 18, full-stack 18, digital marketing 16, cyber 6 | VERIFIED |
| Course page anatomy (`/mern-stack-training-course/`) | 4,235 words, 463 KB, 30 `<h2>` + 10 `<h3>`, `<h1>` "MERN Full Stack AI Developer Training", title **"MERN Full Stack AI Developer Training - with 100% Job Guarantee"** (63 chars), meta names **Borivali, Mumbai** explicitly | VERIFIED |
| Its schema stack | `Course`, `Offer`, **`Schedule`**, `Review`, `Rating`, **`AggregateRating` 5.0 (6 ratings)**, `Person`, **`Syllabus`**, `FAQPage`, `Question`, `Answer`, `BreadcrumbList`, `Organization`, `WebPage`, `WebSite` | VERIFIED |
| Its page sections | "What you'll learn", "Our Training Process", "Key Highlights", "Master 35+ Paid tools, including AI Powered Platforms", "Skills you will gain", "Course Certification", "Students Reviews", "Student's Portfolio", "Success Stories", "FAQs", **"Companies where our students are placed"**, celebrity shout-out block | VERIFIED |
| Conversion | 2 forms / 28 inputs, 7 `tel:`, 2–3 WhatsApp, 1 mailto per page | VERIFIED |
| Home page | Title "TryCatch Classes - Best IT & Software Training Institute in Mumbai"; meta description leads with **"Get 100% Placement Guarantee"** | VERIFIED |
| `llms.txt` | **Absent (404)** | VERIFIED |

**Read:** TryCatch is doing, at 293 URLs, exactly what CDPL should be doing at 217 — a single-city focus, a tight product set, full `Course`/`Offer`/`Schedule`/`Syllabus` schema, a student-portfolio and named-employer proof layer, and a content ring of decision-stage Mumbai queries feeding each course page. Their AI framing ("MERN Full Stack **AI** Developer", "35+ paid tools including AI powered platforms") is applied to the *product name itself*, not just blog posts.

**Threat to CDPL: highest in the set.** Same metro, adjacent locality, overlapping families (data science, analytics, testing, digital marketing) and the full-stack product CDPL lacks.

**What CDPL should take:** the `Schedule` and `Syllabus` schema types; the "companies where our students are placed" block (CDPL can substantiate this with real placement-drive events, §1.3.2); the decision-stage content ring; naming the locality explicitly in titles and metas.

**What CDPL must not take:** "100% Job Guarantee" / "100% Placement Guarantee" in titles and metas, and a 5.0 `AggregateRating` built on 6 ratings. Both are unverifiable claims; CDPL has 8 pages still carrying guarantee wording and should be removing it, not adding more (§00.3.3).

---

## 4. Great Learning — mygreatlearning.com

**Who they are:** a national/global online education platform with university partnerships, a free-course funnel and a subscription product. Not a local competitor in any sense.

| Dimension | Finding | Label |
|---|---|---|
| Sitemap | **14-sitemap index.** Sampled 2,636 URLs from `gl_sitemap` (51), `gl_academy_sitemap` (1,381), `gl_tutorials_sitemap` (929), `gl_career_paths_sitemap` (66), `gl_subjects_sitemap` (209). Separate index for `/blog`, plus dedicated sitemaps for **faculties, alumni, reviews, domains, universities, skills, quicklinks** | VERIFIED |
| Architecture | **Deep** — 1,029 URLs at depth 3, 1,296 at depth 4. `/academy/learn-for-free/courses/{slug}`, `/academy/premium/{slug}`, `/academy/career-paths/{slug}` | VERIFIED |
| City pages | **Zero.** No locality targeting at all | VERIFIED |
| Full Stack | 8 non-blog URLs: `/academy/premium/full-stack-web-development-with-mern-stack`, plus free-course variants (`become-full-stack-developer`, `mern-stack-fundamentals`, `mean-stack-fundamentals`, `roadmap-to-java-full-stack-developer`, `end-to-end-full-stack-web-development`), `/academy/career-paths/full-stack-developer`, `/full-stack-web-development/free-courses` | VERIFIED |
| Content formats | 931 blog/tutorial URLs, 68 career-paths, only 3 interview-question and 7 "vs" in the sampled sets | VERIFIED |
| Topic breadth | data-science/AI 202, programming 243, devops/cloud 175, analytics/BI 126, testing 60, cyber 48, digital marketing 38 | VERIFIED |
| Page anatomy (`/academy/premium/full-stack-web-development-with-mern-stack`) | 6,230 words, 762 KB, 13 `<h2>`, `<h1>` "MERN FullStack Developer Course", title 56 chars, meta 174 chars, **`Course` + `CourseInstance` + `Offer` + `Person` + `Audience` + `EducationalOccupationalCredential` schema** — the cleanest schema in the set — ₹999 subscription price shown, 4 forms / 45 inputs, named instructors, "Guided Projects", "Our Learners Experience", FAQ | VERIFIED |
| Conversion | **No WhatsApp, no `tel:`** — pure self-serve digital funnel | VERIFIED |
| `llms.txt` | Present (200) | VERIFIED |

**Read:** a different business model, not a different institute. Free courses and tutorials capture top-of-funnel at enormous scale; a ₹999 subscription converts it. Their `reviews.xml`, `faculties.xml`, `alumni.xml` and `universities.xml` sitemaps show entity-building as deliberate architecture.

**Threat to CDPL:** real but bounded — **informational SERPs only**. Great Learning will own "what is X", "X tutorial" and "free X course" queries. It cannot compete for "software testing course in Mira Road" or "classroom batch in Borivali", and it offers no classroom, no WhatsApp and no phone.

**What CDPL should take:** the exemplary `Course` + `CourseInstance` + `Offer` + `Audience` + `EducationalOccupationalCredential` schema pattern (CDPL already emits `Course`/`CourseInstance` on 67 pages — the gap is `Audience` completeness and honest `Offer` data); and dedicated sitemaps/pages for *entities* (faculty, alumni, reviews).

**What CDPL should not take:** chasing free-course and tutorial breadth. That is a funnel CDPL has no product to monetise.

---

## 5. Rahul Shetty Academy — rahulshettyacademy.com

**Who they are:** a personal-brand testing academy with global reach (its own meta descriptions cite "137K+ students, 4.6 rating" for one course). **The most instructive competitor in the set, and the most direct threat to CDPL's core identity.**

| Dimension | Finding | Label |
|---|---|---|
| Sitemap size | **50 URLs. Total.** No blog. No city pages. 35 at depth 1, 13 at depth 2 | VERIFIED |
| Architecture | Three clusters: an **`/interview-questions/` hub with 13 topic children** (Playwright JS/TS, Playwright Python, JavaScript/TypeScript, Python, API testing, behavioural, coding logic, **gen-ai-agents**, **testing-ai-systems**, Selenium, SQL, Java); ~25 course pages named for exact long-tail queries; `/learning-paths`, `/course-library`, `/mentorship`, `/practice`, `/about/rahul-shetty`, `/about/rahul-shetty/press` | VERIFIED |
| Course slugs | `/playwright-javascript-typescript-automation`, `/selenium-webdriver-java-automation`, `/rest-api-testing-rest-assured-java`, `/postman-api-testing-automation`, `/cypress-automation-testing-javascript`, `/appium-mobile-testing-android-ios`, `/cucumber-bdd-selenium-java`, `/k6-performance-testing-javascript`, `/system-design-test-architect-qa-engineers` | VERIFIED |
| **AI-testing cluster** | `/generative-ai-agents-qa-automation`, `/agentic-ai-multi-agent-workflows`, `/rag-llm-ai-test-automation`, `/langchain-framework-ai-systems-rag`, `/machine-learning-ai-model-testing`, **`/istqb-ai-testing-ct-ai-certification`**, **`/istqb-genai-testing-ct-genai-certification`**, `/ai-testing-learning-path` | VERIFIED |
| Full Stack angle | 3 pages, all QA-framed: `/java-full-stack-qa-automation-engineer`, `/javascript-full-stack-qa-automation-engineer`, `/python-full-stack-qa-automation-engineer` | VERIFIED |
| **Rendering** | **Fully client-rendered.** Raw HTML is **10–11 words**, **no `<h1>`**, **no `<h2>`**, no body copy. Only `<title>`, meta description and JSON-LD are server-delivered | VERIFIED |
| Its schema | `WebSite`, `SearchAction`, `EducationalOrganization`, `Person`, `Review`, `Rating`, **`AggregateRating` 5.0 with no rating count**, `ItemList`, `SiteNavigationElement` | VERIFIED |
| Titles / metas | Long and benefit-dense: *"Top 50 API Testing Interview Questions & Answers — Rahul Shetty Academy"* (75 chars); meta descriptions run 184–223 chars and pack social proof and curriculum ("AI Agents, MCP Servers, BDD, CI/CD — 137K+ students, 4.6 rating, 25+ hours") | VERIFIED |
| Conversion | **0 forms, 0 `tel:`, 0 WhatsApp, 0 mailto** — the funnel is entirely off-site (course platform) | VERIFIED |
| `llms.txt` | Present (200) | VERIFIED |

**Read — and this is the single most strategically useful finding in the cycle:** RSA holds the testing-authority position in India with **50 URLs**. No blog, no city pages, no volume. Its leverage is (a) a tight topical architecture where every URL is an exact long-tail query, (b) an interview-questions hub that captures the whole preparation journey, (c) first-mover coverage of AI-in-testing including the two new ISTQB AI certifications, and (d) a personal brand with an `/about/rahul-shetty/press` page.

**Its two exploitable weaknesses:**

1. **Client-rendered content.** A crawler or AI retriever that does not execute JavaScript sees a title and nothing else. CDPL's testing pages are server-rendered at 2,484–4,164 words. On any retrieval path without JS execution, CDPL has content and RSA has none.
2. **No local presence, no campus, no classroom, no placement support, no Indian locality signal.** For "software testing institute near me", "classroom batch Mira Road" or "ISTQB training partner Mumbai", RSA is structurally absent.

**What CDPL should take:** the architecture lesson — depth beats breadth in a specialism; the `/interview-questions/{topic}` hub pattern; the AI-in-testing cluster (CDPL has an ISTQB relationship and can legitimately cover CT-AI and CT-GenAI); and benefit-dense meta descriptions.

**What CDPL should not take:** an `AggregateRating` of 5.0 with no count, and client-side rendering of money content.

---

## 6. Conversion-element comparison — VERIFIED

Measured on the sampled course/landing pages.

| | Naresh IT | Besant | TryCatch | Great Learning | Rahul Shetty | **CDPL** |
|---|---|---|---|---|---|---|
| Forms on course page | 13 | 2 | 2 | 4 | 0 | **1** (all 26 pages ✅) |
| Form inputs | 44 | 8 | 28 | 45 | 0 | — |
| `tel:` links | 3 | 6 | 7 | 0 | 0 | ✅ all 26 |
| WhatsApp | 12 | 8 | 2–3 | 0 | 0 | ✅ all 26 |
| Fee figure on page | No | No (despite title) | No (schema `Offer` only) | **Yes (₹999)** | No | **1 of 26** ⚠ *(corrected — [20 §1](20-report-xlsx-findings.md))* |
| Named batch dates | "New/Upcoming Batches" block, no dates | No | `Schedule` schema | No | No | **No** |
| Named trainers | Yes | Barely (1 mention) | Yes (`Person`) | **Yes** | Yes (founder) | Generic section |
| Student portfolio / placed-companies block | "Hire From Us" | No | **Yes, both** | "Learners Experience" | No | Testimonials only |
| Course schema | **None** | `Article` | **Full** | **Full + Audience** | None (page-level) | `Course`+`CourseInstance`+`FAQPage` on 67 pages |
| Self-serving rating | No | No | **5.0 (6)** | No | **5.0 (no count)** | **4.9/425 or 4.8/432 — inconsistent** |

**CDPL's position after this month's fixes is competitive on conversion mechanics and ahead on schema** — better than Naresh IT (no schema), Besant (wrong schema) and RSA (no on-page funnel). The three remaining gaps are **named batch dates**, **named trainers with `Person` schema**, and the **placed-companies proof block** — and CDPL can substantiate the last one with real placement-drive events that competitors cannot match.

## 7. Where size is misleading — INFERRED from verified evidence

| Competitor | Looks strong because | Is actually weak at |
|---|---|---|
| Naresh IT | 2,401 URLs, 2,189 posts | Course pages have no schema and no `<h1>`; headings are bare module names; no fees; no city targeting outside Hyderabad |
| Besant | 2,006 URLs, 952 city pages | `<h1>` "General" on a money page; `<h2>`s are footer nav; `Article` schema on a course page; title promises fees it does not show; Mumbai presence is 24 URLs |
| Great Learning | 2,636+ URLs, perfect schema | Zero local capability; no phone, no WhatsApp, no classroom — cannot serve a Mira Road walk-in enquiry |
| TryCatch | Tight, well-built, local | 293 URLs total; rating is 5.0 from 6 reviews; leans on unverifiable "100% guarantee" claims that are a policy and consumer-protection risk |
| Rahul Shetty | Global testing authority | Content invisible without JavaScript; no local signal; no campus; no placement service; rating has no count |

**Conclusion.** No competitor in this set is simultaneously strong on *specialist testing authority* and *Mira Road–Borivali–Thane local presence*. Great Learning and Besant cannot go local; TryCatch is local but generalist and overclaims; Rahul Shetty is specialist but has no India-local footprint and no server-rendered content; Naresh IT is neither. **That quadrant is the position CDPL should take**, and §3 sets the query-level boundaries for it.
