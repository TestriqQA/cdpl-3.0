# 8 — Keyword Research and Keyword Mapping

**Date:** 24 November 2026
**Volume data:** supplied by the user 24 November 2026 for **150 of the 151 requested keywords** — see [data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv).

> ## Data notice — read first
>
> ### ✅ Volumes are now real. This document was re-prioritised because of them.
>
> Every `ND` in this document's volume and KD columns has been replaced with supplied data. **Volume** = average monthly searches, India. **KD** = keyword difficulty, 0–100, shown as the source reported it (`%`).
>
> **How to read `n/a`.** The tool returned no figure for 35 of the 150 keywords. `n/a` means *below the tool's reporting floor* (broadly under ~10 searches a month), **not zero demand**. The proof is in this very data set: all four **brand** keywords — `cinute digital`, `cinute digital reviews`, `cinute digital fees`, `cdpl mira road` — come back `n/a`, yet Cycle 3's **Google Search Console data VERIFIED 1,249 brand clicks in 16 months**. The tool is blind to them. The same caution applies to the five `n/a` locality keywords (Mira Road, Bhayandar, Dahisar, Vasai, Virar): absence of a figure is not absence of customers, and those searchers are the ones who walk into the campus.
>
> Three keywords returned an explicit **0**, which is a stronger signal than `n/a`: `api testing course`, `istqb training in mumbai`, `train the trainer programme india`.
>
> **One keyword was not measured:** `advanced excel course` — marked `ND` below. Worth a second request, since Advanced Excel is a live CDPL crash course.
>
> ### What the data changed
>
> | | Before (assumed) | After (measured) |
> |---|---|---|
> | Rank 1 priority | Fee pages | **Interview-question cluster** — 29,250 combined volume, median KD 26%, and CDPL publishes none of it |
> | Core software testing | The flagship cluster | **5,540 combined across 9 keywords, head term KD 63%** — CDPL's core product sits in a small, hard niche |
> | Analytics / BI | "Play tutorials, not course terms" | **116,670 combined.** `data analyst course` alone is **74,000**. This is now the largest demand pool CDPL has a product for |
> | Full Stack | "P2, product unconfirmed" | **20,010 combined, median KD 31%** — the business case is now evidenced, not argued |
> | Fee keywords | Uniformly high intent | **Only `power bi course fees` (1,600 / KD 11%) has scale.** `software testing course fees in mumbai` is 20 |
> | City pages | An organic-traffic play | **Confirmed not one.** Only Thane has measurable volume |
> | B2B institutional | "Low volume, uncontested" | `faculty development programme` is **1,600 at KD 15%** — the best volume-to-difficulty ratio of any commercial term in the set |
>
> ### What is still NEEDS DATA
>
> CPC was not supplied (optional). No ranking position, click, impression or CTR figure exists for these keywords — that needs **Google Search Console**, still not provided. Competitor per-keyword rankings still need Semrush/Ahrefs. See [data/method-and-data-gaps.md](../data/method-and-data-gaps.md).
>
> Keywords in the tables below that were **not in the 151-keyword request** keep `ND`. They were mapped from competitor slug evidence and are unmeasured — treat their priority as provisional.

## 1. Mapping principles

1. **One page, one primary intent, one keyword cluster.** A page's primary keyword is the one it is allowed to compete for; siblings must target a different one.
2. **Modifier discipline.** CDPL competes for national terms only with a specialism modifier (ISTQB, SDET, ETL, Playwright, API) and for broad terms only with a locality modifier.
3. **No page without a product.** Enforced after the `/web-development-course-in-{city}` episode.
4. **City pages own `{city}` only.** They never target the bare course term; they link up to the course page.
5. **Blog posts never target commercial course terms.** They target informational and comparison intent and link down to the course page.
6. **Volume decides effort, not inclusion.** A 20-volume locality term still gets a page when the campus is there and the term converts; it does not get a content programme. A 74,000-volume term gets the programme, but only where CDPL has the product.

### Keyword type legend

`PRI` primary · `SEC` secondary · `ST` short-tail · `LT` long-tail · `Q` question-based · `COM` commercial · `TRX` transactional · `INF` informational · `LOC` local · `CAR` career-intent · `CMP` comparison · `SEM` semantically related entity

---

## 2. Cluster 1 — Software Testing (CDPL's core)

### 2.0 The finding that matters most

CDPL's flagship family is, by volume, its **smallest winnable market**.

| Keyword | Volume | KD |
|---|---|---|
| software testing course | 3,600 | **63%** |
| software testing course online | 720 | n/a |
| qa course | 590 | n/a |
| software testing course with placement | 320 | 33% |
| software testing training | 170 | 56% |
| manual testing training | 110 | 33% |
| manual and automation testing course | 30 | n/a |
| qa training course | 20 | n/a |
| software testing course for freshers | 10 | n/a |
| qa testing course for beginners | n/a | n/a |
| **Cluster total** | **5,540** | median **56%** |

Compare: the **interview-question** cluster around the same subject is **29,250** at median KD **26%**, and CDPL publishes none of it. The informational layer above software testing is five times the commercial layer and a third as hard.

**Consequence.** Do not pour the content budget into variations of "software testing course". Win the informational layer, capture the demand there, and route it down to the course pages. The two keywords worth direct commercial effort are `software testing course with placement` (320 / KD 33%) — CDPL has a placement cell and an assured internship on the Master Program, so this is defensible — and `software testing course online` (720), which needs the online mode made explicit on the page.

### 2.1 Family hub — `/courses/software-testing-course`

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| software testing course | PRI, ST | COM | 3,600 | **63%** | **P2 — long game, do not expect quick movement** | `/courses/software-testing-course` |
| software testing course online | SEC | COM | **720** | n/a | **P1** | hub — mode must be stated on the page |
| qa course | SEC | COM | **590** | n/a | P1 | hub |
| software testing course with placement | LT, CAR | COM | **320** | **33%** | **P1 — best commercial ratio in the family** | hub + `/jobs/placements` |
| software testing training | SEC | COM | 170 | 56% | P2 | hub |
| qa training course | SEC | COM | 20 | n/a | P3 | hub |
| software testing course for freshers | LT, CAR | COM | 10 | n/a | P3 — fold into the hub's audience block | hub |
| qa testing course for beginners | LT | COM | n/a | n/a | P3 — fold in | hub |
| software testing course duration | Q, LT | INF | 20 | n/a | P2 — AEO answer, not a page | hub FAQ |
| software testing courses with certification | SEC | COM | ND | ND | P2 | hub |
| which software testing course is best for beginners | Q | INF | ND | ND | P2 | hub FAQ |
| software testing, QA, SDET, test automation, ISTQB, defect lifecycle | SEM | — | — | — | — | hub body |

### 2.2 Course pages

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| manual testing training | PRI | COM | 110 | 33% | P1 | `…/manual-testing-course` |
| manual testing course fees | TRX | TRX | 20 | n/a | P2 | fee section, not its own page |
| manual and automation testing course | SEC | COM | 30 | n/a | P2 | `…/advance-manual-automation-testing` |
| selenium course | PRI | COM | **480** | **30%** | **P1 — the strongest automation term** | `…/automation-testing-course` |
| selenium training | SEC | COM | 170 | 28% | P1 | same |
| automation testing course fees | TRX | TRX | 50 | n/a | P3 | fee section |
| selenium training in mumbai | SEC, LOC | TRX | 20 | n/a | P2 | same + city pages |
| automation testing with selenium course | SEC | COM | n/a | n/a | P3 — variant, same page | same |
| cypress vs selenium | CMP | INF | 170 | 29% | P2 | blog → automation page |
| **sdet course** | PRI | COM | **260** | **18%** | **P1 — lowest KD of any CDPL course term** | `…/sdet-course` *(rebuild — §6.5.2)* |
| sdet training | SEC | COM | 20 | n/a | P2 | same |
| sdet vs automation tester | CMP | INF | 30 | n/a | P2 | blog → SDET page |
| sdet course in mumbai | LOC | TRX | n/a | n/a | P3 | same |
| SDET full form | Q | INF | ND | ND | P3 | `…/sdet-course` AEO block *(currently the page's whole purpose — demote)* |
| **etl testing course** | PRI | COM | **260** | **23%** | **P1** | `…/etl-testing` |
| etl testing training | SEC | COM | 260 | 23% | P1 | same page — identical intent, do **not** build two pages |
| data warehouse testing training | SEC | COM | ND | ND | P2 | same |
| **api testing course** | PRI | COM | **0** | n/a | **P3 — demoted on data** | `…/api-testing` |
| postman course | SEC | COM | **90** | n/a | **P1 for this family** — the only API term with volume | `…/api-testing` — retitle around Postman |
| api testing course with postman | SEC | COM | n/a | n/a | P2 | same |
| rest api testing course | SEC | COM | n/a | n/a | P3 | same |
| **playwright course** | PRI | COM | **480** | n/a | **P1** | `…/playwright-course` *(new, §7.A.5 — product check)* |
| playwright training | SEC | COM | n/a | n/a | P2 | same |
| playwright automation course | SEC | COM | n/a | n/a | P2 | same |
| **ai in software testing** | PRI | COM+INF | **880** | 55% | **P1** | `…/ai-in-software-testing` *(new, §7.A.4)* |
| ai testing tools | SEC | INF | **1,600** | 66% | P2 — hard, but the biggest term in the AI-testing space | AI-in-testing hub |
| ai test automation | SEC | COM | 110 | 50% | P2 | same |
| testing ai systems | SEC | INF | 20 | n/a | P3 | same |
| llm testing | SEC | INF | n/a | n/a | P3 — too early | same |
| istqb certification training | PRI | COM | 20 | n/a | P2 | `…/manual-testing-course` + `/istqb-registration` |
| istqb certification cost in india | TRX | TRX | **590** | **34%** | **P1 — the best ISTQB term by far** | `/istqb-registration` fee block |
| istqb exam fees in india | TRX | TRX | 10 | n/a | P3 | same |
| istqb training in mumbai | LOC | TRX | **0** | n/a | P3 | same |
| istqb foundation level course | PRI | COM | n/a | n/a | P3 | same |
| **python for software testers** | PRI | COM | ND | ND | P1 | `…/python-course` *(retargeted — §6.5.1)* |
| python interview questions for testers | Q, LT | INF | 30 | n/a | P2 | blog → python page |
| **java for selenium** | PRI | COM | ND | ND | P1 | `…/java-course` *(retargeted)* |
| java selenium interview questions | Q, LT | INF | **1,900** | n/a | **P1** | blog → java page |
| **mysql / sql for testers** | PRI | COM | ND | ND | P1 | `…/dbms-course` *(retargeted)* |
| sql interview questions for testers | Q, LT | INF | **260** | **26%** | P1 | blog → dbms page |

**Two structural calls this data forces:**

1. **`api-testing` should be retitled around Postman.** `api testing course` measures **0**; `postman course` measures 90. The page keeps its URL (it has equity and internal links) but leads on the tool people actually search for. API testing stays as the subject, Postman as the hook.
2. **`etl testing course` and `etl testing training` are the same query** (both 260 / KD 23% — almost certainly the same reported cluster). One page, both phrases in the copy. Building two would be self-inflicted cannibalisation.

### 2.3 Informational and career — blog

**This is now the highest-priority cluster in the entire strategy.** 13 of 13 keywords have measurable volume, the median KD is 26%, and CDPL has **zero** interview-question or salary pages live.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| **manual testing interview questions** | Q, LT | INF | **6,600** | **16%** | **P1 — rank 1 of the whole cycle** | `/blog/manual-testing-interview-questions` *(new)* |
| **selenium interview questions** | Q, LT | INF | **3,600** | **26%** | **P1** | `/blog/selenium-interview-questions-answers` *(new)* |
| **api testing interview questions** | Q, LT | INF | **3,600** | **27%** | **P1** | `/blog/api-testing-interview-questions-postman` *(new)* |
| **playwright interview questions** | Q, LT | INF | **2,900** | **10%** | **P1 — best ratio in the entire data set** | `/blog/playwright-interview-questions` *(new)* |
| java selenium interview questions | Q, LT | INF | **1,900** | n/a | **P1** | `/blog/java-selenium-interview-questions` *(new)* |
| software testing interview questions | Q, LT | INF | **1,300** | **17%** | **P1** | `/blog/software-testing-interview-questions` *(new — the cluster hub)* |
| etl testing interview questions | Q, LT | INF | **1,000** | **17%** | **P1** | `/blog/etl-testing-interview-questions` *(new)* |
| sdet interview questions | Q, LT | INF | **480** | **27%** | P1 | `/blog/sdet-interview-questions` *(new)* |
| sql interview questions for testers | Q, LT | INF | 260 | 26% | P1 | `/blog/sql-interview-questions-for-testers` *(new)* |
| istqb sample questions | Q, LT | INF | 170 | 25% | P1 | `/blog/istqb-foundation-exam-questions-practice` *(new)* |
| python interview questions for testers | Q, LT | INF | 30 | n/a | P2 | fold into the SQL/Python post |
| **playwright vs selenium** | CMP | INF | **1,900** | **30%** | **P1** | `/blog/playwright-vs-selenium-2026` *(new)* |
| manual vs automation testing | CMP | INF | **590** | **32%** | P1 | existing post — optimise |
| cypress vs selenium | CMP | INF | 170 | 29% | P2 | new post |
| software tester salary in india | CAR | INF | **260** | **23%** | **P1** | `/blog/software-tester-salary-in-india` *(new)* |
| qa engineer salary in india | CAR | INF | 170 | 16% | P1 | same post — one salary post per role family, not per phrase |
| automation tester salary in india | CAR | INF | 140 | 14% | P1 | `/blog/automation-tester-sdet-salary-india` *(new)* |
| sdet salary in india | CAR | INF | 140 | 21% | P1 | same post |
| software tester salary in mumbai | CAR, LOC | INF | 10 | n/a | P3 — a section, not a post | same post |
| is software testing a good career | Q, CAR | INF | **210** | **27%** | P1 | career roadmap post |
| how to become a software tester | Q, CAR | INF | 110 | 16% | P1 | same post |
| software testing career roadmap | Q, CAR | INF | n/a | n/a | P2 | same post |
| will ai replace software testers | Q | INF | n/a | n/a | P2 — AEO/GEO value regardless of volume | `/blog/will-ai-replace-software-testers` *(new)* |
| ai for qa engineers | Q | INF | n/a | n/a | P3 | AI-in-testing hub |
| istqb ct-ai certification | PRI | COM | n/a | n/a | P3 — too early | AI-in-testing hub |
| istqb vs other testing certifications | CMP | INF | n/a | n/a | P3 | `/istqb-registration` |
| classroom vs online training | CMP | INF | n/a | n/a | P3 — AEO answer only | hub FAQ |
| what is software testing | Q, ST | INF | ND | ND | P2 | existing post |
| manual tester to automation career switch | CAR, LT | INF | ND | ND | P2 | `/blog/manual-tester-to-automation-engineer-roadmap` *(new)* |
| **software testing course fees in mumbai** | TRX, LOC | TRX | **20** | n/a | **P2 — demoted; make it a section, not a page** | `/courses/software-testing-course` fee block |
| software testing course fees in india | TRX | TRX | n/a | n/a | P3 | same |
| qa course fees | TRX | TRX | 20 | n/a | P3 | same |

**The fee-page plan changes.** Cycle 4 originally specified four family fee pages at rank 1. The measured fee volumes are: `power bi course fees` **1,600 / KD 11%**, `istqb certification cost in india` **590 / KD 34%**, `full stack developer course fees` **590**, `digital marketing course fees in mumbai` **390 / KD 51%**, `data science course fees in mumbai` **110**, and `software testing course fees in mumbai` **20**. So: build **one fee page for BI/Power BI**, put ISTQB cost into `/istqb-registration`, and keep software-testing and data-science fees as **sections on the course pages** with the price, the asterisk and the disclaimer from [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md). A dedicated page for a 20-volume keyword is not worth the cannibalisation risk it creates.

### 2.4 Local

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| **software testing course in thane** | PRI, LOC | TRX | **320** | **18%** | **P1 — the only locality term with real volume** | new city page *(§7.A.9)* |
| software testing classes near me | LOC, Q | TRX | **230** | 38% | **P1 — GBP, not a page** | `/mira-road-campus` + GBP *(§14)* |
| software testing institute in mumbai | SEC, LOC | TRX | 20 | n/a | P2 | `/software-testing-course-in-mumbai` |
| software testing course in borivali | PRI, LOC | TRX | 20 | n/a | P2 | existing city page |
| software testing institute in mira road | SEC, LOC | TRX | n/a | n/a | **P1 despite `n/a`** — the campus is there and Cycle 3 measured real clicks | `/mira-road-campus` *(must be indexed first)* |
| software testing course in bhayandar | PRI, LOC | TRX | n/a | n/a | P2 — catchment, not volume | existing city page |
| software testing course in dahisar | PRI, LOC | TRX | n/a | n/a | P2 — catchment | existing city page |
| software testing course in vasai | PRI, LOC | TRX | n/a | n/a | P3 | existing city page |
| software testing course in virar | PRI, LOC | TRX | n/a | n/a | P3 | existing city page |
| best institute for software testing in mumbai | LOC, CMP | COM | n/a | n/a | P3 | `/reviews` |
| software testing course in mira road | PRI, LOC | TRX | ND | ND | **P1** | `/software-testing-course-in-mira-road` — Cycle 3: ranked **position 3.6 while noindexed** |
| software testing course in mumbai | PRI, LOC | TRX | ND | ND | P1 | `/software-testing-course-in-mumbai` |

**Read this table carefully before concluding the city pages are worthless.** Nine of twelve locality terms are `n/a` or 20. But Cycle 3's GSC data VERIFIED that `/software-testing-course-in-mira-road` **ranked at position 3.6 while carrying a `noindex` tag**, and that brand terms the same tool calls `n/a` produced 1,249 real clicks. The honest conclusion is the one Cycle 4 already reached and this data confirms:

- **City pages are a local-pack and conversion asset, not an organic-traffic programme.** Do not build 30 more.
- **Thane is the exception** — 320 / KD 18% for testing and **480 / KD 9%** for data science justifies one proper Thane page, the single best local opportunity in the set.
- **`software testing classes near me` (230 / KD 38%) is won in Google Business Profile**, not with a page. That moves budget from content to §14.

---

## 3. Cluster 2 — Data Science & ML

Measured total **18,360**, median KD **56%** — real demand, genuinely hard. The earlier strategic constraint holds, and now has numbers behind it.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| machine learning course | PRI | COM | **12,100** | **70%** | **P3 — do not chase** | `…/machine-learning-course` |
| nlp course | SEC | COM | **2,410** | **36%** | **P2 — the soft spot in this cluster** | `…/generative-ai-course` or its own section |
| data science course in mumbai | PRI, LOC | TRX | **1,600** | **56%** | **P1** | `/data-science-course-in-mumbai` |
| deep learning course | SEC | COM | 880 | 70% | P3 | same page as NLP |
| r programming course | PRI | COM | **720** | **21%** | **P2 — lowest KD in the cluster, and CDPL has the product** | `…/data-visualization-in-r-programming` |
| **data science course in thane** | PRI, LOC | TRX | **480** | **9%** | **P1 — the single best local keyword found** | new Thane page *(§7.A.9)* |
| machine learning with python course | SEC | COM | 480 | n/a | P2 | `…/machine-learning-using-python` |
| machine learning course in mumbai | PRI, LOC | TRX | 170 | 43% | P1 | city page + course page |
| data science course fees in mumbai | TRX, LOC | TRX | **110** | 53% | **P2 — a fee section, not a page** | `/courses/ds-ml-courses/data-science-course` |
| data scientist salary in india for freshers | CAR | INF | 110 | 36% | P1 | `/blog/data-scientist-salary-in-india-freshers` *(new)* |
| data science and machine learning course | PRI | COM | ND | ND | P2 | `/courses/ds-ml-courses/data-science-course` |
| data science vs machine learning vs ai | CMP | INF | ND | ND | P2 | existing post |
| can i become a data scientist in 3 months | Q | INF | ND | ND | P2 | new post — Cycle 3: the legacy URL with **2,011 sessions** on this topic is dead; this post becomes its 301 target |
| data science interview questions for freshers | Q, LT | INF | ND | ND | P2 | new post |

**`r programming course` at 720 / KD 21% is the quiet win here** — CDPL already has `data-visualization-in-r-programming` live, almost nobody is competing, and no rebuild is needed. It is the cheapest page-level gain in the cluster.

---

## 4. Cluster 3 — Business Intelligence & Analytics

**116,670 combined — the largest demand pool CDPL has a product for**, and it was being treated as a secondary family.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| **data analyst course** | PRI, ST | COM | **74,000** | **44%** | **P1 — the biggest keyword in the set, and KD is only 44%** | `/courses/bi-courses/data-analytics` |
| power bi course | PRI, ST | COM | **22,200** | 61% | P2 — hard head term, pursue via the long tail | `/courses/bi-courses/power-bi-course` |
| data analytics course | PRI, ST | COM | **6,600** | 63% | P2 | `/courses/bi-courses/data-analytics` |
| **sql course** | PRI | COM | **6,600** | **23%** | **P1 — 6,600 at KD 23% is the best volume-to-difficulty pair in the whole set** | `/courses/bi-courses/…` SQL page *(see note)* |
| power bi training | SEC | COM | 2,400 | 67% | P3 | Power BI page |
| **power bi vs tableau** | CMP | INF | **1,300** | **32%** | **P1** | `/blog/power-bi-vs-tableau-2026` *(optimise — 3 clicks on 5,871 impressions)* |
| **power bi course fees** | TRX | TRX | **1,600** | **11%** | **P1 — the only fee keyword that justifies its own page** | `/courses/bi-courses/fees` *(new)* |
| data engineering course | PRI | COM | 1,000 | 59% | P2 | `…/masters-in-data-engineering` |
| data analytics course in mumbai | PRI, LOC | TRX | **480** | n/a | **P1** | `/courses/bi-courses/data-analytics` + city pages |
| mysql course | SEC | COM | 480 | 41% | P2 | `…/dbms-course` |
| big data course | PRI | COM | 480 | 41% | P2 ⚠ **no live CDPL page** — see §4.1 | — |
| data analyst vs data scientist | CMP | INF | **480** | 38% | P1 | new post |
| tableau training | SEC | COM | 390 | 64% | P3 | `…/data-analytics-with-tableau` |
| **power bi course in mumbai** | PRI, LOC | TRX | **210** | **11%** | **P1 — 11% KD on a city term with real volume** | Power BI page + city pages |
| tableau course in mumbai | PRI, LOC | COM | 30 | n/a | P2 | `…/data-analytics-with-tableau` |
| data analytics course fees in mumbai | TRX, LOC | TRX | 20 | n/a | P3 — fold into the BI fees page | `/courses/bi-courses/fees` |
| excel course in mumbai | PRI, LOC | COM | 20 | n/a | P2 | `…/data-analytics-and-visualization` |
| advanced excel course | PRI | COM | **ND — not measured** | ND | **re-request** | `…/data-analytics-and-visualization` |
| **power bi interview questions** | Q, LT | INF | **6,600** | **23%** | **P1 — ties with manual testing as the top informational keyword** | `/blog/power-bi-interview-questions` *(new)* |
| data analyst interview questions for freshers | Q, LT | INF | **390** | **29%** | P1 | `/blog/data-analyst-interview-questions-freshers` *(new)* |
| data analyst salary in mumbai | CAR, LOC | INF | 110 | 23% | P1 | new post |
| power bi developer salary in india | CAR | INF | 140 | 25% | P1 | same post |
| data analytics with python course | PRI | COM | ND | ND | P1 | `…/data-analytics-python` |
| business intelligence course | ST | COM | ND | ND | P3 | `/courses/bi-courses` |
| dax, power query, star schema, measures, row-level security | SEM | — | — | — | — | Power BI page body |

### 4.1 Two decisions this cluster needs

**1. `sql course` — 6,600 at KD 23%.** CDPL teaches SQL inside `dbms-course` (positioned for testers) and inside the analytics courses. Nothing on the site targets the plain term. This is the cheapest large win available: one properly built SQL page, 6,600 monthly searches, difficulty a quarter of the way up the scale. **Recommendation: build it**, positioned as SQL for data analysts and testers, linking down to both families. Needs a product decision — is SQL sellable as a standalone short course?

**2. `data analyst course` — 74,000 at KD 44%.** This dwarfs everything else and CDPL has a real product for it. 44% is not easy, but it is far softer than `power bi course` (61%) or `machine learning course` (70%). The play is not to point the existing page at it and hope — it is to build the topical depth that a 74,000-volume term requires: the interview-question post (390), the salary post (110), the `data analyst vs data scientist` comparison (480), the fees page (1,600 via Power BI), and `sql course` (6,600) all feeding one strong `data-analytics` hub. **That cluster, built together, is the highest-ceiling move in this strategy.**

**3. `big data course` — 480 / KD 41%, no page exists.** `CDPL Course Details.xlsx` lists a "Big Data Engineering" course with no live URL (noted in [19-pricing-and-batches-spec.md](19-pricing-and-batches-spec.md)). The volume is modest but the product apparently exists. Decide: publish the page or drop the course from the catalogue.

---

## 5. Cluster 4 — Digital Marketing

Measured **3,860** across 7 keywords, median KD **51%**. The earlier "hyper-local only" rating was broadly right, but **the two best keywords here are informational, not local**.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| **digital marketing interview questions** | Q, LT | INF | **1,300** | **26%** | **P1** | `/blog/digital-marketing-interview-questions` *(new)* |
| **digital marketing salary in india** | CAR | INF | **1,300** | **21%** | **P1** | `/blog/digital-marketing-salary-in-india` *(new)* |
| digital marketing course fees in mumbai | TRX, LOC | TRX | **390** | 51% | P2 | DM course page fee section |
| digital marketing institute in mumbai | PRI, LOC | TRX | **390** | 53% | P2 | `/digital-marketing-course-in-mumbai` |
| ai in digital marketing course | PRI | COM | **390** | n/a | **P1** | `…/ai-in-digital-marketing` |
| digital marketing course in mira road | PRI, LOC | TRX | **90** | n/a | **P1** | `/digital-marketing-course-in-mira-road` |
| digital marketing course with ai | PRI | COM | n/a | n/a | P2 | `/courses/digital-marketing-courses/digital-marketing-course` |
| digital marketing for business owners | LT | COM | ND | ND | P2 | same *(distinct audience — keeps the two pages apart)* |
| ai digital marketing bootcamp | PRI | COM | ND | ND | P2 | `…/ai-bootcamp` |
| digital marketing course in {chennai/kolkata/hyderabad} | LOC | TRX | ND | ND | **P3 — consolidate** | Cycle 3: 316–344 impressions, 2 clicks → 301 to the DM course page |

> **Correction to an earlier cycle finding.** `20-report-xlsx-findings.md` §2 reported `Digital Marketing courses` at **14,800 / KD 0.24** from `CDPL Report.xlsx` and this document's previous revision called it "softer than assumed, deserves a national attempt". That row measured the plural generic **"digital marketing courses"**. The present data set did not include that exact phrase, so **the 14,800 figure stands unchallenged but also unconfirmed** — it is a different keyword from the seven above. The national attempt is still worth testing, but it rests on one row from a different export, not on this one. **Re-request `digital marketing course` and `digital marketing courses` to settle it.**

---

## 6. Cluster 5 — Full Stack Development

⚠ **No product exists.** Full detail in [09-full-stack-course-strategy.md](09-full-stack-course-strategy.md). **Do not publish until Management confirms the product.**

**The data now makes the business case.** 20,010 combined volume, median KD **31%** — the second-largest pool in the set at roughly half the difficulty of the BI head terms.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| full stack developer course | PRI, ST | COM | **9,900** | 52% | P2 — do not expect page 1 early | pillar |
| **java full stack developer course** | PRI | COM | **2,900** | **35%** | **P1** | `/…/java-full-stack` |
| **python full stack developer course** | PRI | COM | **2,900** | **23%** | **P1 — best commercial ratio in the cluster** | `/…/python-full-stack` |
| **mern stack course** | PRI | COM | **1,900** | **24%** | **P1** — TryCatch's exact target | `/…/mern-stack` |
| full stack developer roadmap | Q, INF | INF | **1,600** | **31%** | **P1** | `/blog/full-stack-developer-roadmap` *(new)* |
| full stack developer salary in india | CAR | INF | **720** | 33% | P1 | spoke |
| full stack developer interview questions | Q, LT | INF | **590** | **31%** | P1 | spoke |
| full stack developer course fees | TRX | TRX | **590** | n/a | **P1** | pillar fee section |
| how to become a full stack developer | Q | INF | **390** | 49% | P2 | spoke |
| full stack developer course in mumbai | PRI, LOC | TRX | **210** | **17%** | **P1** | pillar |
| full stack developer course with placement | LT | COM | **210** | **22%** | **P1** | pillar |
| full stack developer course fees in mumbai | TRX, LOC | TRX | 20 | n/a | P3 — a section | pillar fee section |
| mern stack course in mumbai | PRI, LOC | COM | n/a | n/a | P2 | `/…/mern-stack` |
| full stack developer course in mira road / borivali / thane | LOC, LT | TRX | ND | ND | P2 | pillar + city pages |
| full stack developer course syllabus | LT | INF | ND | ND | P1 | pillar syllabus section |
| how to choose a full stack course in mumbai | Q, LOC | COM | ND | ND | P1 | pillar FAQ — TryCatch owns this exact URL |
| can i learn full stack in 3 months | Q | INF | ND | ND | P2 | pillar FAQ + spoke |
| java full stack vs python full stack vs mern | CMP | INF | ND | ND | P1 | pillar "choose your stack" table |
| full stack course for freshers / after 12th / non-IT | LT, CAR | COM | ND | ND | P1 | pillar audience block + FAQ |
| from manual tester to full stack developer | LT, CAR | INF | ND | ND | P2 | spoke — **unique to CDPL**, no competitor can write it credibly |
| .net full stack developer course | PRI | COM | ND | ND | **P3 — no product** | — |

**Order of build, now evidence-based.** The stack sub-pages carry the winnable volume, not the pillar: **Python Full Stack (2,900 / 23%) → MERN (1,900 / 24%) → Java (2,900 / 35%)**. The pillar exists to hold them together and to own `full stack developer course in mumbai` (210 / 17%). The roadmap post (1,600 / 31%) can ship **before** the product is confirmed — it is informational and commits CDPL to nothing.

---

## 7. Cluster 6 — B2B / institutional (CDPL's uncontested ground)

**No competitor in the set publishes here.** The data confirms low volume with one striking exception.

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| **faculty development programme** | PRI | COM | **1,600** | **15%** | **P1 — the best commercial volume-to-difficulty ratio in the entire set** | `/services/faculty-development` |
| campus to corporate training | PRI | COM | **110** | **7%** | **P1 — lowest KD measured anywhere** | `/services/campus-to-corporate` |
| corporate training company in mumbai | PRI, LOC | COM | 30 | n/a | P2 | `/services/corporate-training` |
| industrial visit for engineering students | PRI, LOC | COM | 20 | n/a | P2 | `/services/industrial-visits` |
| train the trainer programme india | PRI | COM | **0** | n/a | P3 | `/services/train-the-trainer` |
| fdp for engineering colleges | PRI, LT | COM | n/a | n/a | P2 — a section on the FDP page | `/services/faculty-development` |
| sttp for engineering colleges | PRI, LT | COM | n/a | n/a | P2 | `/services/sttp` |
| corporate software testing training | PRI | COM | n/a | n/a | P2 | `/services/corporate-training` |
| internship programme for engineering students in mumbai | PRI, LOC | COM | n/a | n/a | P2 | `/services/internship-program` |
| government / public sector IT training | PRI | COM | ND | ND | P3 | `/services/government-public-sector-training` |
| MoU with training institute for colleges | LT | COM | ND | ND | P2 | `/events` archive + `/services` |

**`faculty development programme`: 1,600 searches a month at KD 15%, and not one of the five competitors publishes a page for it.** That is the clearest uncontested commercial opportunity this cycle found. CDPL already runs FDPs and has `/services/faculty-development` live.

⚠ **But all 13 service pages have no enquiry form** (§6.7). A 1,600-volume keyword pointed at a page that cannot capture a lead is worth nothing. **The form is the prerequisite, and it is a small developer task** — see ticket C4-19 in [16-developer-requirements.md](16-developer-requirements.md). This moves from "nice to have" to **P0** on the strength of this one keyword.

---

## 8. Cluster 7 — Brand and trust

| Keyword | Type | Intent | Volume | KD | Priority | Target URL |
|---|---|---|---|---|---|---|
| cinute digital | PRI, ST | Brand | n/a | n/a | P1 | `/` |
| cinute digital reviews | SEC | Brand+INF | n/a | n/a | **P1** | `/reviews` *(fix the rating inconsistency first)* |
| cinute digital fees | SEC | Brand+TRX | n/a | n/a | P1 | fee sections + `/jobs/placements` |
| cdpl mira road | SEC, LOC | Brand+LOC | n/a | n/a | P1 | `/mira-road-campus` |
| cinute digital certificate verification | SEC, LT | Brand | ND | ND | P2 | `/cdpl-certificate-validation` |
| is cinute digital good / genuine | Q | Brand+INF | ND | ND | **P1** | `/reviews` + third-party profiles *(§11)* |

**All four brand keywords return `n/a`, and all four matter.** Cycle 3's GSC data VERIFIED **1,249 brand clicks from 6,907 total (18%) over 16 months**. The keyword tool simply cannot see demand at this scale. Two consequences:

1. **Brand priority is unchanged by this data** — it is set by GSC, which measures what actually happened.
2. **This is the calibration for every other `n/a` in this document.** A tool that misses 1,249 real clicks is not evidence of zero demand anywhere else either. Use `n/a` to decide *how much effort*, never *whether the page should exist*.

---

## 9. Cannibalisation control

### 9.1 Resolved by this cycle's retargeting

| Risk | Resolution |
|---|---|
| 3 pages competing for "python course mumbai" | `python-course` → *Python for testers*; `data-analytics-python` → analytics; `machine-learning-using-python` → ML. Already partly done; completes with the title/H1 changes in §6.6.1 |
| 2 pages competing for "java course mumbai" | `java-course` → *Java for Selenium*; no sibling conflict remains |
| 2 "advanced testing" pages | `advance-software-testing` keeps SDET/Selenium/Cypress/Appium; `advance-manual-automation-testing` keeps the combined manual+automation master programme. Titles already differ; keep the H1s distinct |
| `power-bi-vs-tableau-2026` vs `…-vs-looker-…-2025` | Merge the 2025 post into the 2026 one (§7.C.1) |
| `ai-ml` / `artificial-intelligence-and-machine-learning-ai-ml` / `artificial-intelligence` categories | Consolidate to one (§7.C.3) |
| 2 author URLs for one person | 301 (§7.C.2) |

### 9.2 New risks the volume data creates

| Risk | Rule |
|---|---|
| **`etl testing course` + `etl testing training`** both 260 / KD 23% | Same query. **One page.** Both phrases in the body, neither in a second page's title |
| **`sql course` (6,600) vs `dbms-course` (testers) vs `data-analytics` (analysts)** | If an SQL page is built, `dbms-course` keeps "SQL for testers / data validation" and the analytics page keeps "SQL for analytics". The new page owns the bare term and links to both |
| **`data analyst course` (74,000) vs `data analytics course` (6,600)** | One page — `/courses/bi-courses/data-analytics`. These are the same intent; splitting them across two URLs would hand the cluster to competitors |
| **Interview-question hub vs its 9 spokes** | `/blog/software-testing-interview-questions` (1,300) is the hub and links to each topic post. No spoke uses the bare phrase in its title |
| **Salary posts** | One post per role family, not per phrase. `software tester salary in india` + `qa engineer salary in india` = one post; `automation tester` + `sdet` = one post |
| **`power bi course fees` page vs Power BI course page** | The fees page owns "{family} course fees"; the course page's fee *section* is titled "Fees and EMI", never "Power BI Course Fees in Mumbai" |

### 9.3 Standing rules

1. **City page vs course page.** City page title/H1 must contain `{city}`; the course page's must not contain any city except where the course is genuinely Mumbai-delivered. City pages link up; course pages link to the city list, not to one city.
2. **Fees page vs course page.** As in §9.2 above.
3. **Interview-question post vs course page.** The post owns "{topic} interview questions"; the course page must not add an "interview questions" H2 beyond a link.
4. **Salary post vs course page.** The post owns "{role} salary"; course pages keep a short "career outcomes" block that links out rather than tabulating salary bands.
5. **Full Stack pillar vs stack sub-pages.** The pillar never uses "Java", "Python" or "MERN" in its title or H1 (§9).
6. **Blog category vs blog post.** Categories target "{topic} tutorials/articles" only — never the course term, never the question.

### 9.4 Pre-publish checklist

Before any new page ships: (a) search `site:cinutedigital.com {primary keyword}` and confirm no existing page is already the better answer; (b) confirm the primary keyword appears in no other page's title or H1; (c) confirm the page has a product, an asset or a verifiable fact behind it; (d) confirm its internal-link plan names at least one parent and one sibling.

---

## 10. Priority summary — re-ordered on measured data

This replaces the previous priority table. The ordering rule is **volume × (100 − KD) × product fit**, with blockers called out.

| Rank | Group | Measured demand | Pages | Why here |
|---|---|---|---|---|
| **1** | **Interview-question cluster** | **29,250**, median KD **26%** | 10 posts | 13/13 keywords have volume, CDPL publishes none, needs no product decision and no price. `manual testing interview questions` 6,600/16% · `power bi interview questions` 6,600/23% · `playwright interview questions` 2,900/**10%** |
| **2** | **Data-analyst cluster built as one hub** | **~84,000** across the hub + SQL + comparison + salary + fees | 1 rebuild + 4 new | `data analyst course` **74,000 / 44%** and `sql course` **6,600 / 23%**. Largest ceiling in the strategy. Needs a product call on standalone SQL |
| **3** | **`faculty development programme` + B2B forms** | **1,600 / KD 15%** and **110 / KD 7%** | 2 pages + a form on 13 | Best commercial ratio in the set, zero competitor coverage, highest deal value. **Blocked only on adding an enquiry form** — a small dev task |
| **4** | **Power BI fees page + the pricing/asterisk rollout** | `power bi course fees` **1,600 / KD 11%** | 1 new + fee sections | The only fee keyword with scale. Ships with the Excel prices and the disclaimer from [19](19-pricing-and-batches-spec.md). ✅ **GST answered — inclusive — so this is unblocked** |
| **5** | **Thane city page** | testing **320 / 18%** + data science **480 / 9%** | 1 | The only locality with measurable volume. One page, not thirty |
| **6** | **Specialism course terms: SDET, ETL, Selenium, Playwright, Postman** | 260/18% · 260/23% · 480/30% · 480 · 90 | 4 fixes + 1 new | Low difficulty, fixes existing cannibalisation and intent mismatch, mostly retitling rather than new content |
| **7** | **Comparison posts** | `playwright vs selenium` 1,900/30% · `power bi vs tableau` 1,300/32% · `manual vs automation` 590/32% · `data analyst vs data scientist` 480/38% | 2 new + 2 optimise | Strong AEO/GEO value; `power-bi-vs-tableau-2026` already has 5,871 impressions and 3 clicks |
| **8** | **Salary cluster** | ~1,800 across 9 | 4 posts | Good KD (median 23%) and high AEO value, but **requires sourced figures** — the Excel has none, and §7.A.3's existing unsourced bands are a live liability |
| **9** | **Google Business Profile work** | `software testing classes near me` **230 / 38%** | 0 pages | Won in GBP, not with content. See §14 |
| **10** | **`r programming course`** | **720 / KD 21%** | 1 optimise | Product already live, nobody competing, cheapest single-page gain |
| **11** | **Full Stack cluster** | **20,010**, median KD **31%** | 4 + spokes | Business case now evidenced. **Blocked on product confirmation.** The roadmap post (1,600/31%) can ship regardless |
| **12** | **Digital Marketing informational** | 1,300/26% + 1,300/21% | 2 posts | Better than the local DM terms the strategy assumed |
| **13** | **AI-in-testing hub** | `ai in software testing` 880/55% · `ai testing tools` 1,600/66% | 1 hub + spokes | Harder than it looked; the only specialist competitor is invisible without JavaScript. **Blocked on curriculum confirmation** |
| **14** | **National heads: `power bi course`, `machine learning course`, `data science course`** | 22,200/61% · 12,100/70% | 0 new | **Do not chase.** Reach them through the clusters above, never head-on |

**Deprioritised on data:** dedicated fee pages for software testing / data science / digital marketing (20–390 volume — sections instead); `api testing course` as a primary target (**0**); `istqb training in mumbai` (**0**); `train the trainer programme india` (**0**); any further city-page expansion beyond Thane.

Sequenced by date in [10-content-calendar-90-day.md](10-content-calendar-90-day.md).

---

## 11. Full data set

[data/keyword-volume-filled-2026-11-24.csv](../data/keyword-volume-filled-2026-11-24.csv) — all 151 keywords with cluster, priority, intended target page, volume and KD. Columns:

| Column | Meaning |
|---|---|
| `keyword` | As requested |
| `cluster` | The grouping used in this document |
| `priority_pre_volume` | The priority assigned **before** volumes arrived. Kept unchanged so the shift is auditable — **it is not the current priority.** §10 above is |
| `intended_target_page_pre_volume` | Likewise the pre-volume mapping. Where it says "Family fees page (new)", four of those five pages are now **fee sections** instead (§2.3) |
| `volume_india` | Average monthly searches, India. `n/a` = below the tool's reporting floor, **not zero demand** (§8). `ND` = not measured |
| `kd_pct` | Keyword difficulty, 0–100 |
| `volume_source` | Provenance and date |

The two `_pre_volume` columns are deliberately frozen. Reading them against §10 shows exactly which judgements the data overturned — the interview cluster rose from P1 to rank 1, `data analyst course` sat at **P2** against a measured 74,000, and `faculty development programme` was rated "P2 — high deal value, zero competition" against a measured 1,600 at KD 15%.
