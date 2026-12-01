# 24 · Search Console report — November 2026

**Property:** `https://www.cinutedigital.com/` · **Search type:** Web
**Period:** 1–28 Nov 2026 (last day with final data; 29–30 Nov were still provisional when this was pulled on 30 Nov 2026)
**Compared with:** 1–28 Oct 2026 (same calendar days) and 1–28 Nov 2025 (year on year)
**Source:** Google Search Console API, pulled with `scripts/gsc-api-monthly.mjs`. Raw rows are in `data/gsc-*-2026-11-vs-10.csv` and `data/gsc-daily-2026-10-11.csv`.

---

## Summary

Google showed the site **29% more often** than in October, but clicks **fell 10%**. The new impressions came from blog posts and from course pages that rank on page 3–5, and neither earns clicks. Non-brand search is still almost absent: **15 clicks** all month, the same as October.

The whole click drop is on the **homepage** (66 → 49). The brand query `cinute digital` slipped from position 1.7 to 2.3 and lost impressions, so check what now ranks above the site for its own name.

## Headline numbers

| Metric | Nov 1–28, 2026 | Oct 1–28, 2026 | Change vs Oct | Nov 1–28, 2025 | Change vs last year |
|---|---:|---:|---:|---:|---:|
| Clicks | **134** | 149 | **−10.1%** 🔻 | 137 | −2.2% |
| Impressions | **15,829** | 12,266 | **+29.0%** ✅ | 11,160 | +41.8% |
| CTR | **0.85%** | 1.21% | −0.36 pts 🔻 | 1.23% | −0.38 pts |
| Average position | **19.9** | 18.2 | 1.7 lower 🔻 | 15.7 | 4.2 lower |

CTR and position fell **because** impressions grew on pages that rank deep. More low-ranked impressions pull the average down even when no page actually lost ground. Read them together with the page tables below, not on their own.

## Where the clicks came from

| Clicks from | Nov 2026 | Oct 2026 | Nov 2025 |
|---|---:|---:|---:|
| Brand queries (`cinute`, `cdpl`) | 54 | 58 | 57 |
| Non-brand queries | 15 | 15 | 11 |
| Queries Google hides (too rare to report) | 65 | 76 | 69 |
| **Total** | **134** | **149** | **137** |

- **About half of all clicks (65 of 134) come from queries Google hides.** These are long-tail and rare searches. The query tables below therefore cover only half the clicks; the page tables cover all of them.
- **Non-brand impressions rose 36%** (6,464 → 8,796) but non-brand clicks stayed at 15. That is a non-brand CTR of **0.17%**. The site is visible for generic topics but not ranking high enough for people to click.
- The brand rule counts any query containing `cinute` or `cdpl`, so `cdpl full form` is counted as brand.

## Daily trend

| | Clicks/day (avg) | Impressions/day (avg) |
|---|---:|---:|
| Nov 1–7 | 5.1 | 430 |
| Nov 8–14 | 3.3 | 468 |
| Nov 15–21 | 6.0 | 595 |
| Nov 22–28 | 4.7 | 768 |

Impressions climbed through the month and the last week was **79% above the first**. Best click days were Nov 16 (12) and Nov 4 (10). Nov 9 had none. Full daily rows: `data/gsc-daily-2026-10-11.csv`.

## Top pages by clicks

| Page | Clicks | Oct | Impressions | Oct | CTR | Position |
|---|---:|---:|---:|---:|---:|---:|
| `/` (homepage) | **49** | 66 | 820 | 899 | 6.0% | 8.5 |
| `/blog/python-oop-concepts-beginners` | 16 | 14 | 2,458 | 1,810 | 0.7% | 9.9 |
| `/courses` | 16 | 8 | 256 | 373 | 6.3% | 3.1 |
| `/services/sttp` | 6 | 6 | 2,323 | 2,014 | 0.3% | 5.7 |
| `/blog/manual-testing-test-scenarios-cases-suites` | 3 | 1 | 312 | 158 | 1.0% | 20.8 |
| `/jobs/careers` | 3 | 8 | 230 | 319 | 1.3% | 3.1 |
| `/courses/software-testing-course/manual-testing-course` | 3 | 3 | 159 | 91 | 1.9% | 14.0 |
| `/blog/4-pillars-of-oops-in-python` | 2 | 4 | 325 | 249 | 0.6% | 6.8 |
| `/blog/manual-testing-basics-types-real-time-examples` | 2 | 1 | 292 | 172 | 0.7% | 11.3 |
| `/courses/bi-courses/masters-in-data-engineering` | 2 | 1 | 218 | 163 | 0.9% | 32.9 |
| `/contact-us` | 2 | 1 | 174 | 296 | 1.1% | 2.3 |
| `/?utm_medium=organic&utm_campaign=gbp&utm_source` | 2 | 0 | 118 | 0 | 1.7% | 6.4 |
| `/software-testing-course-in-mumbai` | 2 | 0 | 100 | 50 | 2.0% | 16.8 |
| `/blog/what-are-oop-concepts-in-java-beginners-guide-2026` | 2 | 0 | 78 | 0 | 2.6% | 8.7 |
| `/blog/flask-vs-django-how-to-build-your-first-python-web-app-in-2026-beginner-s-guide` | 2 | 0 | 57 | 74 | 3.5% | 11.4 |

Only **44 of 250** pages with impressions earned a click.

## Pages Google shows but nobody clicks

These have the most impressions and few or no clicks. Most are commercial course pages ranking on page 3–6.

| Page | Impressions | Oct | Clicks | Position |
|---|---:|---:|---:|---:|
| `/blog/easy-rest-assured-api-testing-guide` | 696 | 513 | 1 | 16.9 (was 13.0) |
| `/digital-marketing-course-in-mumbai` | 650 | 715 | 0 | 51.6 |
| `/courses/bi-courses` | 514 | 240 | 0 | 47.7 |
| `/courses/software-testing-course/advance-software-testing` | 460 | 403 | 0 | 33.6 (was 27.5) |
| `/blog/flask-vs-django-python-framework` | 391 | 36 | 0 | 6.2 |
| `/courses/artificial-intelligence-courses/prompt-engineering-course` | 315 | 146 | 0 | 41.0 |
| `/blog/advanced-dax-formulas-patterns` | 266 | 160 | 0 | 10.9 (was 16.3) |

## Top queries by impressions

| Query | Impressions | Oct | Clicks | CTR | Position | Oct pos. |
|---|---:|---:|---:|---:|---:|---:|
| sttp full form | 805 | 745 | 1 | 0.1% | 6.5 | 6.8 |
| sttp | 463 | 272 | 2 | 0.4% | 5.2 | 6.0 |
| oops concepts in python | 424 | 69 | 3 | 0.7% | 8.6 | 13.6 |
| sttp meaning | 281 | 275 | 0 | 0.0% | 7.1 | 6.7 |
| cdpl | 266 | 295 | 10 | 3.8% | 5.3 | 7.5 |
| python oops concepts | 180 | 90 | 2 | 1.1% | 8.9 | 10.4 |
| tableau vs flask | 180 | 1 | 0 | 0.0% | 3.5 | 4.0 |
| oops in python | 174 | 35 | 1 | 0.6% | 11.8 | 17.7 |
| cinute digital | 172 | 223 | **42** | 24.4% | 2.3 | **1.7** |
| flask vs tableau | 168 | 1 | 0 | 0.0% | 7.9 | 7.0 |
| which trusted formula features are best for advanced bi calculations? | 131 | 60 | 0 | 0.0% | 5.1 | 5.6 |
| tableau course in nagpur | 116 | 32 | 0 | 0.0% | 73.8 | 66.1 |
| cdpl full form | 108 | 35 | 1 | 0.9% | 9.3 | 8.8 |
| oop concepts in python | 89 | 32 | 0 | 0.0% | 8.0 | 8.6 |
| business intelligence course | 85 | 4 | 0 | 0.0% | 50.1 | 53.0 |

Only **14 queries** produced a click this month. `cinute digital` alone gave 42 of the 69 reported query clicks.

## Quick-win queries

Page-one or top-of-page-two positions (4–15) with 50+ impressions and under 2% CTR. A title, meta description or opening-answer rewrite can move these without new content.

| Query | Impressions | Clicks | Position | Ranking page |
|---|---:|---:|---:|---|
| sttp full form | 805 | 1 | 6.5 | `/services/sttp` |
| sttp | 463 | 2 | 5.2 | `/services/sttp` |
| oops concepts in python | 424 | 3 | 8.6 | `/blog/python-oop-concepts-beginners` |
| sttp meaning | 281 | 0 | 7.1 | `/services/sttp` |
| python oops concepts | 180 | 2 | 8.9 | `/blog/python-oop-concepts-beginners` |
| oops in python | 174 | 1 | 11.8 | `/blog/python-oop-concepts-beginners` |
| flask vs tableau | 168 | 0 | 7.9 | `/blog/flask-vs-django-python-framework` |
| which trusted formula features are best for advanced bi calculations? | 131 | 0 | 5.1 | `/blog/advanced-dax-formulas-patterns` |
| cdpl full form | 108 | 1 | 9.3 | `/` |
| oop concepts in python | 89 | 0 | 8.0 | `/blog/python-oop-concepts-beginners` |
| rest assured tutorial | 74 | 0 | 15.5 | `/blog/easy-rest-assured-api-testing-guide` |
| rest assured api testing tutorial | 58 | 0 | 13.1 | `/blog/easy-rest-assured-api-testing-guide` |
| pillars of oops in python | 51 | 0 | 8.5 | `/blog/4-pillars-of-oops-in-python` |

The ranking page is inferred from the page tables (the same topic, the same position range), not pulled per query.

## Devices

| Device | Clicks | Oct | Impressions | Oct | Position | Oct pos. |
|---|---:|---:|---:|---:|---:|---:|
| Desktop | 84 | 96 | 9,474 | 7,482 | 21.6 | 22.2 |
| Mobile | 50 | 53 | 6,260 | 4,715 | **17.3** | **11.7** |
| Tablet | 0 | 0 | 95 | 69 | 28.6 | 24.0 |

**Mobile average position fell from 11.7 to 17.3** while desktop held. Part of this is the new deep-ranking impressions, but the gap is large enough to check mobile rendering and Core Web Vitals on the course pages.

## Countries

| Country | Clicks | Oct | Impressions | Oct |
|---|---:|---:|---:|---:|
| India | 114 | 136 | 10,581 | 8,824 |
| United States | 4 | 3 | 1,892 | 1,396 |
| United Kingdom | 3 | 0 | 324 | 276 |
| Germany | 1 | 1 | 149 | 82 |
| Pakistan | 1 | 1 | 145 | 83 |

India gives **85% of clicks** but only 67% of impressions. Most of the overseas impressions are blog posts that will not convert into Mumbai/Thane enrolments.

---

## What to do

1. **Stop counting on the STTP definition queries.** `/services/sttp` has 2,323 impressions at position 5.7 and only 6 clicks (0.3% CTR), from `sttp full form` (805), `sttp` (463) and `sttp meaning` (281). The title and meta description already answer the definition (shipped 31 Aug 2026, commit `13fcfd12`), and CTR has not moved in three months. Google answers "full form" searches on the results page itself, so these are zero-click queries. The page is worth more as an enquiry page for colleges (add the enquiry form) than as a CTR project.
2. **Push the Python OOP post into the top 5.** `/blog/python-oop-concepts-beginners` is the biggest non-brand earner (2,458 impressions, 16 clicks, position 9.9) and `oops concepts in python` jumped from 13.6 to 8.6. Add a short answer box, a code example near the top and FAQ schema, and link it to the Python/Data courses.
3. **Find out why brand clicks to the homepage fell.** Homepage clicks went 66 → 49, and `cinute digital` slipped from 1.7 to 2.3 with fewer impressions. Search the brand name logged out and see what outranks the site (GBP panel, directories, a competitor ad).
4. **The GBP tracking URL is fine.** `/?utm_medium=organic&utm_campaign=gbp&utm_source` shows up as its own page with 118 impressions, but its canonical tag already points to the homepage (checked live, 30 Nov). Google usually merges it on its own; no change needed unless it keeps growing.
5. **The commercial course pages are not ranking.** BI courses (position 48), Digital Marketing Mumbai (52), Advanced Software Testing (34, down from 27.5), Prompt Engineering (41) get impressions but no clicks. This is the Cycle 4 content and internal-linking work, not a snippet fix; track it month by month.
6. **Check mobile ranking.** Mobile position fell 11.7 → 17.3 while desktop held. Compare mobile vs desktop for the top 10 pages in the GSC UI before acting.
7. **Ignore `tableau vs flask` / `flask vs tableau`** (348 impressions, 0 clicks). This is a mismatched comparison landing on the Flask vs Django post, and nobody searching it wants that page.

## How to read and re-run this

- **Clicks / impressions / CTR / position** are Google's own definitions. Position is the average top position across all impressions, so it moves whenever the mix of queries changes.
- Query-level rows exclude anonymised queries; page-level rows include all clicks. Page rows can add up to slightly more than the site total because Google counts one search per page shown.
- To re-run for December: edit the `P` periods at the top of `scripts/gsc-api-monthly.mjs` and run `node gsc-api-monthly.mjs`. It reads the OAuth client and `gsc-token.json` from the `SEO` folder outside the repo. Neither file may be committed.
