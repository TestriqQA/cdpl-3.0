# 1 — Cinute Digital: Business and Website Analysis

**Date:** 24 November 2026 · **Method:** repository source (`src/data/courses/`, `src/lib/schema-generators.ts`), live JSON-LD extraction, live sitemap, 217-page crawl. Everything in §1–§4 is VERIFIED unless marked otherwise.

## 1. Verified entity facts

Taken from the live `EducationalOrganization` JSON-LD on the home page.

| Field | Value |
|---|---|
| Brand name | CDPL – Cinute Digital |
| Legal name | Cinute Digital Private Limited |
| Founded | 2018 |
| Address | Office 203 & 204, B-Wing, 1st Floor, Shanti Shopping Centre, Opposite Mira Road Station (E) |
| Locality | Mira Bhayandar, Maharashtra 401107, IN |
| Primary phone | +91 84889 88984 |
| Secondary phone | +91 78883 83788 (present on all 217 pages) |
| Primary email | contact@cinutedigital.com |
| Founder | Sandeep Maske, `sameAs` → linkedin.com/in/sandeepmaske |
| Area served | Country: India |
| Social profiles | Facebook, LinkedIn, X, Instagram, YouTube (all five in `sameAs`) |
| Accreditation claims in org description | ISTQB Training Partner, AAA accreditation, ACTD accreditation |

**Positioning as the site states it:** an EdTech institute delivering industry-focused training in Software Testing, Data Science, AI/ML, Business Intelligence and Digital Marketing, from one campus in Mira Bhayandar, with online delivery nationally.

### 1.1 NAP defect inside structured data — VERIFIED, P2

`/contact-us` displays `+91 84-889-889-84` and `contact@cinutedigital.com` in visible text, consistent with the Organization schema. But the `FAQPage` JSON-LD **on that same page** answers the "how do I reach you" question with **`+91 98208 53250`** and **`info@cinutedigital.com`** — a phone number and an email address that appear nowhere else on the site and do not match the Organization entity.

Why it matters: structured data is a primary input to both Google's entity graph and AI retrieval. A page that emits two different phone numbers and two different emails weakens entity confidence, and NAP inconsistency is the single most common cause of local-pack suppression. Also note the visible formatting `+91 84-889-889-84` — hyphenated in groups of 2-3-3-2 — will not string-match the format used in directory citations, which complicates NAP auditing.

**Fix:** one canonical phone and one canonical email, used in visible text, in all schema, in GBP and in every citation. Decide whether `+91 78883 83788` is a deliberate second channel (admissions/WhatsApp) and if so label it as such rather than presenting two peers.

## 2. What CDPL actually sells — VERIFIED

**5 course families, 5 hub pages, 26 course detail pages.** Derived from `src/data/courses/slugs.ts` and confirmed against the live sitemap.

| Family | Hub | Course detail pages |
|---|---|---|
| Software Testing | `/courses/software-testing-course` | Manual Testing, API Testing (Postman/REST), DBMS using MySQL, ETL Testing, Advance Software Testing, Automation Testing, Advance Manual + Automation, Python, Java, SDET — **10** |
| Data Science & ML | `/courses/ds-ml-courses` | Machine Learning, Generative AI, Data Science, AI, ML using Python, Data Visualisation in R — **6** |
| Business Intelligence | `/courses/bi-courses` | Data Analytics, Data Analytics with Python, Data Analytics & Visualisation, Data Analytics with Tableau, Power BI, Masters in Data Engineering — **6** |
| Artificial Intelligence | `/courses/artificial-intelligence-courses` | Prompt Engineering — **1** |
| Digital Marketing | `/courses/digital-marketing-courses` | Digital Marketing, AI in Digital Marketing, AI Bootcamp — **3** |

**13 B2B/institutional service pages** — `/services/` + campus-to-corporate, corporate-training, custom-training, expert-talks, faculty-development, government-public-sector-training, industrial-visits, internship-program, on-job-training, sttp, train-the-trainer, workshops. This is a genuine second revenue line (colleges and employers) that the SEO strategy has so far treated as an afterthought.

**Trust and credential assets:** `/aaa-certification`, `/actd-certification`, `/istqb-registration`, `/cdpl-certificate-validation` (a working certificate-verification tool), `/reviews`, `/our-team`, `/mentors`, `/mock-test`.

**Jobs cluster:** `/jobs/careers`, `/jobs/job-openings`, `/jobs/live-jobs`, `/jobs/placements`.

**Content:** 94 blog posts, 14 blog categories, 11 author pages, 1 blog hub.

**Local:** 30 city pages (5 families × Mumbai, Mira Road, Pune, Chennai, Hyderabad, Kolkata), plus `/locations-we-serve`.

### 2.1 What CDPL does NOT sell — VERIFIED

**There is no Full Stack Development course.** No route under `src/app`, no entry in `src/data/courses/`, no slug in `slugs.ts`, nothing on any of 167 local and remote branches, and nothing in the live sitemap. The only traces are two blog posts (`/blog/full-stack-comprehensive-guide-for-college-students`, `/blog/full-stack-developer-roadmap-6-month-plan-for-freshers`) and two blog categories (`full-stack-developer`, `web-development`).

Cycle 3 (9 Nov) additionally verified that "Full Stack Development" was added to the contact-form course dropdown on 27 Oct 2026 and appears in the placements-page copy — so commercial intent to launch exists, but no product page, curriculum, duration, fee or trainer is published anywhere this cycle could read.

This has a direct consequence for §9: the Full Stack page specification is complete, but **every course fact in it is marked NEEDS INPUT**, because inventing a curriculum, duration, fee or placement term would be exactly the fabrication the brief forbids.

There is also no DevOps, cloud or cyber-security product. Competitors have all three (§2); CDPL should not chase them without a product.

## 3. The two structural assets CDPL is wasting

### 3.1 The campus page is deliberately hidden — VERIFIED, P0 for local

`/mira-road-campus` returns **HTTP 200** with **`<meta name="robots" content="noindex, follow">`** and is **absent from the sitemap**.

For an institute whose entire local-SEO case rests on one physical campus 50 metres from Mira Road station, the campus page is the single most important local landing page — the natural destination for "software testing institute in Mira Road", the page a GBP listing should link to, and the page that carries the proximity and premises signals Google uses for local-pack entry. It is currently invisible to search engines by explicit instruction. Cycle 3 flagged this on 9 November and recommended REWRITE-and-index; the state has not changed.

### 3.2 The college-partnership evidence is excluded from the sitemap — VERIFIED, P1

Event detail pages return **HTTP 200** with **`index, follow`**, but **only `/events` is in the sitemap** — not one of the detail pages. Sampled live and confirmed indexable:

| Event page | What it documents |
|---|---|
| `/events/mou-signing-between-st-francis-institute-of-technology-and-testriq-qa-lab` | A signed MoU with a named engineering college |
| `/events/internship-program-dj-sanghvi-college` | Internship programme with DJ Sanghvi |
| `/events/faculty-development-program-fdp-on-power-bi-tableau-…-bhavans-college-andheri` | FDP delivered at Bhavan's College |
| `/events/national-conference-on-applications-of-ai-…-nagindas-khandwala-college` | National conference participation |
| `/events/placement-drive-at-cinute-digital-pvt-ltd-for-tech-mahindra-and-transunion-cibil` | Named-employer placement drive |
| `/events/industrial-visit-thakur-college-of-science-commerce`, `/events/industrial-visit-viva-institute-of-technology`, `/events/business-analytics-course-at-aldel-institute-of-management`, `/events/techoutsav`, `/events/job-fair` | Documented institutional activity |

This is the **one category of content no competitor in the set can replicate**: dated, named, third-party-verifiable institutional relationships with real Mumbai colleges and employers. It is precisely the material that establishes Experience and Authoritativeness under E-E-A-T, and precisely the material an AI assistant can cite when asked "is Cinute Digital credible?".

Instead, 30 templated city pages are in the sitemap and these are not. `/events` itself is 663 words — the thinnest hub on the site.

**Fix (no new content required):** add event detail pages to the sitemap, build an indexable paginated `/events` archive so each page has an internal link path, and link the relevant event from the matching course page ("we ran this programme at X college"). Then ask each partner college for a link to its own event page — the single most credible link-acquisition route CDPL has (§11).

## 4. Site-wide template problems that affect every page

| # | Finding | Scope | Why it matters |
|---|---|---|---|
| 4.1 | Navigation and footer links are rendered as `<h2>` elements | **All 217 pages**, ~14 per page | Every page's heading outline opens with "Data Science \| Artificial Intelligence(AI) \| Software Testing Courses \| … \| Request a Callback" before any content heading. This dilutes the on-page topical signal and, more importantly, breaks heading-based chunking — the mechanism AI retrievers use to extract a passage and attribute it. Nav belongs in `<nav>` with `<ul>`/`<li>`, not `<h2>` |
| 4.2 | `AggregateRating` emitted on 47 pages | incl. `/cookies-policy`, `/cancellation-refund-policy`, `/istqb-registration`, `/cdpl-affiliate-program`, `/blog`, `/events`, `/jobs/careers`, `/jobs/job-openings`, `/about-us`, `/contact-us`, home, all 14 blog categories | Self-serving review markup on an organisation is disallowed by Google's structured-data policy; a rating on a cookie policy describes nothing. Manual-action exposure |
| 4.3 | `HowTo` schema emitted on 97 pages | incl. `/cookies-policy` | Google retired HowTo rich results. Dead payload adding weight and noise |
| 4.4 | Contradictory student/learner counts | 66 pages, five different magnitudes (600+, 500+, 5,000+, 10,000+, 25,000+) | See [00-executive-summary.md §3.1](00-executive-summary.md). Trust, conversion and entity-consistency damage |
| 4.5 | HTML weight | median course page 504 KB; home 670 KB; `/jobs/placements` 939 KB; `/blog/defect-reporting-and-tracking-in-software-testing-a-complete-guide` 1,083 KB | Mobile-first market on mid-range Android. Lab scores were good in Cycle 3 (98/100/100/100), so this is a payload problem rather than a rendering one, but it caps mobile INP headroom. Field CWV: **NEEDS DATA** |
| 4.6 | 520 empty `alt=""` attributes across 4,908 images | site-wide | Cycle 1 forensically verified these are correctly on decorative imagery (`aria-hidden` backdrop layers, avatars inside labelled buttons). **No action needed** — recorded here so it is not re-flagged as a defect each cycle |

## 5. Business model implications for the SEO strategy — INFERRED

Four facts constrain everything that follows:

1. **One campus, in Mira Bhayandar, not Mumbai.** Google treats Mira Bhayandar as a distinct locality. Mumbai-pack entry is not a realistic target; Mira Road, Bhayandar, Dahisar, Borivali and Thane packs are. The city-page set should mirror catchment reality, and the campus page must be indexable before any of it can work.
2. **Testing is the deepest product and the clearest identity.** 10 of 26 course pages, the ISTQB partnership, the mock-test tool and the certificate validator all point the same way. This is where CDPL has a defensible authority claim, and where the only serious competitor (Rahul Shetty Academy) has no local presence and client-rendered content.
3. **The B2B services line is under-exploited.** 13 service pages plus documented college and corporate programmes. "Faculty development programme", "STTP", "campus to corporate", "industrial visit" and "train the trainer" are low-competition institutional queries with high deal value and almost no content competition from the five consumer-focused competitors.
4. **Lead measurement is broken** (Cycle 3, unchanged). Until GA4 key events are fixed, every recommendation here is justified on search logic rather than on CDPL's own conversion data. That is a real limitation and it is why §15 and §17 put measurement before optimisation.
