# 25 — Data Science Local Pages: Content + Consolidation

**Date:** 1 December 2026
**Scope:** the Data Science city pages. **Three pages are kept and rewritten** (Mira Road, Mumbai, Thane). **Eight are redirected** (seven non-campus cities plus Mumbai Central).
**Evidence:** live crawl and Search Console API, 1 Dec 2026 — 16 months to 28 Nov. Course facts come from `CDPL course Details & Fees.xlsx` (V7), and the GST and same-fee decisions from [19 §0](19-pricing-and-batches-spec.md).

> ### How to use this document
>
> - **Content team:** §3–§5 are ready-to-publish copy. Anything in **[CONFIRM: …]** is a fact we do not have yet — **get it confirmed or delete the sentence. Do not publish a guess.**
> - **Developer:** §6 is the price and campus block (rendered from Sanity, not typed into the copy), §7 lists what to remove from the live pages, and §8 is the redirect ticket (**C4-44**, also in [23](23-developer-handover.md)).

---

## 1. The decision, and the evidence behind it

| Page | 16 months (impr / clicks / pos) | Last 3 months | Content shared with sibling pages* | Decision |
|---|---|---|---|---|
| `/data-science-course-in-mira-road` | 1,238 / **10** / **9.4** | — | template twin of Thane | ✅ **Keep — campus page. Rewrite (§3)** |
| `/data-science-course-in-mumbai` | 3,769 / 4 / 31.1 | 139 / 0 / 46.6 | 60–61% | ✅ **Keep — umbrella page. Rewrite (§4)** |
| `/data-science-course-in-thane` | 436 / 1 / 43.0 — **noindex today** | — | template twin of Mira Road | ✅ **Keep, rewrite (§5), then index** |
| `/data-science-course-in-pune` | 3,192 / 0 / 67.0 | 602 / 0 / 64.6 | 60–74% | ↪ 301 |
| `/data-science-course-in-kolkata` | 1,561 / 1 / 60.3 | 180 / 0 / 52.1 | 61–82% | ↪ 301 |
| `/data-science-course-in-hyderabad` | 1,391 / 1 / 61.2 | 119 / 0 / 39.7 | 61–82% | ↪ 301 |
| `/data-science-course-in-delhi` | 2,767 / 1 / 50.8 — noindex | 39 / 0 / 59.1 | 61–89% | ↪ 301 |
| `/data-science-course-in-bengaluru` | 303 / 0 / 65.0 — noindex | 0 | 61–89% | ↪ 301 |
| `/data-science-course-in-mumbai-central` | noindex, still shown | 16 impr at pos 81.9 for `data science course in mumbai` | — | ↪ 301 to the Mumbai page |
| `/software-testing-course-in-chennai` | 1,593 / 1 / 59.0 | 411 / 0 / 62.5 | 71% with Ahmedabad | ↪ 301 |
| `/software-testing-course-in-ahmedabad` | 839 / 1 / 26.1 — noindex | 101 / 0 / 35.7 | 71% with Chennai | ↪ 301 |

\* 6-word shingle overlap with city names masked. Bengaluru vs Delhi share **89%** of their text.

**Why only these three.** CDPL has **one classroom — Mira Road.** Google ranks local results by proximity to a real location, so a page for a city where CDPL has no presence cannot win the local pack, and near-identical city pages look like doorway pages. The numbers agree: across the seven non-campus pages, **zero clicks in the last three months.**

Thane is kept because it sits on the road route to the campus and has the best measured local keyword in the whole data set — `data science course in thane`, **480 searches a month at difficulty 9%** — and because the rewrite in §5 is honest about where the classroom is.

**Realistic expectation, stated plainly:** `data science course in mumbai` is 1,600 searches at difficulty 56%. That is months of work, not weeks. The Mira Road and Thane terms are where early movement is realistic.

---

## 2. Who owns which keyword — read before writing anything

Each keyword belongs to **one** page. A page may mention the others' terms naturally, but never in its title, H1 or first H2.

| Page | Primary keyword | Secondary keywords (use each once or twice, naturally) | Must NOT target |
|---|---|---|---|
| **Mira Road** | data science course in mira road | data science classes near me · data science institute in mira road · data science course near mira road station · classroom data science course | Mumbai as a whole, Thane, data analyst terms |
| **Mumbai** | data science course in mumbai (1,600/mo) | data science course in mumbai with placement · data science course fees in mumbai (110/mo) · data science institute in mumbai · data science classes in mumbai | "near me", Mira Road as the headline, Thane |
| **Thane** | data science course in thane (480/mo, KD 9%) | data science training in thane · data science institute in thane · data science classes in thane · online data science course for thane | Mumbai, Mira Road as the headline |

**Three conflicts to clear at the same time:**

1. **The Masterclass course page is outranking the Mumbai page for its own term.** `/courses/ds-ml-courses/data-science-course` is at position 39.7 for `data science course in mumbai`, against the city page's 78.5, because "Mumbai" appears **39 times** on it. Cut that to the mentions that genuinely help — the delivery location, once or twice — and link to the Mumbai page instead.
2. **The Mira Road page currently ranks for data-analyst terms** — `data analyst course in mira road` (103 impressions, position 11). That keyword belongs to `/business-intelligence-course-in-mira-road`. The rewrite links to it rather than chasing it.
3. **Mumbai Central** is a noindexed duplicate still being shown for the Mumbai term → redirect (§8).

**Writing rules used in all three pages:**

- The primary keyword appears in the title, the H1, the first 100 words and one H2 — then **only where a person would naturally say it.** That works out to about 4–6 uses in 1,200–1,500 words. Everywhere else, use plain variants such as "the course", "our classroom" or "the programme".
- **Every page answers its main question in the first 60 words.**
- **No figure that cannot be evidenced.** No student counts, no "100%", no "600+ hours", no hiring-partner names, no salary figures. Those are all live on the current pages and all come out (§7).
- **Each page has its own angle, sections and FAQ.** They are not one template with the city name swapped.

---

## 3. `/data-science-course-in-mira-road` — the campus page

**Angle:** the classroom is *here*. This page is for people who can walk or take one local train to the campus, and it answers what a person standing at Mira Road station wants to know.

| Element | Copy |
|---|---|
| **Title tag** (53) | `Data Science Course in Mira Road | Classroom – CDPL` |
| **Meta description** (147) | `Learn data science in a classroom opposite Mira Road station (E). Python, machine learning and AI programmes, same fee online or offline. Visit us.` |
| **URL** | unchanged |
| **H1** | Data Science Course in Mira Road, Opposite the Station |

### Opening (answer block)

> CDPL runs its data science course in Mira Road from one classroom campus: Office 203 & 204, B-Wing, Shanti Shopping Centre, directly opposite Mira Road station (East). You can learn Python, statistics, machine learning and generative AI in a classroom batch, or join the same batch live online. The fee is the same either way, and it includes GST.

### H2 — Why learn data science in a classroom

> Data science is learned by doing — writing code, getting it wrong and fixing it with someone beside you. A classroom gives you that: a trainer who can see your screen, classmates working on the same dataset, and a fixed time each week that keeps you moving when self-paced videos would stall.
>
> Sessions run for two hours, and most learners spend six to eight hours a week on the course, including practice. If a train is late or a meeting runs over, you can join that day's session live online instead of missing it. [CONFIRM: switching a single session to online is allowed — the current Mumbai page says so.]

### H2 — What you can study at the Mira Road campus

> Every data science programme below runs in classroom batches here as well as online. Start with the one that matches where you are today.

| Programme | Length | Best for | Fee* |
|---|---|---|---|
| [ML & Data Science with Python — Hero Program](/courses/ds-ml-courses/machine-learning-course) | 95 hours · 12 weeks | Complete beginners — no coding needed | *from Sanity* |
| [Machine Learning Algorithms using Python](/courses/ds-ml-courses/machine-learning-using-python) | 45 hours · 7 weeks | You already know Python | *from Sanity* |
| [Machine Learning & Data Visualisation with R](/courses/ds-ml-courses/data-visualization-in-r-programming) | 20 hours · 3 weeks | Researchers and analysts who prefer R | *from Sanity* |
| [Deep Learning, NLP & Generative AI](/courses/ds-ml-courses/generative-ai-course) | 55 hours · 8 weeks | After the Hero Program | *from Sanity* |
| [Advanced Data Science & ML Masterclass](/courses/ds-ml-courses/data-science-course) | 200 hours · 30 weeks | A full career switch | *from Sanity* |
| [Comprehensive Data Science & AI — Master Program](/courses/ds-ml-courses/ai-course) | 255 hours · 36 weeks | The full path, from Python to generative AI | *from Sanity* |

> \* Fees render from the Sanity pricing block in §6 — inclusive of GST, one-time payment, *Contact us to get the final price.*

> **Not sure which to pick?** Most beginners start with the Hero Program. If you already work with data in Excel and want dashboards rather than models, our [Business Intelligence course in Mira Road](/business-intelligence-course-in-mira-road) is the better fit.

### H2 — Finding the campus

> **Address:** Office 203 & 204, B-Wing, 1st Floor, Shanti Shopping Centre, Opposite Mira Road Station (E), Mira Bhayandar, Maharashtra 401107
> **Hours:** Monday to Friday 9 AM – 6 PM · Saturday 9 AM – 3 PM · Sunday closed
> **Phone:** +91 84889 88984
>
> Take the East exit at Mira Road station; Shanti Shopping Centre is directly across the road. Go to B-Wing, first floor. [CONFIRM: walking time from the platform, and whether there is parking nearby.]
>
> The campus is easiest to reach from Mira Road, Bhayandar, Kashimira, Dahisar, Borivali, Naigaon and Vasai — all on or near the Western Line. [Full directions and campus photos →](/mira-road-campus)

➕ Map embed (as on the campus page).

### H2 — What a week on the course looks like

> Each week mixes short concept sessions with hands-on work in Jupyter notebooks. A typical module covers one idea — cleaning a messy dataset, building a regression model, or testing whether a result is real or chance — and ends with you applying it to a dataset of your own.
>
> By the end of the Hero Program you will have built projects you can show an employer, covering data cleaning and exploration, visualisation with Matplotlib and Seaborn, statistics, and machine learning with scikit-learn. You also earn CDPL certificates in Python Programming, Data Visualisation in Python, Statistics & Probability, and Machine Learning Algorithms.

### H2 — Who this course suits

- **Graduates and final-year students** who want a first data role. No coding is needed for the Hero Program.
- **Working professionals** in finance, operations or marketing who already work with data and want to model it.
- **Software testers and developers** moving into machine learning — you can start with the ML Algorithms course if you already know Python.

### H2 — Career paths after the course

> The roles our programmes prepare you for include **Data Analyst, Data Scientist, Machine Learning Engineer, Python Developer** and — after the Deep Learning and Master programmes — **NLP Engineer** and **Generative AI specialist**. CDPL's placement cell helps with your résumé, mock interviews and introductions to openings. [CONFIRM: exactly what placement assistance includes.] We do not guarantee a job — nobody honestly can.

### H2 — Frequently asked questions *(FAQPage schema)*

**Is there a data science institute near Mira Road station?**
Yes. CDPL's campus is in Shanti Shopping Centre, B-Wing, directly opposite the East exit of Mira Road station.

**Can I attend a demo class before joining?**
[CONFIRM: is a free demo class offered?] Book a campus visit or call +91 84889 88984, and a counsellor will walk you through the course and show you the classroom.

**Do I need to know coding?**
Not for the Hero Program — it starts from Python basics. The ML Algorithms course expects you to know Python already.

**Is the classroom course more expensive than online?**
No. The fee is the same for both, inclusive of GST. The syllabus, hours and certificates are identical.

**What if I miss a classroom session?**
You can join that day's session live online instead. [CONFIRM: are sessions recorded?]

**Are there weekend batches?**
[CONFIRM — show the next batches from Sanity once batch dates are loaded.]

### Closing CTA

> **See the classroom before you decide.** Book a visit, meet a trainer and get a straight answer on which programme fits you.
> [Book a Campus Visit] · [WhatsApp us] · [Call +91 84889 88984]

**Images (real campus photos only — no stock):** the building seen from the station exit · the classroom during a data science session · a learner's screen showing a notebook · reception. Alt text should describe the photo, e.g. `Data science classroom batch at CDPL, Mira Road`.

---

## 4. `/data-science-course-in-mumbai` — the umbrella page

**Angle:** the decision guide for anyone in Mumbai choosing a data science course — what the course covers, what it costs, where you learn it, and whether the commute makes sense. It is honest about the single campus and makes online a first-class option, not an apology.

| Element | Copy |
|---|---|
| **Title tag** (55) | `Data Science Course in Mumbai - Fees & Placement | CDPL` — **keep as is.** It matches search intent, and changing a ranking page's title adds risk with no gain |
| **Meta description** (152) | `Data science course in Mumbai: Python, machine learning and AI. Classroom batches in Mira Road or live online, same fee incl. GST. See fees and batches.` |
| **H1** | Data Science Course in Mumbai: Classroom in Mira Road or Live Online |

### Opening (answer block)

> CDPL's data science course in Mumbai is taught in two ways: in a classroom at our Mira Road campus on the Western Line, or live online with the same trainers and the same batch. Programmes run from a 20-hour R course to a 255-hour Master Program covering Python, machine learning and generative AI. Fees are inclusive of GST and identical in both modes.

### H2 — How to choose a data science course in Mumbai

> Most data science courses in Mumbai teach the same core — Python, statistics, machine learning. The differences that matter are in how you learn it:
>
> - **Is there a classroom you can actually reach?** A course two hours away will not survive your first busy month.
> - **Will you build real projects?** Employers ask what you built, not which certificate you hold.
> - **Is the fee clear before you speak to Sales?** If a course will not tell you its price, ask why.
> - **Are the placement claims specific?** "Assistance" should mean named activities — résumé reviews, mock interviews, referrals — not a percentage.
>
> We publish our fees, our hours and our syllabus for exactly that reason.

### H2 — Data science programmes and fees

*(the same programme table as §3, rendered from Sanity, with fees, hours and duration)*

> **Fees are inclusive of GST, paid once.** EMI may be available — [CONFIRM: provider and terms] — and the fee does not change between classroom and online. *Contact us to get the final price.*

### H2 — Studying from different parts of Mumbai

> Our only classroom is in Mira Road, directly opposite the station. Whether to travel or study online depends mostly on which line you live on:
>
> - **Western Line — Borivali, Kandivali, Malad, Goregaon, Andheri:** Mira Road is a direct Western Line local, with no change of train.
> - **Mira-Bhayandar, Vasai and Virar:** the campus is a short ride away — see our [Mira Road data science course](/data-science-course-in-mira-road).
> - **Thane and Ghodbunder Road:** road access via Ghodbunder Road, or learn online — see [Data science for Thane learners](/data-science-course-in-thane).
> - **Central Mumbai, Harbour Line and Navi Mumbai:** the commute is long, and most learners from these areas choose live online. You get the same trainers, the same live sessions and the same certificates.
>
> You can switch an individual session between classroom and online when your week demands it.

### H2 — What the Mumbai job market looks for

> Mumbai's demand for data skills is spread across banking, insurance, capital markets, media and e-commerce. Across those employers, entry-level data roles tend to ask for the same core: **SQL and Python for working with data, statistics to judge whether a result is meaningful, and the ability to explain a finding to someone who is not technical.** Our programmes are built around those three things, with machine learning and generative AI on top.
>
> The roles our programmes are mapped to include Data Analyst, Business Analyst, Data Scientist and Python Developer; the advanced programmes add Machine Learning Engineer, NLP Engineer and Generative AI specialist.

*(No salary figures: the workbook has none, and unsourced ranges are on the removal list in §7. If salaries are added later, cite the source and month.)*

### H2 — What you build during the course

> In the Hero Program you work through data cleaning and exploratory analysis, visualisation, statistics and hypothesis testing, and core machine-learning algorithms with model validation — each applied to a dataset rather than a slide. The Masterclass adds SQL, Excel and BI dashboards in Power BI and Tableau; the Master Program adds R, deep learning, NLP, generative AI and prompt engineering.

### H2 — Frequently asked questions *(FAQPage schema)*

**What is the fee for a data science course in Mumbai at CDPL?**
It depends on the programme — from a 20-hour R course to a 255-hour Master Program. Every fee is listed above, inclusive of GST, and is the same online or in the classroom.

**Does CDPL have a campus in Andheri or central Mumbai?**
No. Our only classroom is in Mira Road, opposite the station. From the Western suburbs it is a direct local train; from elsewhere, most learners join live online.

**Does the course include placement assistance?**
Yes — résumé support, mock interviews and help applying to openings. [CONFIRM exact scope.] We do not promise a job, and you should be wary of anyone who does.

**Can I study data science while working full time?**
Yes. Plan for six to eight hours a week. [CONFIRM: evening and weekend batch availability, shown from Sanity.]

**Which programme should a complete beginner choose?**
The ML & Data Science with Python Hero Program. It starts from Python basics and needs no coding background.

**Will I get a certificate?**
Yes — CDPL certificates for each module you complete, listed on each course page.

### Closing CTA

> **Talk to a counsellor about the right programme** — or visit the Mira Road classroom first.
> [Book a Free Demo] · [Visit the campus](/mira-road-campus) · [WhatsApp]

**Keep from the current page:** the curriculum section, the projects section and the "which parts of Mumbai" answer — rewritten as above. **Remove:** the list in §7.

---

## 5. `/data-science-course-in-thane` — for Thane learners

**Angle:** **honesty as the differentiator.** CDPL has no Thane centre, and the current page wrongly says the course is "near Thane Station" — eight times. This version tells a Thane learner exactly what their options are, which is what they actually need to decide.

| Element | Copy |
|---|---|
| **Title tag** (59) | `Data Science Course in Thane – Online or Mira Road | CDPL` |
| **Meta description** (146) | `Data science course for Thane learners: join live online, or study in our Mira Road classroom via Ghodbunder Road. Same fee either way, incl. GST.` |
| **H1** | Data Science Course in Thane: Learn Live Online or at Our Mira Road Classroom |

### Opening (answer block)

> If you are looking for a data science course in Thane, here is the honest answer first: CDPL does not have a centre in Thane. Learners from Thane take our course in one of two ways: live online, in the same real-time batch as our classroom students, or in person at our Mira Road campus, reachable from Thane by road via Ghodbunder Road. The syllabus, trainers, certificates and fee are the same either way.

### H2 — Live online: how it actually works for Thane learners

> Online here means live, not recorded videos. You join the same session as the classroom batch, at the same time, and can ask the trainer questions as they come up. You write code in your own notebook while the trainer works through the same problem.
>
> If you live in Thane, Kalwa, Mumbra or along the Central Line, this saves a long weekly commute without losing the trainer contact that makes a classroom worth it. [CONFIRM: are sessions recorded for revision?]

### H2 — Or come to the classroom in Mira Road

> If you prefer to learn in a room with other people, our campus is opposite Mira Road station (East). From Ghodbunder Road and the Thane West side it is a road journey — [CONFIRM: typical travel time]. One option is to attend weekend batches in person and weekday sessions online. [CONFIRM: mixing modes is allowed.]
>
> **Campus:** Office 203 & 204, B-Wing, 1st Floor, Shanti Shopping Centre, Opposite Mira Road Station (E), Mira Bhayandar 401107 · [Directions →](/mira-road-campus)

### H2 — Which data science programme fits you

*(Shorter than the Mumbai table. Show three options, with links to all six.)*

> - **New to data and coding?** The [ML & Data Science with Python Hero Program](/courses/ds-ml-courses/machine-learning-course) — 95 hours over 12 weeks, from Python basics to machine learning.
> - **Already know Python?** [Machine Learning Algorithms using Python](/courses/ds-ml-courses/machine-learning-using-python) — 45 hours.
> - **Planning a full career switch?** The [Advanced Data Science & ML Masterclass](/courses/ds-ml-courses/data-science-course) (200 hours) or the [Comprehensive Data Science & AI Master Program](/courses/ds-ml-courses/ai-course) (255 hours).
>
> Fees are inclusive of GST and the same online or in the classroom. *(Fee block from Sanity, §6.)*

### H2 — Studying data science from Thane while working

> If you work full time, plan for six to eight hours a week. Studying online removes the travel time that usually makes that hard to sustain. [CONFIRM: evening/weekend batch timings, shown from Sanity.]

### H2 — Frequently asked questions *(FAQPage schema)*

**Is there a CDPL data science institute in Thane?**
No. CDPL's only classroom is in Mira Road. Thane learners study live online or travel to Mira Road.

**Is the online course cheaper?**
No — the fee is the same as the classroom course, inclusive of GST.

**Is online data science training as good as classroom training?**
The content, trainers and certificates are identical. What you trade is the in-room experience against the commute. If you are unsure, try a demo session in both modes.

**How do I get from Thane to the Mira Road campus?**
By road via Ghodbunder Road. [CONFIRM: typical travel time and public transport option.]

**Will I get placement assistance if I study online?**
Yes — the same assistance as classroom learners. [CONFIRM scope.]

### Closing CTA

> **Try a live online session from home** — or plan a visit to the Mira Road classroom.
> [Book a Free Demo] · [WhatsApp]

**After publishing: remove the `noindex` and add the page to `sitemap.xml`** — and only after the "near Thane Station" wording is gone.

---

## 6. Shared blocks — built once, rendered on all three pages

**Price block (from Sanity, [19 §4](19-pricing-and-batches-spec.md)) — never type prices into page copy:**

| Programme | Hours / weeks | Fee |
|---|---|---|
| ML & Data Science with Python — Hero Program | 95 h / 12 wk | ₹48,000\* ~~₹60,000~~ |
| Machine Learning Algorithms using Python | 45 h / 7 wk | ₹24,000\* ~~₹30,000~~ |
| ML & Data Visualisation with R | 20 h / 3 wk | ₹12,000\* ~~₹15,000~~ |
| Deep Learning, NLP & Generative AI | 55 h / 8 wk | ₹32,000\* ~~₹40,000~~ |
| Advanced Data Science & ML Masterclass | 200 h / 30 wk | ₹1,00,000\* ~~₹1,20,000~~ |
| Comprehensive Data Science & AI — Master Program | 255 h / 36 wk | ₹1,44,000\* ~~₹1,80,000~~ |

Each fee shows **inclusive of GST · one-time payment · same fee online or classroom**, with *\*Contact us to get the final price.* as visible text. **No "X% off" badge.** Figures are from V7 and must come from Sanity, so the city pages can never disagree with the course pages.

**Campus block:** address, hours, phone, map and the "Book a Campus Visit" button — shared with `/mira-road-campus`. ⚠ The button must open a real visit form, not "Book a Free Demo" ([23 C4-06 follow-ups](23-developer-handover.md)).

**Schema on each page:** `BreadcrumbList` + `FAQPage` (that page's own FAQs) + a `Course` with `offers.priceSpecification.minPrice` and `valueAddedTaxIncluded: true`, `offers` once on the `Course`, and `CourseInstance` per real batch. `LocalBusiness` with the Mira Road address **only** — never a Thane or Mumbai address. **No `AggregateRating`.**

---

## 7. Remove from the live pages before the new copy goes up

Found on 1 Dec 2026:

| Claim on the live page | Page(s) | Why it comes out |
|---|---|---|
| **"near Thane Station, Mumbai"** — eight times, including the title | Thane | **False.** There is no CDPL centre near Thane station |
| **"600+ hours"** | Mumbai, Mira Road, Thane | The largest DS programme is **255 hours** (V7) |
| **"15+ real-world projects"** | Mumbai | Not stated anywhere in the workbook |
| **"5000+ Students"** | Mumbai, Mira Road, Thane | One of five contradictory student counts on the site (decision B1) |
| **"100% Placement Support"** | Mira Road | Reads as a guarantee (ticket C4-04) |
| **"starts at lowest price"** | Mumbai fee FAQ | A placeholder, not a fee |
| "Master Data Science with our **industry-leading** certification course" | Mira Road, Thane meta descriptions | An unsupported superlative |

---

## 8. Redirects — ticket C4-44

**Effort: S · Ship after §3–§5 are live, so the destinations are the improved pages.**

| From | 301 to | Why there |
|---|---|---|
| `/data-science-course-in-pune` | `/courses/ds-ml-courses` | No campus; these learners can only study online, and the hub is the online page |
| `/data-science-course-in-kolkata` | `/courses/ds-ml-courses` | Same |
| `/data-science-course-in-hyderabad` | `/courses/ds-ml-courses` | Same |
| `/data-science-course-in-delhi` | `/courses/ds-ml-courses` | Same |
| `/data-science-course-in-bengaluru` | `/courses/ds-ml-courses` | Same |
| `/data-science-course-in-mumbai-central` | `/data-science-course-in-mumbai` | A Mumbai locality page competing with the main Mumbai page |
| `/software-testing-course-in-chennai` | `/courses/software-testing-course` | No campus |
| `/software-testing-course-in-ahmedabad` | `/courses/software-testing-course` | No campus |

**Why 301 and not delete.** These pages hold ~11,000 impressions of history and some inbound links. A 301 passes that on, and anyone with an old link lands somewhere useful; a 404 throws both away. The cost is small and known: Pune's 602 impressions in the last three months produced **zero clicks** at position 64.

**Also:**
1. Remove all eight from `sitemap.xml` (Pune, Kolkata, Hyderabad and Chennai are in it today).
2. Remove any internal links that point at them — city lists, footers, "locations we serve".
3. Keep `/courses/ds-ml-courses` focused on **online**: its title is already "Data Science Courses Online with Placement Support" — keep it that way.

**Acceptance:** each From URL returns a single-hop 301 to its target, which returns 200. None of the eight remains in the sitemap or in any internal link.

> **Out of scope here, but next:** around 700 more noindexed city pages remain from the Aug 2026 tiering (commit `27786901`). The same evidence applies to them; decide them as a batch, not one by one.

---

## 9. How we will know it worked

Measured monthly with the GSC API (`node gsc.mjs`), against the **31 Aug – 28 Nov 2026** baseline:

| Page | Baseline | First signal to look for (6–8 weeks) |
|---|---|---|
| Mira Road | position 9.4 (16 mo); ranks for "near me" queries at 4–8 | Clicks on data-science terms, not data-analyst ones |
| Mumbai | 139 impr, 0 clicks, pos 46.6; 78.5 for the head term | Head term moves above the Masterclass page |
| Thane | noindexed; 45.1 for `data science course in thane` when it was indexed | Indexed, then the head term reaches page 2–3 |

No position is promised. The honest target is that the **right** page ranks for each term, and that course-intent clicks — **3 in the last quarter, site-wide** — start to rise.
