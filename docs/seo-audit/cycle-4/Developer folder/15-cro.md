# 15 — Conversion Rate Optimization

**Date:** 24 November 2026
**Premise:** SEO must produce admissions, not sessions. This section looks at the site as a prospective student and as a college coordinator.
**Measurement constraint:** Cycle 3 VERIFIED that GA4 recorded **19 key events in 13 months against 1,813 form starts and 68 form submits**, with `generate_lead` firing only since October and not marked as a key event, and bot traffic (Direct 23,428 sessions at 24% engagement; Singapore + China 11,375 users at 1–2 s) inflating totals roughly 3×. **No page-level conversion rate can be calculated until this is fixed.** Everything below is therefore argued from funnel logic and verified page state, not from CDPL's conversion data — and §5 puts measurement first for exactly that reason.

## 1. What improved this month — VERIFIED

Real progress since Cycle 3, worth recording:

| Element | Cycle 3 (9 Nov) | Now (24 Nov) |
|---|---|---|
| Lead form on course pages | **None** — CTAs handed off to `/contact-us` | **26 of 26** ✅ |
| Lead form on course hubs | None | **5 of 5** ✅ |
| WhatsApp on course pages | 0 | **26 of 26** ✅ |
| `tel:` on course pages | 2 | **26 of 26** ✅ |
| Price visible on course pages | **0** | ~~20 of 26~~ → **1 of 26** ⚠ corrected — see [20-report-xlsx-findings.md §1](20-report-xlsx-findings.md). The other 19 matches were **salary ranges**, not fees |

That closes most of the conversion-mechanics gap against NetTech, Itvedant and TryCatch that Cycle 3 identified as CDPL's main structural weakness. The remaining conversion problems are narrower and specific.

## 2. The conversion gaps that remain

### 2.1 The 30 city pages cannot capture a lead — P1, highest-value fix

| Page type | n | Form | Price | WhatsApp | `tel:` |
|---|---|---|---|---|---|
| Course detail | 26 | ✅ 26 | 20 | 26 | 26 |
| Course hub | 5 | ✅ 5 | 5 | 5 | 5 |
| **City page** | **30** | **❌ 0** | 30 | 6 | 30 |
| **Service (B2B)** | **13** | **❌ 0** | 0 | 0 | 13 |
| `/about-us` | 1 | ❌ 0 | — | 0 | 1 |
| `/reviews` | 1 | ❌ 0 | — | 0 | 1 |
| Blog post | 94 | ✅ 93 | 52 | 5 | 94 |
| Home | 1 | ✅ 1 | — | 1 | 1 |

City pages serve the highest-intent query class CDPL can realistically win ("software testing course in Mira Road" — ranking at position 3.6 while noindexed, per Cycle 3). They show a price, which answers the first question, and then offer only a phone number.

**Fix:** the same form component the course pages received. One developer task, 30 pages.

### 2.2 The 13 service pages have no enquiry mechanism — P1, highest value *per* conversion

A faculty-development programme, an STTP, a corporate training contract or a college MoU is worth many individual admissions. **No competitor in the set publishes content in this space at all** (§4.3.4). CDPL has 13 pages, documented delivery at named colleges — and not one enquiry form.

**Fix:** a B2B enquiry form (organisation, role, programme, participants, preferred dates) on all 13 pages, routing to a different inbox from student enquiries.

### 2.3 Two high-intent trust pages have no next step — P2

`/about-us` and `/reviews` are both pages a prospect reads immediately before deciding. Neither has a form or a WhatsApp link. `/reviews` is also where the rating inconsistency is most visible.

### 2.4 No batch dates anywhere — P1

Not one page on the site states when the next batch starts. Cycle 3 found the same.

This is the question every prospect asks and the one signal that distinguishes a real institute from an aggregator. TryCatch emits `Schedule` schema; Naresh IT runs "Upcoming Batches" blocks. CDPL runs classroom batches and publishes nothing about them, which forces every scheduling question into a phone call — a conversion step, not a convenience.

### 2.5 No named trainers — P1

Course pages carry a generic mentors block. TryCatch, Naresh IT, Great Learning and Rahul Shetty Academy all name people. For a classroom institute where the trainer *is* the product, anonymity is a conversion cost as much as an E-E-A-T one.

### 2.6 ✅ Two pricing frictions that just got removed — 24 Nov 2026

Both were decided by the user and both are conversion wins before they are SEO wins. Spec in [19 §0.1 and §0.1a](19-pricing-and-batches-spec.md).

**The fee is GST-inclusive, and says so.** The single most common fee complaint in this market is a number that grows at the counter. "₹24,000, inclusive of GST, one-time payment" removes the "so what's the *real* price?" phone call — which is the same friction as §2.4's missing batch dates: a question that currently has to be asked rather than read.

**One price covers online and classroom.** This is the better of the two, because it removes a *comparison* rather than an ambiguity. A prospect weighing modes is no longer weighing money, so the conversation moves to schedule and travel — where the Mira Road campus is an asset rather than a cost. Three things follow for the pages:

| Where | Change |
|---|---|
| Course-page fee block | `₹24,000* · inclusive of GST · one-time payment · same fee online or classroom`, with the disclaimer visible below — never a tooltip |
| Mode-choice point | Where the page asks a prospect to pick a mode, state that the fee, hours, syllabus and certificate are the same, then let them choose on convenience |
| FAQ | The two new answer blocks in [12 §3.1](12-aeo-strategy.md): *"Is GST included?"* and *"Does online cost less?"* |

⚠ **And one that got worse, for Sales not for SEO.** The live Manual Testing page says ₹15,000 + GST online (≈ ₹17,700 all-in) against the new ₹24,000 — **+36%**. Anyone who enquired recently holds the old figure. That is a release-sequencing question ([19 §8](19-pricing-and-batches-spec.md) q15), and it is worth settling before the price goes live rather than after the first complaint.

**Competitive note:** of the five competitors, Great Learning and Rahul Shetty Academy are online-only, so neither can make the same-price claim at all. TryCatch, Besant and Naresh IT run both modes and none of them publishes a fee at all. CDPL would be the only institute in the set answering the question.

## 3. The trust problem is a conversion problem

The claims defects in §00.3.1 and §06.3 are usually discussed as policy risk. They are, more immediately, a conversion leak:

| What a prospect can see | Effect |
|---|---|
| Home says "600+ Students"; `/courses` says "25,000+"; city pages say "5,000+" and "10,000+" | A 40× contradiction on the institute's own site. Once noticed, every other claim becomes suspect |
| `/software-testing-course-in-mira-road` says "500+" and "5,000+" on one page | Visible without leaving the page |
| `/reviews` says 4.8/432; Justdial says 4.8/479; the defensible figure was 4.9/425 | Three versions of the social-proof number |
| "Placement guarantee" on 4 course pages, with no auditable outcome data | Sophisticated prospects discount it; parents may rely on it — which is the consumer-protection exposure |
| `AggregateRating` on `/cookies-policy` | Invisible to users, visible to Google |

**The counter-intuitive but correct move: remove rather than add.** A single substantiated figure ("4.8/5 from 479 verified Justdial reviews — read them here") converts better than five unverifiable ones, because it can be checked. CDPL's genuine assets — a verifiable certificate validator, a stated ISTQB partnership, named college MoUs, documented placement drives with Tech Mahindra and TransUnion CIBIL — are stronger proof than any student count, and they are currently buried while the invented numbers are prominent.

## 4. Page-by-page recommendations

### 4.1 Home
Answer block under the H1 (who, what, where, modes) · one substantiated trust figure, not five · batch dates or "next batch starts {date}" · campus photo linking to `/mira-road-campus` · keep the form.

### 4.2 Course pages (26)
Keep the form, add: next-batch table · fee range as a sentence where the number exists (6 pages still show none) · 2–3 named trainers with photo, credentials and LinkedIn · honest placement-support section replacing guarantee wording (4 pages) · sticky mobile WhatsApp/call bar · syllabus PDF behind the form (lead magnet) · remove the "Top 1%" and "#1" claims (2 pages) · fix "Why Master Automation in 2025?".

### 4.3 City pages (30)
**Add the form** · remove contradictory counts · honest mode statement ("classroom at Mira Road; live online for {city}") · city-specific FAQs rather than the shared seven-heading template · link to `/mira-road-campus` · WhatsApp on all 30, not 6 · verify the promised fees and batch dates actually appear (`/software-testing-course-in-mumbai` promises both in its meta).

### 4.4 Service pages (13)
**Add a B2B enquiry form** · a "programmes we have run" block linking to the real FDP/MoU/industrial-visit event pages · a named contact for institutional enquiries · a downloadable one-page programme brochure behind the form.

### 4.5 Fee pages (4 new)
Inline "exact quote in 24 hours" form · fee table by course · what's included and excluded · EMI · refund-policy link · WhatsApp.

### 4.6 `/mira-road-campus`
De-noindex first. Then: directions from both station exits · parking · map embed (lazy-loaded) · campus photos · on-site trainers · batch timetable · "areas we serve" with travel times · visit-booking form · click-to-call.

### 4.7 Blog (94)
93 already have a form. Add: a contextual course CTA matched to the post's topic rather than a generic one · answer-first opening (also the AEO fix) · an inline lead magnet on interview and salary posts (practice PDF, salary-band sheet).

### 4.8 `/reviews` and `/about-us`
Form or WhatsApp on both · one consistent rating figure, linked to the third-party source · an "Industry & Academic Partners" block on `/about-us` listing each college with a link to its event page (also the §11.3.1 link lever).

## 5. Measurement — fix this before optimising anything

**This is ticket one of the whole roadmap.** Without it, no CRO change can be evaluated and no claim in this document can be proven.

| # | Action | Detail |
|---|---|---|
| 1 | Mark `generate_lead` as a GA4 key event | Currently not a key event; only 19 key events in 13 months |
| 2 | Define the event taxonomy | `form_start`, `form_submit`, `generate_lead`, `whatsapp_click`, `call_click`, `syllabus_download`, `demo_booking` — each with page-path and course parameters |
| 3 | Filter bot traffic | Cycle 3: Direct 23,428 sessions at 24% engagement; Singapore 6,700 + China 4,600 users at ~2 s. Real Indian users: 7,260 in 13 months. Exclude internal IPs; apply a bot filter; report India-segmented |
| 4 | Export an organic-filtered landing-page report | Cycle 3's export was all-users, so no organic conversion figure exists |
| 5 | Tag every off-site link with UTM | GBP (`utm_campaign=gbp`), directories, WhatsApp, email |
| 6 | Reconcile against CRM | Form submits → enquiries → demo attended → admission. Online analytics alone cannot report admissions |
| 7 | Then baseline | Only after 1–6 does a conversion-rate baseline mean anything |

## 6. How organic enquiries should be tracked

| Stage | Definition | Source |
|---|---|---|
| Organic session | Session, `sessionDefaultChannelGroup = Organic Search`, India-segmented, bots excluded | GA4 |
| Engaged session | >10 s or ≥2 pageviews or a key event | GA4 |
| Enquiry (lead) | `generate_lead` — form submit, WhatsApp click or call click | GA4 key event |
| Qualified lead | Contactable, correct course, within catchment or accepts online | CRM, manual |
| Demo booked | Demo scheduled | CRM |
| Admission | Fee paid | CRM |
| Organic conversion rate | Enquiries ÷ organic sessions | GA4 |
| Cost per admission | Not applicable to organic, but useful versus the paid channel | CRM + ad spend |

**Attribution rule:** the landing page gets the credit, not the last page. For CDPL that means city pages and blog posts will take credit for enquiries that convert on `/contact-us` — which is correct, and is the only way to see whether the city-page forms (§2.1) actually work.

## 7. Priority order

| # | Action | Scope | Priority |
|---|---|---|---|
| 1 | GA4 key events, bot filtering, event taxonomy | Site-wide | **P0 — blocks everything** |
| 2 | Resolve the contradictory trust claims | 66 pages | **P0** |
| 3 | Remove placement-guarantee wording | 8 pages | **P0** |
| 4 | Lead form on 30 city pages | 30 | **P1** |
| 5 | B2B enquiry form on 13 service pages | 13 | **P1** |
| 6 | Real batch dates, visible + schema | 56 | **P1** |
| 7 | Named trainers with `Person` schema | 26 | **P1** |
| 8 | De-noindex and complete `/mira-road-campus` | 1 | **P1** |
| 9 | Fee range on the 6 course pages without one | 6 | **P1** |
| 10 | Syllabus-PDF lead magnet behind the form | 26 | **P2** |
| 11 | Sticky mobile WhatsApp/call bar | course + city | **P2** |
| 12 | Form/WhatsApp on `/about-us` and `/reviews` | 2 | **P2** |
| 13 | Contextual course CTAs on blog posts | 94 | **P2** |
| 14 | HTML payload reduction (504 KB median, 1,083 KB worst) | 217 | **P2** |
| 15 | CRM reconciliation of enquiry → admission | Process | **P2** |
