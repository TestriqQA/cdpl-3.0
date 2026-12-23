# 29. Category pages: developer handover (P0 fixes)

For the developer. Source: [28-category-pages-seo-audit.md](28-category-pages-seo-audit.md), sections 15 and 16.

## What this is

Text and data changes on the six course category pages. They remove facts that are not true and add the answers CDPL gave on 23 December 2026. There is no new design and no new section.

The same wrong text is live on www.cinutedigital.com today, so this should reach `main` soon.

## How to work

1. Branch off `develop`, for example `fix/category-pages-p0`.
2. All text lives in six files:
   - `src/data/hubs/software-testing.ts`
   - `src/data/hubs/ds-ml.ts`
   - `src/data/hubs/bi.ts`
   - `src/data/hubs/ai.ts`
   - `src/data/hubs/digital-marketing.ts`
   - `src/data/hubs/cyber-security.ts` (no change needed)
3. The schema change is in `src/data/hubs/hub-pages.ts`.
4. Line numbers are from `staging` commit `36e43c73` (21 Dec 2026). `develop` has the same files. If a line has moved, search for the text in the **Find** column.
5. **Find** shows the start of the text, enough to locate it. **Replace with** is the full new text. Keep the quote marks and commas of the code around it.
6. Keep `[[ ]]` where it appears in headings. It marks the coloured words.
7. Run the typecheck only, never `next build` (see `CLAUDE.md`): `NODE_OPTIONS=--max-old-space-size=8192 npx tsc --noEmit`
8. Check each page on staging with the list in section 9.

## 1. Changes on several pages

### 1a. Closing section list (`cta.highlights`)

Files: software-testing.ts (lines 561–568), ds-ml.ts (642–649), bi.ts (535–542), ai.ts (388–395), digital-marketing.ts (about 485–492).

Replace the whole `highlights` list on all five with this one:

```ts
highlights: [
  { icon: "award", title: "CDPL certificate you can verify online" },
  { icon: "users", title: "Batches of up to 25 students" },
  { icon: "headphones", title: "Doubt support from mentors during working hours" },
  { icon: "code", title: "Real-world projects" },
  { icon: "message", title: "Interview preparation" },
  { icon: "briefcase", title: "Placement support" },
],
```

The `users` icon already exists in `src/components/course-page/parts/icons.ts`.

Why: CDPL confirmed there is no 24/7 support and no lifetime access, and the batch limit is 25. Digital Marketing's list was six keyword lines.

### 1b. Reviews section intro (`reviews.intro`, or the text under "Real Results From…")

| File | Line | Find | Replace with |
|---|---|---|---|
| software-testing.ts | 392 | `Join thousands of QA engineers` | Google reviews from CDPL learners across our courses. |
| ds-ml.ts | 433 | `Join thousands of learners who advanced` | Google reviews from CDPL learners across our courses. |
| bi.ts | 439 | `Join successful graduates who transformed` | Google reviews from CDPL learners across our courses. |
| ai.ts | 237 | `Join AI practitioners who advanced` | Google reviews from CDPL learners across our courses. |
| digital-marketing.ts | 289 | `Join thousands of marketers who scaled` | Google reviews from CDPL learners across our courses. |

Why: "thousands" was not true (CDPL answer 4). The reviews also come from several courses.

### 1c. Salary note in the careers section

Add this sentence at the end of the careers intro on Testing (line 457), Data Science, BI (`RAW_CAREER.description`, line 106) and Digital Marketing:

> Salary ranges are averages in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer.

Why: CDPL answer 8. It makes clear that CDPL is not promising these figures.

### 1d. "Hiring:" company names

Delete every `hiringCompanies: [...]` entry:

- bi.ts: lines 133–137, 162–166 and 192–196
- digital-marketing.ts: lines 367, 384, 400 and 416

The field is already optional (`hiringCompanies?` in `src/types/category-hub.ts`). Check that the "Hiring:" line disappears when it is missing.

Why: CDPL answer 7, "remove from every page". A separate "Our students are placed in…" line can be added later, once the placement team gives the list of real placements (section 8).

## 2. Software Testing (`software-testing.ts`)

| Line | Find | Replace with | Why |
|---|---|---|---|
| 35, 51, 64, 77, 90 | `students: '1200+'`, `'950+'`, `'700+'`, `'500+'`, `'500+'` | `students: ''` | Not true (answer 4). An empty value already hides the count on other cards |
| 479 | `"JMeter", "LoadRunner",` | `"JMeter",` | LoadRunner is not in any CDPL course |
| 506 | `Which software testing course should I take for placement?` | Which software testing course should I choose? | Stuffed question that the answer did not answer |
| 508 | `CDPL offers a comprehensive software testing course` | New to testing: start with Manual Software Testing (50 hours). For automation, add Advanced Automation Testing (85 hours) with Java or Python. For everything in one course, take the Advanced Manual & Automation Testing Master Program (180 hours). Already working in QA: Advanced Software Testing (95 hours). | Gives a real answer, with the true hours |
| 523 | `The duration varies from 8 to 16 weeks` | It depends on the course. Courses run from 15 hours (API Testing) to 180 hours (the Master Program). Manual Software Testing is 50 hours and Advanced Automation Testing is 85 hours. Weekday and weekend batches are available; ask us for the current schedule. | The old answer contradicted itself and the course hours |
| 528 | `Yes, our course is fully aligned with the ISTQB` | Yes. The Manual Testing course follows the ISTQB Foundation Level syllabus, so it covers what the exam tests. You register for and take the exam yourself. | "First attempt" reads as a promise (answer 6) |
| 543 | `at one of our centers (or online)` | `at our Mira Road centre (or online)` | CDPL has one campus |

## 3. Data Science (`ds-ml.ts`)

| Line | Find | Replace with | Why |
|---|---|---|---|
| 336 | `Online Data Science Courses ([[Live]], Not Recorded)` | `Online Data Science Courses ([[Live]] Classes)` | Recordings are not to be mentioned (answer 2) |
| 338 | `Sessions are recorded for revision, and weekday` | `Weekday` | Same |
| 624 | `, and lifetime access to course materials` | delete (end the sentence after "working professionals") | Same |
| 629 | `Sessions are recorded for revision.` | delete | Same |

Optional, small: in lines 40, 53, 66, 79, 92 and 105, delete the closing sales line of each card description ("Enroll now & launch your tech career!", "Enroll now & lead the AI revolution!" and so on).

## 4. Business Intelligence (`bi.ts`)

| Line | Find | Replace with | Why |
|---|---|---|---|
| 168–197 | the whole `role: "Data Scientist (BI Focus)"` career path | delete | Data Scientist belongs on the Data Science page |
| 204 | `With average salaries of ₹6-15 LPA, BI professionals are among the most sought-after in today's job market.` | delete this sentence | Unsupported |
| 212 | `Our comprehensive BI program takes 16 weeks` | It depends on the course. The Excel, Python, Power BI and Tableau courses are 20 hours each. The Advanced Data Analytics Hero Program is 90 hours (about 4 months), and the BI and Big Data Engineering Master Program is 155 hours (about 5 months). | The old answer matched no course |
| 216 | `Upon completion, you'll receive an industry-recognized` | You receive a CDPL certificate when you complete the course. The syllabus also covers the skills tested in the Microsoft PL-300 (Power BI Data Analyst) and Tableau Desktop Specialist exams. You register for and take those exams yourself. | Answer 6: the syllabus prepares students; there is no separate exam training |
| 220 | `Our graduates report an average 40% salary increase` (to the end of the answer) | delete, and end the answer with: Salary ranges are averages in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer. | Answers 5 and 8 |
| 224 | `Our dedicated placement team works with you until you land your dream BI role.` | Our placement team helps you prepare and apply. Results depend on your projects and interviews. | Close to a job guarantee |
| 228 | `We maintain small batch sizes of maximum 15 students` | Batches have up to 25 students. All sessions are live and interactive, and mentors answer doubts during working hours. | Answers 1, 2 and 3. "10+ years" is also removed (not confirmed) |
| 232 | `You'll gain hands-on expertise in Power BI, Tableau, SQL (MySQL, PostgreSQL` | You use Excel with Power Query, MySQL, Power BI with DAX, Tableau, and Python with pandas, NumPy, Matplotlib and Seaborn. The Master Program adds Hadoop, Apache Spark and Databricks. | Azure Data Factory and other tools listed were not in the courses |

Link: add a `hero.note`, like the one on Testing (lines 203–206):

```ts
note: {
  text: "Looking for a classroom batch in Mumbai? View the",
  link: { label: "Business Intelligence Course in Mumbai", href: "/business-intelligence-course-in-mumbai" },
},
```

## 5. Artificial Intelligence (`ai.ts`)

This page has the most serious errors. Its only course is the 20-hour Prompt Engineering with Gen AI course, but the text describes a 16–20 week programme.

| Line | Find | Replace with | Why |
|---|---|---|---|
| 77–78, hero `subtitle` | `Industry-ready AI training with hands-on projects using Python, NumPy` | Learn to use generative AI tools well: how large language models work, prompting techniques such as few-shot and chain-of-thought, image, speech and video tools, and responsible AI. A 20-hour course with three hands-on projects. | The old text described courses that are not on this page |
| 37 | `Become an AI Expert in Mumbai.` | A 20-hour course on using generative AI tools: how large language models work, prompting techniques, image, speech and video tools, and responsible AI. | Overstated |
| 40 | `level: 'Master'` | `level: 'Beginner'` | The course has no prerequisites |
| 295–331 | the whole `career: { ... }` block | delete (the field is optional) | AI Engineer and Data Scientist roles at up to ₹35 LPA do not follow a 20-hour course |
| 341 | `As companies increasingly adopt automation and AI-driven solutions, the demand for AI engineers has grown by over 40% globally, making it one of the most future-proof careers.` | delete this sentence | No source |
| 346 | `You do not need advanced programming knowledge!` | No. The Prompt Engineering with Gen AI course has no prerequisites and does not need coding. If you later want to build AI models, our Deep Learning, NLP and Generative AI course expects Python and machine learning basics. | True prerequisites |
| 349 | `How long does it take to complete the Artificial Intelligence course?` | How long is the Prompt Engineering course? | Matches the real course |
| 351 | `Our comprehensive AI program takes 16–20 weeks` | It is 20 hours of guided learning, usually over about 3 to 4 weeks. It ends with a capstone project and a CDPL certificate. | The course page says 20 hours, 3–4 weeks |
| 356 | `You will receive an industry-recognized Artificial Intelligence Professional Certificate` | You receive a CDPL certificate when you complete the course. Each certificate has a QR code that employers can check on our certificate validation page. | TensorFlow Developer, AWS ML Specialty and AI-102 are not covered by any CDPL course |
| 359 | `What is the average salary for AI professionals in India?` | What can I do after this course? | The salary answer described other jobs |
| 361 | `Entry-level AI Engineers earn ₹8–14 LPA` | You can use AI tools better in your current or planned work, such as content, marketing, testing or development, and show three portfolio projects. Roles such as AI Engineer or Data Scientist need longer training, for example our 255-hour Comprehensive Data Science and AI Master Program. | Honest outcome |
| 366 | `We provide personalized career support including resume building, GitHub/portfolio creation` | We help with your resume, LinkedIn profile, portfolio and mock interviews. | "Strong placement record" was not supported |
| 371 | `We keep batch sizes small (maximum 15 learners)` | Batches have up to 25 students. Classes are live and mentor-led, and mentors answer doubts during working hours. | Answers 1, 2 and 3 |
| 374 | `What tools and technologies will I master in this AI course?` | What AI tools will I use? | Matches the real course |
| 376 | `You will gain practical experience with Python, NumPy, Pandas` | ChatGPT, Claude, Gemini, Midjourney, DALL·E and Stable Diffusion, with prompting techniques such as few-shot, chain-of-thought, ReAct and structured outputs. | Tools from the course syllabus |
| 383 | `Join students who have successfully launched their AI careers.` | Not sure this course is right for you? Talk to us before you enrol. | No claim |

Link: add a `hero.note`:

```ts
note: {
  text: "Want to build AI models instead? See the",
  link: { label: "Deep Learning, NLP and Generative AI course", href: "/courses/ds-ml-courses/generative-ai-course" },
},
```

Optional cleanup: `hero.badges` and `hero.highlights` (lines 70–91) are not shown on the page today. They include "90+ Real-World AI Projects" and "Industry Certifications (TensorFlow, AWS, GCP)". Delete them so they are never shown by mistake. The same lists exist in the other hub files.

## 6. Digital Marketing (`digital-marketing.ts`)

| Line | Find | Replace with | Why |
|---|---|---|---|
| 109 | `Hands-on live projects, real growth stacks` | Learn SEO, Google Ads, Meta Ads, GA4 analytics, email and WhatsApp automation, and AI tools for marketing, with live projects. Three courses from 30 to 80 hours, for beginners, career changers and business owners. | Says what is taught; removes "recruiter introductions" |
| 448 | `Our flagship program runs 12–16 weeks` | It depends on the course: Digital Marketing With AI Bootcamp is 30 hours, Digital Marketing and AI (For Business Owners) is 50 hours, and AI-Driven Digital Marketing & Analytics is 80 hours. Weekday and weekend batches are available. | "Self-paced options" are not offered |
| 453 | `You will receive an industry-recognized Digital Marketing Certificate` | You receive a CDPL certificate when you complete the course. The syllabus also covers the skills tested in the Google Ads, Google Analytics 4 and Meta Blueprint exams. You register for and take those exams yourself. | Answer 6; "exam simulators" removed |
| 458 | end of the answer | add: Salary ranges are averages in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer. | Answer 8 |
| 463 | `and ongoing mentorship until they land roles in performance marketing, agencies, or in-house growth teams.` | `and mentor guidance while you apply for roles in performance marketing, agencies or in-house teams.` | Close to a job guarantee |
| 468 | `We keep small cohort sizes (max 20)` | Batches have up to 25 students. Classes are live and interactive with industry practitioners, every student works on real campaign projects, and mentors answer doubts during working hours. | Answers 1, 2 and 3 |
| 473 | `Mailchimp/Klaviyo` | `Mailchimp` | Klaviyo is not in the courses |
| 480 | `Join students who launched careers in SEO, PPC, Social Media & Growth Marketing.` | Not sure which course suits you? Talk to us before you enrol. | No claim |

Link: add a `hero.note`:

```ts
note: {
  text: "Looking for a classroom batch? View the",
  link: { label: "Digital Marketing Course in Mumbai", href: "/digital-marketing-course-in-mumbai" },
},
```

## 7. Schema (`src/data/hubs/hub-pages.ts`)

**Problem.** Testing, BI, Digital Marketing and AI send Google a made-up "Full Course" or "Master Course" and hidden enrolment steps. The code calls these steps "Dummy Enrollment". Google's rules say structured data must match what the visitor sees. Data Science and Cyber Security are already correct.

**Fix.** For `software-testing`, `bi`, `digital-marketing` and `ai`, replace the `generate…CategoryPageSchema(...)` call with `generateCourseListHubSchema`, exactly as the `cyber-security` entry does (lines near the end of the file). Use each hub's own cards:

```ts
schemas: () =>
  generateCourseListHubSchema(
    {
      name: `${biHub.seo.title} | CDPL`,
      description: biHub.seo.description,
      url: "/courses/bi-courses",
      listName: "Business Intelligence Courses at CDPL",
      courses: biHub.courses.items.map((card) => ({
        name: card.title,
        description: card.description,
        url: card.link,
        level: card.level,
        hours: parseInt(card.duration, 10),
      })),
    },
    faqsOf(biHub),
    [/* keep the existing breadcrumbs */],
  ),
```

Use `softwareTestingHub`, `digitalMarketingHub` and `aiHub` in the same way. The comment at the top of `hub-pages.ts` already plans this change.

After the change, the old generators are no longer used by these pages. Delete them only if nothing else imports them.

AI has one course, so Google will not show a course rich result for it (it needs at least three). The data will still be correct.

## 8. Titles and descriptions

Set `seo.title` and `seo.description` in each hub file. The site adds " | CDPL" by itself, so **do not type it**.

| File | `seo.title` | `seo.description` |
|---|---|---|
| software-testing.ts (171) | Software Testing Courses: Manual & Automation | Compare 9 software testing courses, from 15 to 180 hours: manual testing, Selenium, API, ETL and SQL. Classroom at Mira Road, Mumbai or live online. |
| ds-ml.ts (143) | Data Science & Machine Learning Courses | Compare 7 live data science courses, 20 to 255 hours, online or at Mira Road, Mumbai. See the syllabus, tools, projects and certificate for each. |
| bi.ts (241) | Business Intelligence & Data Analytics Courses | Compare 6 business intelligence courses, 20 to 155 hours: Excel, SQL, Power BI, Tableau, Python and big data. Live online or at Mira Road, Mumbai. |
| ai.ts (57) | Prompt Engineering & Generative AI Course | Learn prompting, large language models and AI image, speech and video tools in a 20-hour course with three projects. No coding needed. |
| digital-marketing.ts (88) | Digital Marketing Courses: SEO, Ads, GA4 & AI | Compare 3 digital marketing courses, 30 to 80 hours: SEO, Google Ads, Meta Ads, GA4 and AI tools. For beginners, career changers and business owners. |
| cyber-security.ts | no change | no change |

AI: this title is for now, while the page has one course. When the two longer AI courses are added (section 10), change it to "Artificial Intelligence Courses: 20 to 255 Hours".

Also update the two old comments in `ai.ts` (lines 55–56) and `ds-ml.ts` (line 139), which quote the old titles.

## 9. Check after the change

On each of the six staging pages:

- [ ] The page loads with no errors on desktop and mobile.
- [ ] Search the page for these words. None should appear: `24/7`, `lifetime`, `Lifetime`, `maximum 15`, `max 20`, `1200+`, `thousands`, `40%`, `Hiring:`, `LoadRunner`, `Klaviyo`, `TensorFlow Developer`, `AI-102`, `16–20 weeks`, `exam simulators`, `self-paced`.
- [ ] "Batches of up to 25 students" appears in the closing section.
- [ ] The browser tab shows the new title, ending in " | CDPL" once (not twice).
- [ ] View the page source and search for `"HowTo"` and `"Master Course"`. Neither should appear.
- [ ] Paste the URL into Google's [Rich Results Test](https://search.google.com/test/rich-results) and confirm that it reports no errors.
- [ ] The new hero links on BI, AI and Digital Marketing open the right pages.

## 10. Not in this handover (waiting on others)

| Item | Waiting for | Then |
|---|---|---|
| Fee line: "Monthly EMI from ₹…" on each page | Exact starting EMI per course or category, from management | Short follow-up task |
| "Our students are placed in companies such as …" | List of real placements, from the placement team | Short follow-up task |
| Adding the 55-hour and 255-hour courses to the AI page | Management approval | Add two cards linking to their existing pages, then change the AI title |
| New H1s, section headings and rewritten FAQs (audit section 8, parts E and F) | Content writer | A second handover with the final text |
| Salary ranges that match between FAQ and career cards | Content team, from one hiring platform | Same second handover |
