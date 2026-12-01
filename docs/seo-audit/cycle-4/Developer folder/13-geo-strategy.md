# 13 — GEO: Generative Engine Optimization

**Date:** 24 November 2026
**Scope:** improving the probability that ChatGPT, Google AI Overviews, Gemini, Perplexity, Copilot and similar systems reference CDPL when asked about IT training in Mumbai, software testing courses or related topics.

> **No guarantee is made or implied anywhere in this document that schema, `llms.txt`, a content format or any other technique produces an AI citation.** These systems are opaque, non-deterministic and change without notice. What follows raises eligibility and removes disqualifiers. That is the honest limit of the discipline.

## 1. The baseline — what is actually known

### 1.1 CDPL is already being cited for something — VERIFIED (Cycle 3, GA4, 13 months)

| Source | Sessions |
|---|---|
| chatgpt.com | **430** |
| perplexity | 68 |
| gemini | 42 |
| copilot | 15 |
| claude.ai | 10 |
| notebooklm | 7 |
| **Total** | **~570** |

Roughly 570 sessions arrived from AI assistants. GA4's own "AI Assistant" channel recorded only 164, so the channel grouping under-counts — worth knowing before anyone reports from it.

**What this means:** CDPL pages are already being surfaced by generative systems. The work is not to start from zero; it is to be cited for the *commercially valuable* queries rather than incidentally.

### 1.2 Technical access is already correct — VERIFIED (this cycle)

`robots.txt` explicitly allows GPTBot, ChatGPT-User, Claude-Web, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, Applebot-Extended, CCBot, YouBot, Omgilibot and FacebookBot. `/llms.txt` and `/llms-full.txt` both return 200 — Besant and TryCatch have neither.

**CDPL has no access problem.** It has a *content and consistency* problem.

### 1.3 ✅ The baseline now exists — measured 17 Nov 2026

`CDPL Report.xlsx` contains a **52-query test across ChatGPT, Gemini and Perplexity** with a stated scoring rubric. Full detail in [20-report-xlsx-findings.md §3](20-report-xlsx-findings.md); data in [data/report-ai-visibility-2026-11-17.csv](../data/report-ai-visibility-2026-11-17.csv).

| Query type | Queries | ChatGPT | Gemini | Perplexity | **All** |
|---|---|---|---|---|---|
| **Overall** | 52 | 2.3 | 0.7 | 1.0 | **1.3 / 10** |
| Discovery *(unbranded "best X")* | **41** | 1.8 | 0.2 | 0.2 | **0.7** |
| Local discovery | 4 | 4.0 | 0.0 | 2.5 | **2.2** |
| **Brand** | 3 | 7.3 | 7.3 | 8.0 | **7.6** |
| **Comparison** | 1 | 8.0 | 8.0 | 9.0 | **8.3** |
| **Informational** | 3 | 0.0 | 0.0 | 0.0 | **0.0** |

**This confirms §2's thesis with measurement:** CDPL scores 7.6/10 when the asker already supplies its name, and **0.7/10 across the 41 discovery queries** that is how new students actually find an institute. Informational queries score **zero**.

CDPL is #1 on ChatGPT for five commercial queries (*best software testing course in Mumbai*, *best manual testing training institute in Mumbai*, *best automation testing institute in Mumbai*, *best institute for software testing with placement*, *software testing training with live projects*) and absent from **all eight AI/Generative-AI queries** and **all ISTQB queries**, despite selling both.

The test also independently found the entity defects in §2: *"Google 4.8/432 vs site 4.9/425"*, *"759 actual"* reviews, two phone numbers in AI answers, and wrong *"Thane campus"* / *"Vasai West"* addresses in the third-party listings engines cite.

**Re-run the same 52 queries monthly.** 1.3/10 is the number to move.

### 1.4 What still cannot be measured — NEEDS DATA

Perplexity requires sign-in; ChatGPT and Gemini need accounts. Cycle 3 could not complete citation checks for the same reason, and neither could this one. Google AI Overviews did not appear on any of the 7 commercial SERPs Cycle 3 tested — expected, since Google rarely shows AIO on local-commercial course queries.

**The prompt set in §5 must be run by CDPL in signed-in sessions.** Until then, competitor-versus-CDPL citation share is unknown, and this document does not pretend otherwise.

## 2. The disqualifier: CDPL's entity contradicts itself

This is the most important finding in the cycle for GEO, and it is not a schema problem.

A generative system assembles an answer from multiple retrieved passages. When passages from the *same domain* conflict, the safest behaviour — and the observed behaviour — is to omit the uncertain fact, or the brand, rather than pick one.

**Verified contradictions live on cinutedigital.com right now:**

| Fact | Competing values on the site |
|---|---|
| Students trained | **600+** (home) · **500+** (home) · **5,000+** (24 city pages) · **10,000+** (6 city pages) · **25,000+** (`/courses`) · **600+ alumni** (`/reviews`) |
| Two values on one page | `/software-testing-course-in-mira-road` states **500+** and **5,000+**; six AI city pages state **10,000+** and **5,000+** |
| Rating | **4.8/5 across 432** (`/reviews` meta) · **4.9/5 across 425** (the figure Cycles 1–2 established as defensible) · **4.8 (479)** (Justdial) |
| Phone | **+91 84889 88984** (Organization schema, visible) · **+91 78883 83788** (all 217 pages) · **+91 98208 53250** (`/contact-us` FAQ schema) |
| Email | **contact@cinutedigital.com** (schema, visible) · **info@cinutedigital.com** (`/contact-us` FAQ schema) |
| Hiring partners | **50+** (home, `/about-us`) — no corroborating detail anywhere |

Ask an assistant "how many students has Cinute Digital trained?" and there is no answer it can responsibly give. Ask "what's Cinute Digital's phone number?" and there are three.

**Fixing this is the highest-leverage GEO action available, and it costs one decision plus one code change.** It is also the cheapest: no new content, no outreach, no links.

### 2.1 What a consistent entity looks like

| Attribute | Requirement |
|---|---|
| Name | One form: "Cinute Digital" with "CDPL" as a stated abbreviation. Already consistent ✅ |
| Legal name | "Cinute Digital Private Limited". Already consistent ✅ |
| Founded | 2018. Already consistent ✅ |
| Address | One canonical string, identical in schema, visible text, GBP and every directory |
| Phone | **One** number. A second may exist only if explicitly labelled (e.g. "Admissions") |
| Email | **One** address |
| Students trained | **One substantiated number, or none at all.** "None" is better than six |
| Rating | **One** figure, matching the third-party source it comes from |
| Hiring partners | A number only if the partners can be named on request |
| Courses | One canonical list — the `/courses` hub; mirrored in `llms.txt` |
| Founder | Sandeep Maske, with LinkedIn `sameAs`. Already correct ✅ |

## 3. The six GEO levers, in order of leverage

### 3.1 Entity consistency — P0
§2. One decision, one constant in code, rendered everywhere. Also fixes `/contact-us`'s schema NAP mismatch.

### 3.2 Quotable facts — P1

Generative systems quote **plain declarative sentences containing specific facts**. CDPL currently publishes very few, and omits the three most-asked:

| Fact type | Current state | Target |
|---|---|---|
| Fee | **1 of 26** course pages states a fee, inside an FAQ; city-page fees are JSON-LD only. AI engines are already quoting unverified figures as a result ([20 §1](20-report-xlsx-findings.md), [20 §3](20-report-xlsx-findings.md)) | "The {course} costs ₹X–₹Y including {inclusions}, with EMI available." |
| Duration | In some titles and metas | "The course runs {N} weeks, {N} hours per week." |
| **Batch dates** | **Absent from every page** | "The next classroom batch starts {date} at the Mira Road campus; the next live-online batch starts {date}." |
| Location | In schema; `/mira-road-campus` is noindexed | "Classes are held at our campus in Mira Bhayandar, opposite Mira Road station (E), and live online across India." |
| Placement | Guarantee wording on 8 pages | "CDPL does not guarantee placement. It provides {X}, {Y}, {Z}." |
| Certification | Mentioned | "Students receive a CDPL certificate, verifiable at {URL}." |

**Honest negatives are GEO assets.** "CDPL does not guarantee placement, but provides resume review, mock interviews and employer referrals" is a sentence an assistant will quote. "100% placement guarantee" — TryCatch's title text — is one it will decline to repeat or will flag. The honest version wins the citation.

### 3.3 Author and trainer entities — P1

| Current | Target |
|---|---|
| Founder has LinkedIn `sameAs` ✅ | Keep |
| Course pages have a generic "mentors" block | 2–3 **named** trainers per course with `Person` schema and LinkedIn `sameAs` |
| 11 author pages, 654–885 words, one person split across two URLs | Consolidate; expand each to a real credentialed bio |
| No "reviewed by" lines | Dated "reviewed by {named trainer}" on every technical page |

A named, externally verifiable expert gives a generative system something to attribute expertise to. An anonymous institute claim gives it nothing.

### 3.4 Content structure — P1

Covered in §12. The GEO-specific points: navigation must leave the heading outline (§12.1.1) so chunk attribution works; tables and ordered lists are the most reliably extracted structures; `HowTo` schema is dead but **visible ordered steps are not** — keep the steps, drop the markup.

### 3.5 External corroboration — P1

A generative system trusts a fact more when it appears off-site too. CDPL's third-party footprint is the thinnest in the competitive set (§11.2): Justdial 479 (highest rating, lowest volume), Trustpilot 13, AmbitionBox 3, no Shiksha/CollegeDunia/UrbanPro confirmed, **no Quora or Reddit presence observed**.

The strongest available corroboration is the one CDPL already owns: **named college MoUs, FDPs and placement drives** on 10+ indexable event pages — which are not in the sitemap. Getting those pages crawled, linked and corroborated by the colleges' own sites (§11.3.1) builds exactly the cross-domain agreement generative systems reward.

### 3.6 `llms.txt` maintenance — P3

Both files exist and return 200. Keep them current as pages ship, including the new fees, interview, salary and (eventually) Full Stack pages. **This is hygiene with modest, unproven upside** — it is listed last deliberately, and no citation benefit is claimed for it.

## 4. Where competitors are strong and weak — VERIFIED

| Competitor | GEO strength | GEO weakness |
|---|---|---|
| Great Learning | 931 tutorials + dedicated faculty/alumni/reviews/universities sitemaps = a dense, consistent entity graph. Strongest in the set | No local facts to be cited for |
| Naresh IT | 2,189 posts, 22-year brand, `llms.txt` | Course pages have **no schema and no `<h1>`** — poor extraction surface |
| Besant | 90 interview pages, informational breadth | `<h1>` "General", `<h2>`s are footer nav — a near-worst-case extraction surface |
| TryCatch | Clean schema incl. `Schedule` and `Syllabus`, explicit Borivali geography | **"100% Job Guarantee"** is an unverifiable claim an assistant will avoid repeating; rating 5.0 from 6 reviews; no `llms.txt` |
| Rahul Shetty | Strong personal-brand entity, `/press` page, `llms.txt` | **Pages return 10–11 words of HTML.** Any retriever that does not execute JavaScript sees a title and nothing else. **The single biggest competitive opening in this cycle** |

**The opening:** on testing topics, CDPL's pages are server-rendered at 2,484–4,164 words with `Course` and `FAQPage` schema. RSA's are empty without JavaScript. Besant's have no usable heading structure. On an extraction-quality basis, CDPL already has the better surface — once navigation leaves the headings and the entity stops contradicting itself.

## 5. Measurement — the prompt set to run monthly

CDPL must run these in **signed-in** ChatGPT, Gemini, Perplexity and Copilot sessions, record whether CDPL is mentioned and whether it is linked, and track the trend. **This cycle could not run them (no signed-in access) — NEEDS DATA.**

**Local commercial**
1. Best software testing institute in Mira Road
2. Software testing course in Mumbai with placement
3. Where can I learn software testing near Borivali or Bhayandar?
4. Data science course in Thane or Mira Road
5. IT training institutes near Mira Road station

**Course-intent**
6. Which institute offers ISTQB training in Mumbai?
7. Best SDET course in India
8. Where to learn API testing with Postman in Mumbai
9. ETL testing course in India
10. Full stack developer course in Mumbai *(expect absence until §9 ships)*

**Informational (citation-share checks)**
11. What is the difference between manual and automation testing?
12. Will AI replace software testers?
13. Playwright vs Selenium — which should I learn in 2026?
14. What does an SDET do?
15. Power BI vs Tableau for a beginner

**Brand / trust**
16. Is Cinute Digital a good institute?
17. What are Cinute Digital's reviews like?
18. How much does Cinute Digital charge for its courses?
19. **How many students has Cinute Digital trained?** ← the question §2 makes unanswerable today
20. Does Cinute Digital guarantee placement?

**B2B**
21. Who runs faculty development programmes on Power BI for engineering colleges in Mumbai?
22. Which institute can conduct an STTP for our engineering college?

**Recording format:** date · platform · prompt · CDPL mentioned Y/N · CDPL linked Y/N · competitors mentioned · the fact or page cited. Questions 19 and 20 are the diagnostic pair — if the answers improve after the §3.1 fix, the entity work is working.

## 6. Priority order

| # | Action | Cost | Priority |
|---|---|---|---|
| 1 | Resolve the student count, rating, phone and email to one value each | One decision + one code change | **P0** |
| 2 | Remove `AggregateRating` from 47 pages | Code | **P0** |
| 3 | Replace placement-guarantee wording with the honest process statement | Content, 8 pages | **P0** |
| 4 | Navigation out of the heading outline | Template, 217 pages | **P1** |
| 5 | Publish real batch dates in sentences and schema | 56 pages | **P1** |
| 6 | De-noindex `/mira-road-campus`; add explicit geography sentences | 1 page | **P1** |
| 7 | Event pages into sitemap + archive; request college links | 10+ pages | **P1** |
| 8 | Named trainers with `Person` + LinkedIn `sameAs` | 26 pages | **P1** |
| 9 | Fee ranges as plain sentences + 4 fees pages | 61 + 4 | **P1** |
| 10 | Run the §5 prompt set; establish the baseline | Analyst time | **P1** |
| 11 | Consolidate author entities; add reviewer lines | 11 pages | P2 |
| 12 | External corroboration: Shiksha, CollegeDunia, Quora/Reddit, YouTube | Outreach | P2 |
| 13 | Keep `llms.txt` current | Maintenance | P3 |

**The pattern worth noticing:** items 1–3 are *removals*. The fastest GEO gain available to CDPL is deleting claims it cannot support, not adding anything.
