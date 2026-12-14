# 21 — Open Decisions: Questions for Management

**Date:** 25 November 2026 · **revised the same day** after `CDPL course Details & Fees.xlsx` arrived
**For:** Management sign-off
**Purpose:** every question Cycle 4 needs answered, in one place, each with a recommended answer so most can be settled with a yes or no.

> ## ✅ The new workbook answered four of these before the meeting
>
> `CDPL course Details & Fees.xlsx` (13 sheets, 25 Nov) superseded the 9-sheet file and closed four questions outright:
>
> | Was | Now |
> |---|---|
> | **A1** — six courses have two different prices; which is right? | ✅ **Resolved.** The tabs are named `V7.0` and `V6.0`, and a full diff shows 19 of 25 rows identical with the six differences all being **price reductions**. V7 is authoritative. *(One courtesy check on the Hero Program's −44% remains — see A1 below.)* |
> | **A3** — is SDET a sellable course? | ✅ **Answered.** SDET appears in all 13 sheets **only as a job profile.** It is a role, not a course |
> | **A8** — launch the Flagship rebrand? | ↻ **Sharper.** V7 has the "Flagship Programs" header with **nothing under it** — the five names exist only in V6, so it was not carried forward |
> | **B9** — is Playwright its own module? | ✅ **Answered.** It is taught inside the 55-hour web-automation certificate, not separately |
>
> **And it produced one new P1 finding and two new questions** — see **A12**, **B12** and **B13**. Detail in [19 §1.1, §1.6, §2.1](19-pricing-and-batches-spec.md) and [05 §A.5](05-technical-seo-audit.md).
>
> **Also noted:** prices and batches will be managed in Sanity by the developer, so none of the answers below need code work from the audit side.

## How to use this

Three sections, by urgency:

| Section | What it is | Open | Answered by the new workbook |
|---|---|---|---|
| **A** | Pricing and course facts | **9** | 2 *(A3, and A1 all but one line)* |
| **B** | Each blocks one piece of work | **12** | 1 *(B9)* |
| **C** | Not decisions — tool access and exports only | 6 | — |

**Each question has a recommended answer.** Where the recommendation is right, a "yes" is enough. Where it is not, the alternatives are listed.

**Two decisions are already taken** and are not repeated here: course fees come from `CDPL Course Details.xlsx` rather than the live site, prices are **inclusive of GST**, and **one price covers both online and classroom**. Recorded in [19-pricing-and-batches-spec.md §0](19-pricing-and-batches-spec.md).

---

# Section A — blocks publishing prices

## A1. ✅ Mostly resolved — one price worth a second look

The new workbook named its tabs `CourseDetails_V7.0_Sharable` and `CourseDetails_V6.0`, which settles the question: **V7 is authoritative.** A full diff of all 25 priced rows found **19 identical** and **6 that differ — every one of them a price reduction.**

| Course | V6 | **V7 (we will use this)** | Change |
|---|---|---|---|
| Advanced Software Testing | ₹60,000 → ₹48,000 | ₹50,000 → **₹45,000** | −17% |
| Advanced Automation Testing | ₹60,000 → ₹48,000 | ₹50,000 → **₹45,000** | −17% |
| Advanced Manual + Automation Master Program | ₹1,20,000 → ₹1,00,000 | ₹1,00,000 → **₹85,000** | −17% |
| Advanced Data Science & ML Masterclass | ₹1,40,000 → ₹1,12,000 | ₹1,20,000 → **₹1,00,000** | −14% |
| **Advanced Data Analytics – Hero Program** | ₹90,000 → ₹72,000 | ₹50,000 → **₹45,000** | **−44%** |
| Data Analytics with BI & Big Data Engineering Master Program | ₹1,10,000 → ₹88,000 | ₹1,00,000 → **₹85,000** | −9% |

**Nothing is blocked. We are proceeding with V7.** One question only, for confirmation rather than investigation:

**The Advanced Data Analytics – Hero Program dropped 44%.** Its history is ₹40,000 → ₹62,000 → ₹72,000 → ₹90,000 (V6) → **₹50,000 (V7)**, and V7's ₹45,000 is exactly the 50%-discount figure the earlier versions carried. That looks like a deliberate decision to publish the price Sales was already closing at — but it is the family whose fee page we build first, so it is worth one confirmation.

**Answer needed:** ☐ Yes, ₹50,000 → ₹45,000 is correct  ☐ No, it should be ₹______ → ₹______

## A2. ETL Testing has no price — now the only genuinely missing number

`/courses/software-testing-course/etl-testing` is a live page with a 2,844-word syllabus. Re-checked across all 13 sheets of the new workbook: **`CourseList` lists "ETL Testing & Development" as a product and `CourseWiseJobProfiles` gives it six job profiles** — more than any course except the Master Program. So the product is real and well documented. Only the fee is absent.

**Recommended:** supply the fee. `etl testing course` gets 260 searches a month at KD 23%, Besant is the only competitor targeting it, the syllabus is already written, and we now have six career outcomes to put on the page. This is the cheapest page upgrade in the whole plan — it needs one number.

**Answer needed:** ☐ Fee is ₹______ → ₹______  ☐ No fee yet — show "Fee on request" for now

## A3. ✅ Answered — SDET is a role, not a course

**No question needed.** Across all 13 sheets and every version from V1 to V7, **SDET appears only as a job profile** — the career outcome of Advanced Automation Testing and of the Master Program. It is in no course list and no price table.

**What we will do:** rebuild `/courses/software-testing-course/sdet-course` as a **role page** — what an SDET does, how to become one, which two CDPL programmes lead there — rather than a course page with a missing price. `sdet course` gets 260 searches a month at **KD 18%, the lowest difficulty of any CDPL course term**, so the page is worth doing properly; it just does not need a fee.

**Tell us only if this is wrong:** ☐ Actually we do sell SDET as a course — fee ₹______

## A4. Four courses have a 20% and a 30% price. Publish both, or only 20%?

| Course | 20% | 30% |
|---|---|---|
| Comprehensive Data Science & AI — Master Program | ₹1,44,000 | ₹1,26,000 |
| Digital Marketing With AI — BootCamp | ₹24,000 | ₹21,000 |
| Digital Marketing and Analytics — Master Program | ₹48,000 | ₹42,000 |
| Digital Marketing With AI — For Business Owners | ₹48,000 | ₹42,000 |
| Big Data Engineering | — | ₹42,000 *(only tier given)* |

**Recommended: publish the 20% figure only.** Hold the 30% as a sales lever behind the "contact us to get the final price" line — that is exactly what that line is for. Publishing both invites every prospect to ask for the lower one.

If the 30% must be public, it needs a **stated condition** — "early-bird, 15 days before batch start" or "full-programme enrolment". A discount with no condition is not a discount; it becomes the price.

**Answer needed:** ☐ 20% only  ☐ Both, condition is: ____________

*(Note: sheet 2's 50% figure on Advanced Data Analytics, ₹45,000, and the "Min fees" notes [figures internal — removed], are internal and will never be published.)*

## A5. Is EMI genuinely available, and on what terms?

The site **already says "0-cost EMI\*"** with an asterisk and no terms anywhere. That asterisk currently promises something the site does not explain.

**Recommended:** supply the terms and publish them. If there is no EMI arrangement, the asterisk and the claim must come down.

**Answer needed:** ☐ EMI available — provider: __________ · tenure: ______ · eligibility: __________ · processing fee: ______  ☐ Not available — remove the claim

## A6. Online and classroom cost the same. Is the *delivery* also the same?

> **↻ Mostly answered 27 Nov 2026** (for the campus page, `src/app/mira-road-campus/campus-content.ts`):
> - the syllabus, hours, certificate and fee are the same in both modes
> - online learners join the same batches live
> - in-person guidance is the classroom's only extra
>
> **Still open:**
> - Is it the same trainer in both modes?
> - Are sessions recorded?
> - Can a learner switch a single session between modes?

Confirmed that one price covers both modes. Before the site says so in writing, we need to know whether the two are genuinely equivalent.

**Recommended:** confirm same hours, same sessions, same trainer, same certificate. If the classroom batch includes anything extra (lab access, in-person mock interviews, campus library), name it — we will say so rather than implying the two are identical. Equal price with unequal content is a complaint waiting to happen.

**Answer needed:** ☐ Identical in both modes  ☐ Classroom additionally includes: ____________

## A7. The published price goes up. Does Sales need to handle that?

This is a Sales question, not an SEO one, but it needs settling before the release.

The live page says **"Online: ₹15,000 + GST"** for Manual Software Testing — roughly **₹17,700** all-in. The new price is **₹24,000** inclusive. That is **+36%**, and anyone who enquired in the last few weeks holds the lower figure.

**Recommended:** decide a cut-off — either honour the old quote for enquiries already in the pipeline, or set a date from which the new price applies. Also confirm 18% is the right GST rate; that is our assumption, not something the workbook states.

**Answer needed:** ☐ Honour old quotes until ______  ☐ New price applies from ______  ☐ No action needed · GST rate: ______%

## A8. A "Flagship Programs" rebrand was drafted, then not carried forward. Shelved or still coming?

> **↻ Updated 25 Nov.** In the new workbook, **V7 has the "Flagship Programs" header row with nothing under it** — the five names appear only in V6. So the rebrand was drafted and then dropped from the current version. That lowers the urgency, but an unshipped rebrand sitting in the previous version is exactly what gets half-implemented later, so it is still worth one line.

The five names, from V6:

| Draft name | Replaces |
|---|---|
| AI-Powered Software Testing – Manual, API & Database Mastery | Advanced Software Testing |
| AI-Driven Test Automation – Programming, Selenium & Framework Design Mastery | Advanced Automation Testing |
| Data Analytics Mastery – Excel, Power BI, Tableau & DBMS Mastery | Advanced Data Analytics |
| Data Science & ML Mastery – From Excel to AI/ML | Advanced DS & ML Master Program |
| AI-Driven Digital Marketing & Analytics | *(not stated)* |

**Recommended: launch the names, but change no URL and keep the searchable term in every page title.** So `Advanced Software Testing Course (AI-Powered) — Manual, API & Database`, not a title that drops "Software Testing".

Three reasons:
1. **New URLs would cost us.** The existing pages hold the internal links. Creating `/ai-powered-software-testing` beside `/advance-software-testing` is how 272 dead `/web-development-course-in-{city}` URLs happened.
2. **"AI" is an expensive word to lead with.** `ai in software testing` is 880 searches at KD 55% and `ai testing tools` 1,600 at KD 66%, while the terms we can actually win are the plain ones — `sdet course` KD 18%, `selenium course` KD 30%, `etl testing course` KD 23%. An AI-led title can cost us the ranking on the term that converts.
3. **"AI-Powered" must describe something real** in the syllabus — see B8.

**This should be decided separately from pricing and must not delay the price rollout.**

**Answer needed:** ☐ Shelved  ☐ Launch names, keep URLs and title keywords  ☐ Full rebrand including URLs *(not recommended)*

## A9. Is "Big Data Engineering" sold separately? The two authoritative sheets disagree

**V7 prices it** at 80 hours, ₹60,000 → ₹42,000. **`CourseList` omits it entirely.** So the price table says it exists and the product list says it does not.

The legacy sheet shows it *used* to be a standalone course (`Course 017`, ₹35,000) with its own page at `/big-data-engineering/` — which is now one of the 14 dead URLs in A12. It has 4 job profiles listed.

`big data course` gets 480 searches a month at KD 41%.

**Answer needed:** ☐ Yes, sold separately — we will build the page and point the old URL at it  ☐ No, only inside the Master Program — we will remove the V7 price row so the sheets agree

## A12. ⚠ NEW — 14 of CDPL's original course URLs are dead. Fix them?

**This is the most valuable thing the new workbook surfaced, and it needs no decision from Management beyond a go-ahead.**

`Sheet5` lists the original web page link for each of 18 courses. We tested all 18 live on 25 November. **14 return "page not found."** They include:

- **`/manual-software-testing/`** — the flagship course
- **`/advanced-software-testing/`**
- **`/advanced-manual-and-automation-testing-master-program/`** — the Master Program
- plus 11 others (Python, DBMS, Big Data, Comprehensive DS & AI, Deep Learning, Turbocharged Data Science…)

These were not draft pages. **Each one had a Razorpay payment link attached**, so each was promoted, shared and paid against. Anything still pointing at them — a backlink, an old brochure, a WhatsApp forward, a bookmark, a directory listing — now lands on an error page, and the three most valuable are the best pages CDPL ever had.

**Recommended: yes, redirect all 14.** It is 14 one-line rules, no content work, no risk to the four URLs that already redirect correctly. The full verified map is prepared — [data/legacy-course-urls-2026-11-25.csv](../data/legacy-course-urls-2026-11-25.csv), ticket C4-39.

**Answer needed:** ☐ Go ahead  ☐ Hold

⚠ **Separate item, for Accounts rather than the website.** Those 18 payment links are tied to **old prices** — Manual Testing at ₹25,000 against today's ₹24,000, the Master Program at ₹1,00,000/₹70,000 against today's ₹85,000. If any still work, someone could pay a superseded amount. We have deliberately **not opened or tested them.** Please have whoever owns the Razorpay account check which are active and close the stale ones.

## A10. The 30 city pages carry old prices in their page data. Confirm they come out?

The city pages contain fees of **₹19,999 / ₹29,999 / ₹35,000 / ₹49,999 / ₹59,999 / ₹1,50,000** in hidden page data (not visible to readers, but visible to Google). None of these match the workbook.

**Recommended:** remove all of them and feed the city pages from the same source as the course pages, so there is one price per course site-wide.

**Answer needed:** ☐ Remove, use the workbook prices  ☐ Those figures are correct for ____________

## A11. Final wording of the price disclaimer

Two versions:

- **Short:** *"Contact us to get the final price."*
- **Fuller:** *"The fee shown is for a one-time payment and is inclusive of GST. Contact us to get the final price for your batch and payment plan."*

**Recommended:** the short one beside the price, with the longer explanation in the fee FAQ below it. Short is more readable and more quotable.

**Answer needed:** ☐ Short  ☐ Fuller  ☐ Other: ____________

---

# Section B — each blocks one piece of work

## B1. Which student number can we actually prove?

The site currently states **five different figures at once**: "600+ Students", "500+ Learners", "25,000+ Students", "10,000+ Students", "5,000+ Students" — across 66 pages, two of them on the same page.

**Recommended:** pick the one number that can be evidenced from enrolment records, or publish none. Contradicting ourselves is worse than saying nothing, and it is the single biggest trust defect on the site.

**Answer needed:** ☐ The figure is ______ , evidenced by ____________  ☐ Publish no student count

## B2. ✅ Nearly answered — the review count is 432

You supplied the Google Business Profile count on 25 Nov: **432 reviews.**

| Source | Figure |
|---|---|
| **Google Business Profile, 25 Nov 2026** | **432** |
| Site claim | "425+ reviews" |
| Earlier audit count | 759 |
| Justdial | 479 (rating 4.8) |
| Trustpilot | 13 (rating 4.4) |

The site's "425+" is at least consistent with 432; the 759 figure is not and should go.

**Recommended: publish "432 Google reviews" with the rating, sourced and dated, and drop every other count.**

**Answer needed:** the Google rating to publish alongside it: ______ *(the count is settled)*

⚠ This does **not** change ticket C4-02. Citing the Google count as text is fine; marking up CDPL's own rating in schema is not, and it currently appears on 47 pages including the cookie policy. The data settles the cost of removing it: **those review stars earned 3 clicks in 16 months** ([22 §4](22-measurement-baseline.md)).

## B3. Can "50+ Hiring Partners" be backed by named companies?

**Recommended:** either name at least 10 of them on the page, or change the claim to what can be shown.

**Answer needed:** ☐ Yes — list attached  ☐ No — soften the claim to: ____________

## B4. Real batch dates — the most-asked question we do not answer

Not one page on the site says when the next batch starts. Competitors publish this. Every scheduling question currently becomes a phone call.

**Recommended:** supply the next two batches per course (or per group, for the four 20-hour crash courses — Advanced Excel, Power BI, Tableau, Prompt Engineering, which can share common batches), and name who will keep them updated. The system is built so past batches drop off automatically; it just needs the dates.

**Answer needed:** dates attached ☐ · who maintains them: ____________

## B5. Trainer consent and LinkedIn URLs

Ten trainers are named in the workbook: **Vaibhav Kakade, Pooja Bombatkar, Shoeb Shaikh, Teshoo Rai, Esha Prakash, Cezzane Khan, Rehmat Shaikh, Ashish Shetty, Khushbhu Mali, Aman Shaikh.**

For a classroom institute the trainer *is* the product, and every major competitor names people. We need consent to publish each name plus a LinkedIn URL and a one-line credential.

*(Vaibhav Kakade and Teshoo Rai already write on the blog, so their profiles can be linked to their author pages — one person, one identity.)*

**Answer needed:** ☐ Consent obtained for all 10 + URLs attached  ☐ Only these are publishable: ____________

## B6. Full Stack Development — are we launching it?

There is **no Full Stack course anywhere** — no page, no curriculum, no entry in the course data, nothing on any of 167 branches. "Full Stack Development" was added to the contact-form dropdown on 27 Oct 2026, so the intent exists.

**The demand is real and now measured:** 20,010 searches a month across the cluster at a median difficulty of 31% — the second-largest opportunity in the whole strategy. `python full stack developer course` is 2,900 at **KD 23%** and `mern stack course` 1,900 at **KD 24%**. TryCatch Classes is actively building this position in the next locality.

**Recommended:** decide yes or no. If yes, we need curriculum, stacks, duration, hours, mode, fee, EMI, eligibility, trainers and placement terms — nothing can be published without them. If no, say so and we stop reserving space for it.

*(One informational page — "Full Stack Developer Roadmap", 1,600 searches at KD 31% — can ship either way. It describes the career path, not a CDPL course, so it commits us to nothing and will measure real demand.)*

**Answer needed:** ☐ Launching — product facts to follow by ______  ☐ Not launching  ☐ Undecided — ship the roadmap page only

## B7. Can SQL be sold as a standalone short course?

`sql course` gets **6,600 searches a month at KD 23%** — the best volume-to-difficulty pair in the entire 150-keyword set. We teach SQL inside the DBMS course and inside the analytics courses, but nothing on the site targets the plain term.

**Recommended:** yes, if it is sellable — it is the cheapest large win available. If not sellable on its own, we will build it as a section under the Data Analytics page instead.

**Answer needed:** ☐ Sellable standalone — fee ₹______  ☐ Not standalone — build as a module page

## B8. Is there real AI content in the testing syllabus?

We want to publish an "AI in Software Testing" page (880 searches, and the only competitor publishing here is invisible to Google because their site needs JavaScript to read). But the page must describe what we actually teach.

This is the same question A8 raises: if the syllabus has no AI module, then "AI-Powered Software Testing" is a claim we cannot support, sitting in a page title.

**Answer needed:** ☐ Yes — module details attached  ☐ No AI module yet  ☐ Planned for ______

## B9. ✅ Answered — Playwright is inside the automation module

**No question needed.** Across all 13 sheets, Playwright appears in exactly one place: the certificate line *"Web Automation Testing using Selenium WebDriver/**Playwright** — CDPL Certificate — 55 hrs"*, on Advanced Automation Testing and the Master Program.

**What we will do:** publish the comparison post (`playwright vs selenium`, 1,900 searches at KD 30%) and add a Playwright **section** to the automation course page — not a standalone Playwright course page, which would have no product behind it. `playwright course` (480) will be served by the automation page rather than a page of its own.

## B12. ⚠ NEW — may we name Testriq as the internship host?

V7 says *"Assured Paid Internship for 3 months"*. The legacy sheet says *"Assured Internship at **TESTRIQ**"*, on four programmes.

**A named host is much stronger than an unnamed promise.** "Assured paid internship" from a training institute reads like marketing. "A 3-month paid internship at Testriq, a software-testing services company" is a checkable fact — the kind an AI assistant repeats and a parent believes. It is also the single best justification for the Master Program's ₹85,000 against local rivals at ₹37,000–49,000, and it is currently not marketed at all.

**Two things to confirm, and both matter:**

1. **Is the arrangement still live?** The Testriq naming appears only in the legacy sheet, not in V7. If it has lapsed, publishing it is a claim we cannot defend — the same category of problem as the five different student counts.
2. **If Testriq and CDPL are related companies, we will say so.** Writing "assured internship at Testriq" without that context reads as an external placement when it is an internal one. The honest version — *"a 3-month paid internship at Testriq, our software-testing services partner"* — costs nothing and protects the claim.

**Answer needed:** ☐ Still live, name it · relationship to state: ____________  ☐ Lapsed — keep it unnamed  ☐ Do not mention the internship

## B13. ⚠ NEW — should we use the 72 job profiles?

`CourseWiseJobProfiles` gives, for 19 courses, the **job titles each course leads to** and the **skills and tools** behind them — 72 rows in all. Nothing on the site uses this.

**Recommended: yes.** It is already written, it is specific, and it fills the exact gap after the fee and before the enquiry where our course pages currently go generic. Three uses: a real "career outcomes" block on every course page, the role list for the salary posts, and six named outcomes for the ETL page.

**One caution:** the profiles list job titles and tools, **not salaries** — the workbook has no salary data anywhere, confirmed across all 13 sheets. Salary bands still have to come from a named external source with the month cited.

**Answer needed:** ☐ Use them  ☐ Review them first  ☐ Out of date — do not use

## B14. ⚠ NEW — Cyber Security & SOC course: seven facts before the page can launch

*Added 14 Dec 2026.* The copy is ready in [26](26-cyber-security-soc-page.md). The brochure leaves these out or contradicts itself.

| # | Needed | Answer |
|---|---|---|
| 1 | **Fee, inclusive of GST** | ____________ |
| 2 | First batch date, weekday or Saturday | ____________ |
| 3 | **Classroom batch at Mira Road confirmed?** Lab machines or own laptop? | ____________ |
| 4 | Trainer name, with consent to publish | ____________ |
| 5 | 12th-pass students accepted? Which streams? | ____________ |
| 6 | Names, topics and hours of Modules 1–4 (missing from the PDF) | ____________ |
| 7 | Recordings provided? (same question as A6) | ____________ |

**Only item 3 blocks launch.** The rest make the page stronger; unanswered lines are removed, not guessed.

## B10. The jobs page — what is it for?

`/jobs/live-jobs` receives about 2,700 redirected clicks, and the biggest single traffic source the site ever had was a third-party job listing that was removed in August 2026.

**Answer needed:** ☐ Curate a real job feed  ☐ Re-purpose the page as placement proof  ☐ Leave as is

## B11. ⚠ Now worth closing — the backlink export shows what is pointing at the site

Cycle 1 prepared a disavow list in May 2026 and nobody knows whether it was submitted. The 25 Nov Semrush export makes that worth two minutes of someone's time:

- **8,080 links from 6,572 domains.** **99.92% of those domains score 0–10** on authority. **Not one scores above 35.**
- **About 6,750 links (83%)** have anchor text that is an advert for a link-selling service naming cinutedigital.com: *"High Quality PBN Backlinks for cinutedigital.com…"* (3,667 links), *"Premium SEO Backlinks cinutedigital.com…"* (2,006), several Telegram link-seller handles.

**What this most likely is:** link vendors spamming forums and using CDPL's domain as their example. Nobody buying links uses *"High Quality PBN Backlinks for cinutedigital.com"* as the anchor — that is the seller advertising, not a link working.

**Three things to be clear about, so this is not over-read:**

1. **There is no manual action against the site** — you confirmed that. Google has not penalised anything.
2. Google says it ignores most spam links automatically and that disavow is rarely needed. **This is not an emergency.**
3. **Do not buy links to counteract it.** The profile needs the opposite: a handful of real, nameable links. The college and event links in [11-offpage-strategy.md](11-offpage-strategy.md) are worth more than all 6,572 of these domains combined.

**Answer needed:** ☐ Yes, uploaded ______  ☐ No  ☐ Don't know — someone with GSC access can check in two minutes

**And one free win from the same export:** **Internshala** (authority 57) links to four competitors and not to CDPL — which runs an internship programme, a placement cell and an assured-internship Master Program. That is a profile to claim, not an outreach campaign. Same for Collegedunia (authority 73, links to four competitors).

---

# Section C — access and exports (not decisions)

These are the last things stopping us from measuring results rather than estimating them. Search volumes have arrived; what is missing is **our own performance data**.

> **✅ Most of this arrived on 25 November.** Search Console, the backlink export, the link gap matrix, Google Business Profile, the review count, the Lighthouse sheet and "no manual actions" are all in. Analysis: **[22-measurement-baseline.md](22-measurement-baseline.md)**. What is left is below.

| # | What | Status |
|---|---|---|
| ~~C1~~ | GSC Performance (Queries + Pages, 16 months) | ✅ **SUPPLIED.** 5,610 clicks / 339,578 impressions analysed in [22](22-measurement-baseline.md) |
| **C1b** | GSC **Links**, **Core Web Vitals (field)** and **Coverage/Pages** reports | ⏳ **Still needed.** Field CWV is what ranks — the Lighthouse sheet is lab data on staging. Coverage tells us whether the soft-404 routes are inflating the index |
| ~~C2~~ | GA4 landing pages | ✅ **SUPPLIED** on the second attempt (the first file was the *Testriq* property). 1,938 sessions / 22 key events, 28 days — and it found that **20% of sessions land on a 404** ([22 §7](22-measurement-baseline.md)) |
| **C2b** | **GA4 filtered to organic**, India, bots excluded, 13 months, + key-event definitions | ⏳ The supplied export is All Users over 28 days, so no *organic* conversion rate exists yet |
| ~~C3~~ | Google Business Profile | ✅ **SUPPLIED.** 9,253 actions, 157 search terms, 432 reviews. The profile is found through *course* searches while the website is not — [22 §6](22-measurement-baseline.md) |
| **C3b** | GBP **date range** for the 9,253 figure, plus **categories** and the **exact profile name** | ⏳ Without the period, no monthly rate can be derived. The profile name matters because Cycle 3 flagged a keyword-stuffed version as a suspension risk |
| ~~C4~~ | Backlink export | ✅ **SUPPLIED.** 8,080 links, 6,572 domains — **99.92% score 0–10 and 83% of anchors are link-spam adverts**. No manual action, so not urgent. See B11 |
| **C5** | Volume for **`advanced excel course`** | ⏳ The one keyword of 151 that came back empty — and it is a live crash course |
| **C6** | Volume for **`digital marketing course`** / **`digital marketing courses`** | ⏳ Two sources disagree (14,800 vs the seven measured DM terms totalling 3,860). Worth settling before committing content budget |

---

## Quick summary for the conversation

If time is short, these five decide the most:

1. **A12** — go-ahead to redirect the 14 dead course URLs. Costs nothing, recovers the flagship pages, needs only a yes.
2. **B1** — which student count is real. Five contradictory figures across 66 pages is the biggest trust defect on the site.
3. **B4** — real batch dates. The most-asked question the site does not answer.
4. **B6** — Full Stack yes or no. 20,010 searches a month, and a competitor is building it now.
5. **A2** — the ETL Testing fee. One number unlocks a page that is otherwise ready.

Everything else in Section A can be answered with the recommended option. Section B items each hold one page; none blocks the others.

### What we are getting on with regardless

Nothing in this list is stopping the quarter. Already settled and in progress: **V7 prices** with GST-inclusive labelling, one price across both modes, the interview-question cluster (29,250 searches a month, no decision needed), the Faculty Development page, the campus page, and the 14 redirects as soon as A12 is a yes. Prices and batches will be loaded through Sanity by the developer.
