# 17 — SEO KPI and Reporting Framework

**Date:** 24 November 2026

> **Numerical targets are deliberately absent from most of this framework, and that is the correct answer rather than a gap.**
>
> Cycle 3 VERIFIED that GA4 recorded 19 key events in 13 months against 1,813 form starts, that `generate_lead` is not a key event, and that bot traffic inflated sessions roughly 3× (Direct 23,428 sessions at 24% engagement; Singapore + China 11,375 users at 1–2 s; real Indian users 7,260 in 13 months). It also VERIFIED that 55% of 16 months' organic clicks came from a single Deloitte internship page that was removed on 31 August 2026, after which monthly clicks fell from 2,272 to 160.
>
> Setting a traffic or conversion target against that baseline would be setting a target against a number that is mostly bots and a historic peak that was never a course enquiry. **§1 therefore defines what must be fixed and measured before any numerical target is agreed. No first-page ranking or fixed traffic increase is promised anywhere in this cycle.**

## 1. Prerequisites before targets

| # | Prerequisite | Owner | Why targets wait on it |
|---|---|---|---|
| 1 | `generate_lead` marked as a GA4 key event; full event taxonomy defined | Developer | Without it, enquiries cannot be counted at all |
| 2 | Bot filtering applied; India-segmented reporting | SEO Analyst | Current totals are ~3× inflated |
| 3 | Organic-filtered landing-page export | SEO Analyst | Cycle 3's export was all-users — no organic conversion figure exists |
| ~~4~~ | ~~GSC Performance export~~ | ✅ **DONE 25 Nov** | Ranking and click baselines now set below. ⏳ Links, field CWV and Coverage still outstanding |
| ~~5~~ | ~~GBP access~~ | ✅ **DONE 25 Nov** | 9,253 actions, 157 terms, 432 reviews. ⏳ Date range still needed before it becomes a rate |
| 6 | CRM reconciliation: enquiry → demo → admission | Management | Analytics alone cannot report admissions |
| 7 | A rebaseline month with the Deloitte-page anomaly excluded | SEO Analyst | ⚠ **Now quantified: 54.3% of clicks.** See the rebaseline note below |
| ~~8~~ | ~~GA4 export from the Cinute Digital property~~ | ✅ **DONE 25 Nov** | 1,938 sessions / 22 key events over 28 days, All Users. ⏳ Still needed **organic-filtered over 13 months** before items 2–3 can be checked |

**Target-setting date: after one clean month of post-fix data.** On the Month-1 schedule in §18, that is early January 2027.

## 2. The KPI tree

Four levels. Report upward: management sees level 4, the analyst works at level 1.

### Level 1 — Visibility (leading)

> ## 🎯 Use these — the post-Deloitte baseline (live GSC API, 1 Dec 2026)
>
> The 16-month figures below include a job listing that has since been redirected. **Measure the 90-day plan against the last three months instead** ([22 §10](22-measurement-baseline.md)):
>
> | Metric | **Baseline: 31 Aug – 28 Nov 2026** |
> |---|---|
> | Organic clicks | **479** (≈ 160 a month) |
> | Impressions | **46,104** |
> | Brand share of reported clicks | **82%** |
> | Deloitte clicks | **0** |
> | 🎯 **Course-intent clicks** | **3 clicks on 11,711 impressions — 0.03%** |
> | Planned keywords with any visibility | **29 of 151** |
> | Tracked positions | `sdet course` 42.6 · `etl testing course` 37.2 · `power bi course in mumbai` 34.5 · `software testing course in thane` 27.5 · `data science course in mumbai` 49.2 · `prompt engineering course` 44.7 |
>
> **Re-pull monthly** with the CLI in `C:\Users\Testriq_L59\Documents\GitHub\SEO` (`node gsc.mjs query --site https://www.cinutedigital.com/ --start … --end … --dims query --out …`). The November report is [24](24-gsc-monthly-report-2026-11.md).

> ✅ **Baselines set from the 25 Nov GSC export** ([22-measurement-baseline.md](22-measurement-baseline.md)) — **16-month view, kept for context**.

| Metric | Source | **Baseline (16 months to 25 Nov 2026)** | Note |
|---|---|---|---|
| Organic impressions | GSC | **339,578** | — |
| Organic clicks | GSC | **5,610** | ⚠ **54.3% of it is one expired job listing** — see the rebaseline note below |
| Average CTR | GSC | **1.65%** | Mobile 2.69%, desktop 1.12% |
| Average position | GSC | Mobile **9.8**, desktop **22.6** | The gap is the story: desktop takes 66% of impressions at half the CTR |
| **Course-intent clicks** | GSC, classified | **66 clicks on 63,766 impressions — 0.10%** | 🎯 **The single most important number in this programme.** Everything in §8/§10 aims at it |
| **Course-intent click share** | GSC, classified | **1.8% of all clicks** | Brand 35.2%, Deloitte 38.4%, jobs 22.0% |
| Indexed pages | GSC Coverage | ~251 (Cycle 3); sitemap now 217 | ⏳ **Still NEEDS DATA** — Coverage export not supplied |
| Keyword rankings, tracked set | GSC | **24 of 151 planned keywords have any visibility**; existing course pages sit in the **20s–50s** | Track the §8 set. `sdet course` 36.9, `etl testing course` 33.9 |
| Search-appearance clicks | GSC Search Appearance | **Job listing 2,554 · Job details 1,292 · Review snippet 3** | Job rich results = **69% of all clicks** |
| **GBP discovery actions** | GBP | **9,253** (87% Search, 13% Maps, 76% mobile) | ⏳ Date range not supplied, so no rate yet |
| **GBP reviews** | GBP | **432** | Replaces four contradictory figures |
| Referring domains | Semrush | **6,572 — of which 99.92% score 0–10** | Volume is not the problem; credibility is |

> ### ⚠ The rebaseline problem is now quantified, and it is serious
>
> `/jobs/live-jobs/deloitte-data-analyst-intern-mumbai` and its duplicate account for **3,792 of 6,979 page-level clicks (54.3%)**, and the listing was removed in August 2026. So **the 5,610-click baseline is not a floor — it is a number that is still falling.**
>
> **Do not set targets as a percentage increase on 5,610.** Doing so would measure the decay of someone else's job listing, not CDPL's SEO. Two honest options:
>
> 1. **Baseline on course-intent clicks only** — currently **66 over 16 months**. Small, unflattering, and the only figure that actually tracks the work in this plan.
> 2. **Wait for one clean post-Deloitte month** and baseline on that, as item 7 in §1 already requires.
>
> Use (1) for the 90-day plan, since it can be measured today and cannot be distorted by the decay.

### Level 2 — Engagement

> ✅ **Baselines set from the 25 Nov GA4 export** — Cinute Digital property, **28 Oct – 24 Nov 2026 (28 days), All Users.** ⚠ Not organic-filtered, so these are whole-site figures; the organic split still needs a re-export ([22 §7.4](22-measurement-baseline.md)).

| Metric | Source | **Baseline (28 days to 24 Nov 2026)** | Note |
|---|---|---|---|
| Total sessions | GA4 | **1,938** | All Users |
| **Key events** | GA4 | **22 · 1.14% of sessions** | Cycle 3 found 19 in *13 months*. Better, still too few to trend |
| **Course-page sessions** | GA4 | **85 across 31 pages — 4.4% of the site** | 🎯 **The number the whole strategy exists to move.** Best page: `manual-testing-course`, 10 sessions, 2 key events |
| **Blog sessions** | GA4 | **1,026 across 236 pages — 52.9%**, **1 key event** | The audience arrives and goes nowhere. This is what [10](10-content-calendar-90-day.md)'s CTR and routing work targets |
| **City-page sessions** | GA4 | **256 across 235 pages, 0 key events.** 94% had exactly 1 session | Consolidation case closed |
| Home | GA4 | 228 sessions, **10 of the 22 key events** | — |
| Services | GA4 | 21 sessions, 0 key events | And still no enquiry form (C4-08) |
| **⚠ Sessions landing on a 404** | GA4 + live checks | **388 — 20.0% of all sessions**, across 150 URLs | **Fix first.** C4-41 |
| Organic sessions, India, bots excluded | GA4 | ⏳ **Still NEEDS DATA** | Needs an organic-filtered re-export |
| Pages per session, avg. duration | GA4 | ⏳ Partial — 28 pages with ≥10 sessions record **0 s** engagement | Possibly instrumentation, possibly real ([22 §7.3](22-measurement-baseline.md)) |

### Level 3 — Enquiries

| Metric | Source | Baseline | Note |
|---|---|---|---|
| Organic enquiries (`generate_lead`) | GA4 key event | **Not measurable today** | Prerequisite 1 |
| Form submits | GA4 | 68 over 13 months against 1,813 starts | A **96% abandonment rate** — a CRO finding in its own right |
| WhatsApp clicks | GA4 | Not tracked | Now on 26 course pages |
| Call clicks | GA4 | Not tracked | `tel:` on all 217 pages |
| Demo bookings | GA4 + CRM | NEEDS DATA | — |
| Syllabus downloads | GA4 | Not tracked | Proposed lead magnet (§15) |
| Organic conversion rate | GA4 | **Not calculable** | Enquiries ÷ organic sessions |
| Enquiries by landing page | GA4 | NEEDS DATA | How city-page forms get judged |

### Level 4 — Business

| Metric | Source | Baseline | Note |
|---|---|---|---|
| Qualified leads | CRM | NEEDS DATA | Contactable, right course, right catchment |
| Course admissions from organic | CRM | NEEDS DATA | The actual objective |
| Revenue from organic | CRM | NEEDS DATA | — |
| B2B/institutional enquiries | CRM | **0 measurable** — service pages have no form | Highest value per conversion (§15.2.2) |
| Cost per admission, organic vs paid | CRM + ad spend | NEEDS DATA | Cycle 3: Paid Search was 26 sessions |

### Level 5 — Authority and AI visibility

| Metric | Source | Baseline | Note |
|---|---|---|---|
| Referring domains | GSC Links / Ahrefs | 46 (May 2026) | **NEEDS DATA** — re-export |
| Links to non-home pages | GSC Links | 37% (63% went to home) | Target >50% |
| College/partner domains linking | Manual | **0** | §11's primary lever |
| GBP reviews, rating, velocity | GBP | NEEDS DATA; Justdial 4.8 (479) | Target 20–30 new/month |
| Indexed YouTube videos | GSC | **0 of 79** | — |
| AI-assistant referral sessions | GA4 | ~570 over 13 months (ChatGPT 430, Perplexity 68, Gemini 42, Copilot 15, Claude 10, NotebookLM 7) | GA4's "AI Assistant" channel undercounts (164) — report from the source list |
| AI citation rate on the §13 prompt set | Manual, signed-in | **NEEDS DATA** | 22 prompts, monthly |
| Grid rank, 6 local terms | Local Falcon / manual | Not baselined | §14 |

## 3. Monthly report format

One page. Written for Management, with the analyst's detail in appendices.

```
CDPL ORGANIC PERFORMANCE — {Month}

1. HEADLINE          3 sentences: what moved, what did not, what is next.
2. VISIBILITY        Impressions · clicks · CTR · avg position · indexed pages
                     (vs last month, vs 3-month average)
3. MONEY PAGES       Course + city + fee page clicks and enquiries, top 10 by enquiry
4. ENQUIRIES         Total · by landing page · by course · by channel element
                     (form / WhatsApp / call) · conversion rate
5. BUSINESS          Qualified leads · demos · admissions · B2B enquiries (from CRM)
6. CONTENT SHIPPED   Pages published · pages optimised · what each was for
7. TECHNICAL         Tickets closed · defects open · crawl/index changes
8. LOCAL             GBP views, calls, directions, website clicks · new reviews ·
                     grid rank for 6 terms
9. AUTHORITY         New referring domains · college links · brand mentions
10. AI VISIBILITY    Prompt-set citation count (x of 22) · AI referral sessions
11. DECISIONS NEEDED Explicit list, owner, and what it blocks
12. NEXT MONTH       Top 5 actions
```

**Rules for the report**

- Any figure that is unavailable is written as **NEEDS DATA**, never estimated or left blank.
- Every number carries its comparison period.
- Section 11 is mandatory. Seven decisions are currently blocking implementation (§16) and a report that omits them hides the real constraint.
- Rankings are reported for the tracked keyword set only — no cherry-picking.

## 4. What not to report

| Avoid | Why |
|---|---|
| Total sessions, unfiltered | ~3× bot-inflated. Reporting it once sets a baseline nobody can beat honestly |
| "Keywords in top 10" with no tracked set | Unverifiable, and invites cherry-picking |
| Impressions as a success metric alone | CDPL already has 233K blog impressions at 0.37% CTR — impressions without clicks is the problem, not the result |
| Year-on-year comparisons spanning the Deloitte anomaly | 55% of historic clicks came from one removed job page |
| Domain Authority / Domain Rating | Third-party scores, not Google signals |
| AI citation counts without the recorded prompt, date and platform | Non-reproducible |
| Any guaranteed ranking or traffic projection | Not deliverable, and the brief forbids it |

## 5. Review cadence

| Cadence | Who | Content |
|---|---|---|
| Weekly, 15 min | SEO Analyst + Developer | Ticket status, blockers, anything broken |
| Monthly, 1 hr | Analyst + Content + Management | The §3 report; decisions in section 11 |
| Quarterly, 2 hr | All + Founder | Strategy review, competitor re-check, NAP sweep, re-baseline |
| On publish | Analyst | Post-publish QA: indexation, schema validity, form firing, internal links |

## 6. Leading indicators to watch in the first 30 days

Before traffic moves, these tell you whether the programme is working:

| Indicator | Target by day 30 | Why it leads |
|---|---|---|
| P0 tickets closed | 4 of 4 | Soft 404s, review markup, trust claims, guarantee wording |
| Pages with a contradictory claim | 66 → **0** | Prerequisite for both trust and GEO |
| Pages emitting `AggregateRating` | 47 → 0 | Removes manual-action exposure |
| `/mira-road-campus` indexed | No → Yes | Unlocks the local strategy |
| City pages with a form | 0 → 30 | Unlocks local conversion |
| Event pages in the sitemap | 1 → 11+ | Unlocks the authority asset |
| `generate_lead` as a key event | No → Yes | Unlocks all measurement |
| Nav `<h2>` per page | ~14 → 0 | Unlocks AEO extraction |

**If these eight move, the rest follows on its own timetable. If they do not, no amount of content will compensate** — and that is the most useful thing this framework can tell you in month one.
