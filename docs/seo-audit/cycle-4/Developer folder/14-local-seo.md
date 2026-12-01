# 14 — Local SEO Strategy

**Date:** 24 November 2026
**Relationship to Cycle 3:** Cycle 3's `05-local-seo-strategy.md` (9 Nov, in `stash@{0}`) is a complete operational local-SEO plan — GBP setup table, 25-listing citation order, the 10-city page policy with doorway-page safeguards, local schema rules, a compliant review strategy and a 7×7 grid-tracking method. **It remains the operative plan and this document does not restate it.**

This document records what changed in the fortnight since, what did not get done, and the resulting priority order.

## 1. Verified state on 24 November

| Fact | Status |
|---|---|
| Campus | One: Office 203 & 204, B-Wing, 1st Floor, Shanti Shopping Centre, opposite Mira Road Station (E), Mira Bhayandar, Maharashtra 401107 |
| Delivery elsewhere | Live online |
| City pages live | **30** (up from 25) — 5 families × Mumbai, Mira Road, Pune, Chennai, Hyderabad, Kolkata |
| `LocalBusiness` schema | On 6 pages only — correctly scoped ✅ |
| `/mira-road-campus` | **HTTP 200, `noindex, follow`, absent from the sitemap** ❌ |
| City-page lead forms | **0 of 30** ❌ |
| City-page WhatsApp | 6 of 30 |
| City-page `tel:` | 30 of 30 ✅ |
| GBP metrics and review count | ✅ **SUPPLIED 25 Nov** — 9,253 platform/device actions, 157 search terms, **432 reviews**. See §1.3 |
| GBP categories and exact profile name | ⏳ Still needed — Cycle 3 flagged a keyword-stuffed name as a suspension risk |
| Justdial | 4.8 (479) — highest rating, lowest volume among the locals (Cycle 3) |

### 1.3 ✅ The GBP data, and the one finding that reframes this document

| Surface | Actions | Share |
|---|---|---|
| Google Search — mobile | 6,041 | 65% |
| Google Search — desktop | 1,993 | 22% |
| Google Maps — mobile | 1,016 | 11% |
| Google Maps — desktop | 203 | 2% |
| **Search / Maps** | **8,034 / 1,219** | **87% / 13%** |
| **Mobile / desktop** | **7,057 / 2,196** | **76% / 24%** |

**The finding: the profile is found through course searches, and the website is not.**

| Top GBP search terms | Count |
|---|---|
| cdpl | 115 |
| **selenium** | **115** |
| **manual testing** | **98** |
| **software testing** | **85** |
| **data science** | **82** |
| **data analyst course** | **50** |
| training | 48 |
| **data science course** | **42** |
| **software testing course** | **39** |
| internship in mira road | 22 |
| *(147 further terms, each under 15)* | — |

Set that against [22 §1](22-measurement-baseline.md): the **website** converts course intent at **0.10%**, while the **profile** is discovered overwhelmingly *through* course intent. Same business, same city, two completely different pictures.

**What follows for this document:**

1. **The sequencing in §4 is confirmed, with evidence.** When someone near Mira Road searches "software testing" or "selenium", Google already treats CDPL as a relevant answer — it just answers with the *profile*, not the *site*. Fixing the profile and the campus page beats building more city pages, which is what this document already said.
2. **Maps is only 13% of discovery.** For a local training institute that is low, and it is the measurable form of the local-pack weakness in §5 — review velocity, categories and the profile name. **This is the number to move**, and the first one worth re-reading in 90 days.
3. **76% mobile.** Every local fix — campus page, forms, click-to-call, directions — is a mobile fix first.
4. **Review count is 432**, which settles [21 B2](21-open-decisions.md): publish that figure with the rating, sourced and dated, and drop the "425+", the 759 and the rest.

⏳ **One thing missing:** the export did not state the **date range** for the 9,253 actions, so no monthly rate can be derived and no trend can be started. Worth asking for before this becomes a KPI.

### 1.1 Progress since Cycle 3 ✅

All five Mira Road city pages are now indexed (commits `4e793fb1` "feat(seo): index all five Mira Road city pages" and `1c84ba43` "fix(seo): gate campus LocalBusiness on the slug token, not the city name"). The campus `LocalBusiness` gating fix is exactly right — it prevents a city-named page from claiming a physical premises it does not have.

### 1.2 What did not happen ❌

| Cycle 3 recommendation | Status on 24 Nov |
|---|---|
| Finish and **index** `/mira-road-campus` | **Still `noindex` and still not in the sitemap** |
| Promote Thane, Delhi, Ahmedabad, Bengaluru to the city set | Not done — current set is Mumbai, Mira Road, Pune, Chennai, Hyderabad, Kolkata |
| Consolidate BI/DM city pages outside their demand cities | Not done — all 5 families still exist in all 6 cities, including BI in Chennai, Hyderabad and Kolkata where Cycle 3 found **zero city-qualified BI queries** in the GSC top 1,000 |
| Remove unverified city-page prices from schema | Unresolved — all 30 city pages render a rupee figure; Cycle 3 flagged the values as unconfirmed |

## 2. The three local defects this cycle found

### 2.1 The campus page is switched off — P0 for local

`/mira-road-campus` is the single most important local asset CDPL has: the natural landing page for "software testing institute in Mira Road", the page GBP should link to, and the only page that can legitimately carry premises, directions, opening hours and campus photos. It currently tells Google not to index it.

Everything else in this document is secondary to fixing this. A local strategy whose anchor page is `noindex` cannot work.

**Note the scale of what is being left on the table:** Cycle 3 measured `/software-testing-course-in-mira-road` ranking at **position 3.6 while noindexed**. Mira Road demand is real and CDPL is already close to the top of it.

### 2.2 Local intent lands on pages that cannot capture it — P1

All 30 city pages show a price and a phone number. **None has a form.** Course pages received the form component this month; city pages did not.

Local commercial intent is CDPL's most defensible traffic. Converting it only by telephone discards every prospect who browses after hours, prefers typing, or wants a syllabus first.

### 2.3 City pages contradict themselves on trust claims — P0

Six AI-family city pages state **"10000+ Students"** and **"5000+ Students"** on the same page. `/software-testing-course-in-mira-road` states **"500+ Students"** and **"5000+ Students"**. Meanwhile the home page says 600+ and `/courses` says 25,000+.

A local prospect comparing the Mira Road page with the home page sees a tenfold discrepancy on the institute's own site. For local trust — where the decision is often made by a parent — this is more damaging than any ranking factor.

## 3. Catchment reality — the strategic point worth repeating

Google treats **Mira Bhayandar as a locality distinct from Mumbai**. Cycle 3 established this and nothing has changed.

| Target | Realistic? |
|---|---|
| Mumbai local pack from a Mira Bhayandar address | **No.** Proximity dominates, and the Mumbai pack is contested by businesses with 339–1,400 reviews |
| **Mira Road, Bhayandar, Dahisar, Borivali, Naigaon, Vasai, Virar packs** | **Yes** — and this is where CDPL's campus actually is |
| Thane pack | Plausible — campus district, but no premises there |
| Organic (non-pack) ranking for "software testing course in Mumbai" | **Yes** — already live and ranking |

**The implication for page strategy:** do not build more city pages for distant cities. Build the campus page, serve the sub-locality searches (Borivali, Dahisar, Bhayandar, Naigaon, Vasai, Virar) through an "areas we serve" section on the campus page plus GBP — exactly as Cycle 3 prescribed — and do **not** recreate locality URLs. Cycle 3's post-mortem on that experiment: **647 locality pages produced 465 clicks**.

Note that **TryCatch's campus is in Borivali** — the same Western-line corridor, two stations from Dahisar. The sub-locality searches between Borivali and Virar are the contested ground, and CDPL is physically better placed for the northern half of it.

## 4. Priority order

| # | Action | Owner | Priority | Blocker |
|---|---|---|---|---|
| 1 | Resolve the student-count claims site-wide | Management → Developer | **P0** | One decision |
| 2 | Finish `/mira-road-campus` content, remove `noindex`, add to sitemap | Content + Developer | **P0** | Content |
| 3 | Add the lead form to all 30 city pages | Developer | **P1** | — |
| 4 | Confirm or remove the city-page schema prices | Management | **P1** | One decision |
| 5 | Fix the `/contact-us` schema NAP mismatch; settle one canonical phone and email | Developer | **P1** | — |
| 6 | Give CDPL's analyst GBP access; export Performance and the queries report | Management | **P1** | Access |
| 7 | Link `/mira-road-campus` from every city page, the home page and GBP | Developer | **P1** | Item 2 |
| 8 | Add "areas we serve" to the campus page (Bhayandar, Dahisar, Borivali, Naigaon, Vasai, Virar) with travel times from station exits | Content | **P1** | Item 2 |
| 9 | Event pages into the sitemap; request links from partner colleges | Developer + SEO Analyst | **P1** | §11.3.1 |
| 10 | Review-request workflow at demo, completion and placement; target 20–30/month | Management + Developer | **P1** | — |
| 11 | Shiksha, CollegeDunia, UrbanPro, Sulekha listings with one canonical NAP | SEO Analyst | **P1** | Cycle 1 playbooks ready |
| 12 | Baseline the 7×7 grid for 6 terms | SEO Analyst | **P2** | Tool or manual |
| 13 | GBP weekly posts (batch, placement drive, FDP/MoU, student result) with UTM | SEO Analyst | **P2** | Item 6 |
| 14 | Seed 10 GBP Q&A entries from real WhatsApp questions | SEO Analyst | **P2** | Item 6 |
| 15 | Consolidate BI/DM city pages outside their demand cities | Developer | **P2** | Cycle 3 decision |
| 16 | Add Thane and Borivali city pages | Developer + Content | **P2** | Items 2, 3 first |
| 17 | Decide Delhi / Ahmedabad / Bengaluru — online-only pages, honestly labelled | Management | **P2** | Cycle 3 GSC demand data |

**Sequencing note:** items 16 and 17 come *after* items 2 and 3 deliberately. Adding pages to a template that is `noindex`-anchored and cannot capture a lead multiplies a defect rather than growing reach.

## 5. Compliance guardrails — unchanged, restated

Carried from Cycle 3 because two of them are currently being breached:

1. **No misleading addresses.** Only Mira Bhayandar is a premises. Other city pages state "live online" and carry no address and no `LocalBusiness` schema. ✅ Currently correct — keep it.
2. **No doorway pages.** Every city page needs ≥300 words of genuinely city-specific content and its own FAQs. Pages that cannot meet it in 90 days should 301 to the family hub. ⚠ The 30 current pages share an identical seven-heading structure — audit this.
3. **No self-serving review markup.** ❌ **Currently breached** — 47 pages carry `AggregateRating`, including `/cookies-policy`. Show GBP and Justdial counts as plain linked text instead.
4. **No incentivised or gated reviews**, no review stations, no pre-filled text. Ask everyone, not only happy learners.
5. **No keyword-stuffed GBP name.** Cycle 3 found "A Premier Software Training Institute (CDPL)" in the Maps place URL — a suspension risk. ⚠ **Still unverified; needs GBP access to confirm and fix.**
6. **No unverifiable local claims.** ❌ Currently breached — "placement guarantee" wording is live on `/data-science-course-in-mumbai`.

## 6. Measurement

Full method in Cycle 3 §6. The additions this cycle:

| Metric | Source | Baseline |
|---|---|---|
| `/mira-road-campus` impressions and clicks | GSC | **0 — the page is noindexed** |
| Mira Road / Bhayandar / Thane query cluster | GSC Queries filtered by locality | NEEDS DATA |
| City-page form submissions | GA4, once `generate_lead` is a key event | **0 — no forms exist** |
| GBP calls, direction requests, website clicks | GBP Performance | NEEDS DATA — no access |
| Review count and velocity | GBP + Justdial | Justdial 479 (4.8); GBP NEEDS DATA |
| Grid rank for 6 terms | Local Falcon / BrightLocal / manual | Not baselined |

The first two rows are the honest summary of CDPL's local position: the anchor page produces zero because it is switched off, and the pages that do rank cannot capture a lead. Both are fixable in one sprint.
