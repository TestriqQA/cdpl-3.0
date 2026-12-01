# 9 — Full Stack Development Course: SEO Strategy and Page Specification

**Date:** 24 November 2026 · **Priority: P1, blocked on product facts**

> ## Product status — VERIFIED
>
> **There is no Full Stack course page, route, data file, component or curriculum anywhere.** Checked this cycle:
> - `src/app/` — no full-stack route
> - `src/data/courses/` (catalog, registry, slugs) — no full-stack entry in any of the 5 families
> - **all 167 local and remote branches** — no file matching `*full-stack*` except Cycle 3's own blueprint document
> - live sitemap (217 URLs) — only 2 blog posts and 2 blog categories mention full stack
>
> Cycle 3 (9 Nov) additionally VERIFIED that "Full Stack Development" was added to the contact-form course dropdown on 27 Oct 2026 and appears in `/jobs/placements` copy — so intent to launch exists, but no curriculum, duration, fee, eligibility, trainer or placement term has been published for this cycle to read.
>
> **Consequently: every course fact below is marked `[NEEDS INPUT]`.** The SEO architecture, keyword mapping, outline, schema, AEO structure, internal linking and CTA plan are complete and ready to implement. The product facts must come from CDPL. Inventing a curriculum or a fee would be exactly the fabrication the brief forbids, and it is how the 272 dead `/web-development-course-in-{city}` URLs came to exist.

## 1. The competitive situation — VERIFIED, and it has a clock on it

### 1.1 TryCatch Classes is the immediate threat

| Fact | Detail |
|---|---|
| Their product | **"MERN Full Stack AI Developer Training"**, offline, **Borivali, Mumbai** — the adjacent locality to CDPL's Mira Road catchment on the same Western line |
| Their page | 4,235 words, 30 `<h2>`, title *"MERN Full Stack AI Developer Training - with 100% Job Guarantee"* (63 chars) |
| Their schema | `Course`, `Offer`, **`Schedule`**, **`Syllabus`**, `FAQPage`, `Person`, `Review`, `AggregateRating` 5.0 (6 ratings), `BreadcrumbList` |
| Their proof blocks | "Student's Portfolio", "Success Stories", **"Companies where our students are placed"**, "Master 35+ Paid tools, including AI Powered Platforms" |
| Their product range | `/mern-stack-training-course/`, `/java-fullstack-training-course/`, `/python-fullstack-course/`, `/dot-net-full-stack-training/` |
| Their decision-stage content ring | `/how-to-choose-a-full-stack-course-in-mumbai/`, `/how-to-become-a-full-stack-developer-in-mumbai-in-2026/`, `/mern-vs-java-full-stack/`, `/full-stack-developer-interview-questions-for-freshers/`, plus 6 AI-angle posts |

They are executing the exact playbook CDPL should run, in CDPL's catchment, with an AI-framed product name.

### 1.2 The wider field

| Competitor | Full Stack URLs | Character |
|---|---|---|
| Naresh IT | **309** (23 non-blog) | `/full-stack-courses` hub + Java, Python, .NET, React, "full stack data science", "full stack software testing", two placement-assistance variants |
| Besant | 51 | Informational (`/what-is-full-stack-developer`, `/full-stack-developer-course-syllabus`, `/java-full-stack-vs-python-full-stack`, salary) + `/mean-stack-training-in-{locality}` |
| Great Learning | 8 | `/academy/premium/full-stack-web-development-with-mern-stack` (6,230 words, exemplary schema, ₹999 subscription) + free-course variants |
| Rahul Shetty | 3 | **QA-framed**: `/java-full-stack-qa-automation-engineer`, `/javascript-…`, `/python-…` |
| **CDPL** | **0** | — |

**Note the Rahul Shetty angle** — "full stack QA automation engineer". A testing authority framing full stack through QA is the closest analogue to the differentiation CDPL should use (§11).

### 1.3 Honest expectation

Cycle 3 VERIFIED that the Google India SERP for "full stack developer course in mumbai" shows a local pack, sponsored Itvedant and Digifine, and page-one locals (Awdiz, SevenMentor, QuickXpert, RST Forum, ExcelR, FITA, Boston Institute). The national term adds Coursera, Udemy and Simplilearn.

**CDPL should not expect to rank for bare "full stack developer course" within 12 months, and this document does not plan for it.** The winnable targets are stack-qualified and locality-qualified.

## 2. Decision: build new, as a hub

### 2.1 Legacy asset decisions

| Asset | State (VERIFIED 24 Nov) | Decision |
|---|---|---|
| 272 `/web-development-course-in-{city}` URLs | 404 (`/web-development-course-in-mumbai` confirmed 404 this cycle); Cycle 3 found 185 still in Google's memory with 4,498 historic impressions | **Keep 404/410 now.** On launch day, 301 the **Mumbai, Mira Road, Thane, Pune, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Ahmedabad** variants to the pillar; leave the rest 410. A 301 to an unrelated page is a soft 404; a 301 to a real Full Stack page recovers genuine equity |
| `/blog/full-stack-developer-roadmap-6-month-plan-for-freshers` | Live, indexable | **Keep + optimise** as the roadmap spoke; link to the pillar on launch |
| `/blog/full-stack-comprehensive-guide-for-college-students` | Live; Cycle 3: 1,762 words, 562 impressions, position 10.8. **Carries placement-guarantee wording** (this cycle) | **Keep + optimise.** Remove the guarantee claim; retitle toward "Full Stack Developer Roadmap 2026 (India)"; link to the pillar |
| `/blog/category/full-stack-developer`, `/blog/category/web-development` | Live, 881 and ~1,000 words, both carry `AggregateRating` | Keep; fix descriptions (§6); strip the rating |
| Contact-form dropdown option | Live since 27 Oct | Keep — it is the only lead path until the page ships |

**Decision: build new.** Nothing existing is worth rebuilding into the pillar.

### 2.2 Architecture — one pillar, three stack sub-pages

| URL | Primary keyword | Why it is a separate page |
|---|---|---|
| `/courses/full-stack-developer-course` | full stack developer course **in Mumbai** | Generic intent, fees, placement, "which stack should I choose" |
| `/courses/full-stack-developer-course/java-full-stack` | java full stack developer course | Distinct syllabus (Core Java, Spring Boot, Hibernate + React), distinct job titles, distinct SERP |
| `/courses/full-stack-developer-course/python-full-stack` | python full stack developer course | Django/Flask + React; overlaps CDPL's existing Python audience |
| `/courses/full-stack-developer-course/mern-stack` | mern stack course in mumbai | JavaScript-only stack; **TryCatch's exact target**, and the one with local head-to-head demand |

**Cannibalisation rules** (enforcing §8.9):
- The pillar never uses "Java", "Python" or "MERN" in its title or H1.
- Each sub-page links up to the pillar in its first paragraph; the pillar links down via a "choose your stack" comparison table.
- Future city pages (`/full-stack-developer-course-in-thane` etc.) target `{city}` only and point to the **pillar**, never to a sub-page.
- **Do not reuse the `web-development` slug family.** "Web development" is weaker and more ambiguous than "full stack developer" in current SERPs, and the slug carries a 404 history.

**Do not launch `.NET full stack`** unless CDPL will actually teach it.

## 3. Pillar page specification

### 3.1 Metadata

| Element | Recommendation |
|---|---|
| **URL** | `/courses/full-stack-developer-course` |
| **Title (59)** | `Full Stack Developer Course in Mumbai – Fees & Placement` |
| **Meta description (156)** | `Full Stack Developer course in Mira Road and live online — choose Java, Python or MERN. [NEEDS INPUT: duration], [NEEDS INPUT: project count] projects, named trainers, fees with EMI.` |
| **H1** | `Full Stack Developer Course with Placement Support – Java, Python or MERN` |
| **Breadcrumb** | Home › Courses › Full Stack Developer Course |

### 3.2 Content outline (H2/H3)

The first H2 is the AEO answer block; the fee, batch and placement sections must be visible text, not inside accordions.

1. **H2 — What is a full stack developer course?** 40–60 word direct definition, then one sentence on what CDPL's version covers. *(AEO anchor)*
2. **H2 — Course at a glance.** Table: duration `[NEEDS INPUT]`, mode (Mira Road classroom / live online / hybrid) `[NEEDS INPUT]`, next batch dates `[NEEDS INPUT]`, weekly hours `[NEEDS INPUT]`, prerequisites `[NEEDS INPUT]`, certification, fee range + EMI `[NEEDS INPUT]`, placement support.
3. **H2 — Who should take this course?** H3s: Freshers and final-year students · Career switchers from non-IT · **Manual testers moving into development** (CDPL's unique audience) · Working professionals (weekend batch).
4. **H2 — Choose your stack: Java vs Python vs MERN.** Comparison table — learning curve, typical roles, Mumbai hiring demand, salary band *(sourced only)* — linking to the three sub-pages. *(AEO: comparison table)*
5. **H2 — Syllabus: what you will learn** `[NEEDS INPUT — entire section]`. Suggested module shape, to be confirmed or replaced: Foundations (HTML, CSS, Git, JavaScript ES6+) · Frontend (React) · Backend (stack-specific) · Databases (SQL + MongoDB) · APIs and authentication · **Testing (unit, integration, API testing with Postman)** · DevOps basics (Docker, CI/CD, cloud deploy) · AI-assisted development (Copilot/ChatGPT in the workflow, prompt discipline) · Capstone.
6. **H2 — Tools and technologies.** ≥12 named tools, as a logo grid **and** as body text with alt attributes.
7. **H2 — Projects you will build** `[NEEDS INPUT]`. 6–8 named projects, one-line scope, skills proven, repo or demo link where possible.
8. **H2 — Batch schedule and timings** `[NEEDS INPUT]`. Table of at least two upcoming batches (date, mode, days, time), rendered from data so it stays current, mirrored in `CourseInstance.courseSchedule`.
9. **H2 — Fees and EMI** `[NEEDS INPUT]`. Range, what is included, EMI partner, refund-policy link. If a single figure cannot be published, publish a **range** plus a "fee quote in 24 hours" form. **Never** "starts at lowest price" — the placeholder text Cycle 3 found on city pages.
10. **H2 — Placement support.** What is actually provided: resume, mock interviews, referrals, drives. Named partner companies **with permission**. Outcomes stated honestly. **No guarantee language, no percentage unless auditable** — CDPL is currently removing exactly this wording from 8 pages.
11. **H2 — Your trainers** `[NEEDS INPUT]`. 2–3 named trainers with photo, credentials, years, LinkedIn. `Person` schema.
12. **H2 — Certification.** CDPL certificate + `/cdpl-certificate-validation` link; any partner certification.
13. **H2 — Career roles and salary ranges.** Junior Full Stack Developer, React Developer, Java Backend Developer, Node.js Developer. **Salary only with a named source and month**, else omit.
14. **H2 — How to become a full stack developer: step by step.** 6 ordered steps. *(AEO: ordered list)*
15. **H2 — Student reviews.** Real, dated, named with permission; link to Justdial/GBP. **No invented reviews, no `AggregateRating` on the Organization.**
16. **H2 — Frequently asked questions.** 10–12, from §6.
17. **H2 — Book a free demo class.** Form, WhatsApp, call.

### 3.3 Content requirements table

| Block | Requirement |
|---|---|
| Definition | 40–60 words, no marketing adjectives, directly under H1 |
| Syllabus | Module → topics → hours; downloadable PDF gated by the lead form |
| Tools | ≥12 named, in text and logos |
| Projects | 6–8 real, with scope and skills |
| Duration / batch | Real dates, auto-updated, ≥2 upcoming batches |
| Prerequisites | Explicit and honest |
| Certification | What exactly, who issues, how to verify |
| Placement support | Process steps; named partners with permission; **no guarantee** |
| Trainers | Named, LinkedIn, `Person` schema |
| Fee / EMI | Range + EMI + refund link |
| Career & salary | Sourced only, source and month cited |
| FAQs | 10–12, answers 40–80 words, phrasing taken from PAA |
| Reviews | Dated, named, course-specific |
| Demo CTA | Above the fold, and after syllabus, fees and FAQ |

## 4. Keyword mapping

**✅ Volumes supplied 24 November 2026** — India, average monthly searches, with keyword difficulty 0–100. `n/a` = below the tool's reporting floor, not zero demand. `ND` = not measured. Full set: [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv).

> ### The business case is now evidenced, not argued
>
> **20,010 combined monthly searches across 9 measured keywords, at a median KD of 31%.** That is the second-largest demand pool in the cycle, at roughly half the difficulty of the BI head terms (`power bi course` 61%) or ML (`machine learning course` 70%).
>
> Two numbers decide the build order: **`python full stack developer course` 2,900 at KD 23%** and **`mern stack course` 1,900 at KD 24%**. The stack sub-pages carry the winnable volume, not the pillar. `full stack developer course` itself is 9,900 at KD 52% — real but slow, exactly as §4 originally rated it.
>
> This does **not** unblock the product decision. It quantifies what the decision is worth.

| Keyword | Type | Intent | Volume | KD | Priority | Target |
|---|---|---|---|---|---|---|
| **python full stack developer course** | PRI | COM | **2,900** | **23%** | **P1 — build first** | Python sub-page |
| **mern stack course** | PRI | COM | **1,900** | **24%** | **P1 — TryCatch's exact target** | MERN sub-page |
| **java full stack developer course** | PRI | COM | **2,900** | **35%** | **P1** | Java sub-page |
| full stack developer course | PRI, ST | COM | **9,900** | 52% | P2 — not expected to rank early | Pillar |
| **full stack developer roadmap** | INF | INF | **1,600** | **31%** | **P1 — ships before the product exists** | Existing post, refreshed / new |
| full stack developer salary in india | CAR | INF | **720** | 33% | P1 | Spoke (sourced) |
| full stack developer interview questions | Q, LT | INF | **590** | **31%** | P1 | Spoke |
| full stack developer course fees | TRX | TRX | **590** | n/a | **P1** | Pillar §9 fee section |
| how to become a full stack developer | Q | INF | **390** | 49% | P2 | Spoke |
| **full stack developer course in mumbai** | PRI, LOC | TRX | **210** | **17%** | **P1 — the pillar's own term** | Pillar |
| **full stack developer course with placement** | LT | COM | **210** | **22%** | **P1** | Pillar §10 + FAQ |
| full stack developer course fees in mumbai | TRX, LOC | TRX | 20 | n/a | P3 — a section, not a page | Pillar §9 |
| mern stack course in mumbai | PRI, LOC | COM | n/a | n/a | P2 | MERN sub-page |
| full stack developer course in mira road / borivali / thane | LOC, LT | TRX | ND | ND | P2 | Pillar, then city pages |
| full stack developer course syllabus / PDF | LT | INF | ND | ND | P1 | Pillar §5 + gated PDF |
| full stack course for freshers / after 12th / for non-IT | LT, CAR | COM | ND | ND | P1 | Pillar §3 + FAQ |
| full stack developer course online / live online | SEC | COM | ND | ND | P2 | Pillar mode section |
| how to choose a full stack course in mumbai | Q, LOC | COM | ND | ND | P1 | Pillar FAQ — **TryCatch owns this URL** |
| java full stack vs python full stack vs mern | CMP | INF | ND | ND | P1 | Pillar §4 |
| best full stack course / institute in mumbai | CMP | COM | ND | ND | P2 | Spoke (honest comparison) |
| can i learn full stack in 3 months | Q | INF | ND | ND | P2 | Pillar FAQ + spoke |
| ai full stack developer / full stack with ai | SEC | COM | ND | ND | P2 | Pillar §5 AI module — TryCatch's framing |
| from manual tester to full stack developer | LT, CAR | INF | ND | ND | P2 | Spoke — **unique to CDPL** |
| .net full stack developer course | PRI | COM | ND | ND | **P3 — no product** | — |

### 4.1 Two changes the volumes make to this plan

**1. Build order inverts.** The original plan treated the pillar as the centre and the stack pages as support. On measured difficulty it is the reverse: **Python Full Stack (2,900 / 23%) → MERN (1,900 / 24%) → Java (2,900 / 35%)**, with the pillar existing to hold them together and to own `full stack developer course in mumbai` (210 / **17%**) and `full stack developer course with placement` (210 / **22%**) — both genuinely winnable. Do not wait on the 9,900 / 52% head term.

**2. One page can ship before the product is confirmed.** `full stack developer roadmap` is **1,600 at KD 31%** and is purely informational — it describes the path, not a CDPL course. Publishing it commits CDPL to nothing, builds the topical base the pillar will later need, and **measures real demand for the product decision**. It is scheduled as Month-3 item 26 in [10-content-calendar-90-day.md](10-content-calendar-90-day.md) for exactly that reason. Everything else in this document stays blocked.

## 5. Schema

| Type | Notes |
|---|---|
| `Course` | `name`, `description`, `provider` (@id of the Organization), `teaches` (list), `coursePrerequisites`, `educationalCredentialAwarded`, `timeRequired` (ISO 8601, e.g. `P6M`), `offers` as a **range** via `priceSpecification` (`minPrice`/`maxPrice`) — **or omit if fees are confidential. Never a placeholder number** |
| `CourseInstance` (one per batch) | `courseMode` (`Online`/`Onsite`/`Blended`), `courseWorkload`, `courseSchedule` with `startDate`, `endDate`, `repeatFrequency`, `repeatCount`, `byDay`; `location` for the campus batch |
| `FAQPage` | The 10–12 FAQs, text identical to what is visible |
| `BreadcrumbList` | Home › Courses › Full Stack Developer Course (› Java Full Stack) |
| `Person` | One per named trainer, with `sameAs` → LinkedIn |
| `Syllabus` | TryCatch emits it; worth matching |
| `VideoObject` | For the demo/explainer video, with transcript |
| `Organization` | Site-wide, unchanged — **and with no `AggregateRating`** |
| **Do not add** | `Product` with self-serving ratings (TryCatch's approach — a policy violation), `Review` without real named reviewers, `HowTo` (retired by Google), `AggregateRating` on the Organization |

Example (`Course` + one instance) — placeholders must be replaced with real values:

```json
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Full Stack Developer Course",
  "description": "…",
  "provider": { "@id": "https://www.cinutedigital.com/#organization" },
  "teaches": ["HTML/CSS","JavaScript","React","Node.js","SQL","REST APIs","Git","Docker"],
  "coursePrerequisites": "[NEEDS INPUT]",
  "educationalCredentialAwarded": "CDPL Full Stack Developer Certificate",
  "timeRequired": "[NEEDS INPUT, e.g. P6M]",
  "hasCourseInstance": [{
    "@type": "CourseInstance",
    "courseMode": "Blended",
    "courseWorkload": "[NEEDS INPUT, e.g. PT8H]",
    "courseSchedule": {
      "@type": "Schedule",
      "startDate": "[NEEDS INPUT]",
      "endDate": "[NEEDS INPUT]",
      "repeatFrequency": "Weekly",
      "byDay": ["Saturday","Sunday"]
    },
    "location": { "@type": "Place", "name": "CDPL Mira Road Campus" }
  }]
}
```

## 6. AEO — questions and answer formats

Each becomes a question-phrased H2 or FAQ entry, answered in 2–3 sentences first and detail after.

| Question | Where | Answer form |
|---|---|---|
| What is a full stack developer course? | Pillar H2 #1 | 40–60 word definition |
| How much does a full stack developer course cost in Mumbai? | Pillar §9 + FAQ | Plain-sentence range |
| How long does it take to become a full stack developer? | FAQ + spoke | Direct duration, then caveats |
| Which full stack course is best for freshers: Java, Python or MERN? | Pillar §4 | Comparison table + a recommendation |
| Can I learn full stack development in 3 months? | FAQ + spoke | Honest "no, here's what 3 months gets you" |
| Do I need a coding background? | FAQ | One sentence + prerequisites |
| Is full stack development a good career in 2026? | Spoke | Sourced demand data |
| Does CDPL guarantee placement? | FAQ | **"No. Here is exactly what our placement support provides."** More trustworthy and more citable than a guarantee |
| What is the difference between full stack and web development? | FAQ | Short definition pair |
| Can a manual tester become a full stack developer? | Spoke | CDPL's unique angle |

**Formats to include:** one 40–60 word definition, two comparison tables (stacks; CDPL vs typical bootcamp), one ordered how-to list, plain-sentence fee and duration statements, and 10–12 FAQs whose phrasing comes from PAA.

## 7. GEO — citation levers

- **Entity consistency:** the pillar must state the campus locality (Mira Bhayandar) and the online option in plain words — an AI assistant answering "full stack course near Borivali" needs an explicit geography statement, not an inference.
- **Quotable facts:** a fee range, a duration and a batch date written as plain sentences are the three most-quoted attributes for course queries.
- **Named trainers with LinkedIn `sameAs`** give an AI engine a verifiable person to attribute expertise to.
- **Honest placement wording is a GEO asset, not a cost.** "CDPL does not guarantee placement; it provides X, Y, Z" is a quotable, checkable statement. "100% job guarantee" is a claim an assistant will decline to repeat — and TryCatch leads with it.
- **Add the new pages to `/llms.txt` and `/llms-full.txt`** (both already live and returning 200).
- **No claim** that llms.txt, schema or any format guarantees an AI citation. It does not.

## 8. Internal linking

**Into the pillar:** home courses grid · `/courses` hub · main navigation (new "Full Stack Development" family) · footer · `/courses/software-testing-course/java-course` and both Python course pages ("start with the language") · `/courses/software-testing-course/api-testing` ("testing is part of the stack") · the roadmap and college-students blog posts · `/jobs/placements` · future Full Stack city pages.

**Out of the pillar:** the three stack sub-pages (from the comparison table) · the fees page · `/mira-road-campus` · `/cdpl-certificate-validation` · `/cancellation-refund-policy` · the spokes below · `/contact-us`.

**Spokes to publish within 60 days of launch:**

1. Full Stack Developer Course Fees in Mumbai (2026) — what you actually pay
2. Java vs Python vs MERN: which full stack to learn first in India
3. Full stack developer salary in Mumbai 2026 — fresher to 5 years *(sourced)*
4. Full stack developer interview questions and answers, by topic
5. Can you become a full stack developer in 3 months? A realistic timeline
6. **From manual tester to full stack developer: the switch path** *(unique to CDPL)*
7. 10 full stack projects that get freshers hired
8. Full stack developer roadmap 2026 *(existing post, refreshed)*

## 9. Conversion and performance

- Lead form above the fold: name, phone, **stack of interest**, mode. WhatsApp and call sticky on mobile.
- Fee and batch sections as crawlable visible text, not accordions.
- **Page weight budget ≤250 KB HTML** — the current course template ships 504 KB median and up to 710 KB. The Full Stack pillar should be the first page on a lighter template.
- ≤15 images, all via `next/image` in WebP/AVIF; LCP image preloaded; no third-party scripts before interaction.
- Lighthouse mobile ≥90, CLS 0, INP <200 ms in lab.
- **`generate_lead` marked as a GA4 key event before launch** — otherwise the page cannot be measured at all (Cycle 3: only 19 key events in 13 months).

## 10. Launch sequence

| Step | Action | Owner | Blocker |
|---|---|---|---|
| 1 | Confirm the product: curriculum, stacks, duration, hours, mode, fees, EMI, eligibility, trainers, placement terms, batch dates | **Management** | — |
| 2 | Decide whether the AI-assisted-development module is real | Management | — |
| 3 | Build the pillar on a lighter template | Developer | Step 1 |
| 4 | Build the three stack sub-pages | Developer + Content | Step 1 |
| 5 | Add `Course` + `CourseInstance` + `FAQPage` + `Person` + `Syllabus` schema with **real** values | Developer | Step 1 |
| 6 | Add the new family to nav, footer, `/courses`, `/llms.txt`, `/llms-full.txt`, sitemap | Developer | Steps 3–4 |
| 7 | 301 the ten `web-development-course-in-{city}` variants to the pillar | Developer | Step 3 |
| 8 | Wire internal links from Java/Python/API-testing course pages and both blog posts | SEO Analyst | Step 3 |
| 9 | Publish spokes 1–4 | Content Writer | Step 3 |
| 10 | GBP post + service listing for the new course | SEO Analyst | Step 3 |
| 11 | Publish spokes 5–8; add Full Stack city pages for Thane and Borivali | Content + Developer | Step 9 |

**Do not start step 3 before step 1 is answered.** A Full Stack page with placeholder facts would repeat the web-development mistake with a better URL.

## 11. Differentiation — what CDPL can say that no competitor can

1. **Testing-first full stack.** CDPL is a testing institute: every project ships with unit, API and E2E tests, and students learn Postman and test automation as part of the stack. **No competitor page in the set says this** — and Rahul Shetty Academy's "full stack QA automation engineer" pages prove the framing has a market.
2. **Honest fees *and* batch dates on the page.** Great Learning shows a price; TryCatch emits a schedule; **nobody shows both plainly.**
3. **Named trainers with LinkedIn profiles.** Besant barely mentions a trainer; TryCatch uses `Person` schema but CDPL can match it with real campus staff.
4. **No guarantee language.** TryCatch leads with "100% Job Guarantee" in its title and meta. CDPL's advantage is being the institute that documents its placement *process* instead — more credible to a parent, more citable by an AI assistant, and not a consumer-protection exposure.
5. **The Mira Road–Borivali–Thane corridor with a real campus**, where TryCatch (Borivali) is the only local competitor and Besant has 24 Mumbai URLs.
6. **Documented college relationships** — the MoU, FDP and placement-drive event pages (§1.3.2) are proof of industry connection that no competitor in the set can replicate.
7. **The manual-tester-to-developer path.** CDPL sells both sides of it. Nobody else can write that page honestly.
