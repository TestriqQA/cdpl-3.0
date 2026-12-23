# 28. SEO audit of the six course category pages

Audit date: 21 December 2026. Pages checked on staging (`staging` branch, commit `36e43c73`). No code or page text was changed.

## 1. Summary

**Fix the AI page first.** It describes a 16–20 week programme with 8+ projects and three outside certifications. The only course on the page is a 20-hour prompt engineering course. The same text is on the live website today.

| # | Main finding | Pages |
|---|---|---|
| 1 | FAQs state durations, tools, certificates or results that do not match the courses listed. This is on the live site too. | AI, BI, Digital Marketing; smaller errors on Testing |
| 2 | Hidden page data (schema) describes courses and enrolment steps that a visitor cannot see or that do not exist. This breaks Google's structured data rules. | Testing, BI, AI, Digital Marketing |
| 3 | The best ranking chances are smaller, local searches, not the biggest ones. Example: "data analyst course in mumbai" has 1,900 searches a month and difficulty 13. | BI first, then Testing |
| 4 | Several CDPL pages appear for the same search. Google is splitting its attention between them. | Testing, Data Science, BI |
| 5 | Copying between the six pages is low (2% to 10%). What repeats is a set of generic headings, one intro sentence and one closing block. | All except Cyber Security |
| 6 | Data Science and Cyber Security already answer students honestly. Use them as the model for the other four. | – |

### Priority matrix

| Page | SEO score /100 | Content quality /10 | Keyword gap | Duplication risk | Thin content risk | SXO score /9 | Priority |
|---|---|---|---|---|---|---|---|
| Software Testing | 53 | 6.2 | Medium | Medium (city page overlap) | Low | 8.0 | 3rd |
| Data Science & ML | 60 | 7.3 | High (very hard searches) | Medium (3 pages overlap) | Low | 9.0 | 5th |
| Business Intelligence | 34 | 3.5 | High, and winnable | Medium | Medium | 7.0 | 2nd |
| Artificial Intelligence | 16 | 2.3 | High | Medium | **High** | 4.5 | **1st** |
| Digital Marketing | 32 | 4.2 | High | Low | Medium | 7.0 | 4th |
| Cyber Security | 69 | 9.0 | High (new page) | Low | Low | 8.0 | 6th |

These scores are mine, from the checklist in section 14. They are not Google or Semrush scores.

### How to read this report

- **Observed** means I saw it on the page, in the code, in Search Console or in Semrush.
- **Recommendation** means my advice.
- **To confirm** means CDPL had to check it. Section 16 now has the answers.
- Nothing here guarantees a first-page position.

## 2. What was checked, and limits

| Source | What was used |
|---|---|
| Six staging pages | Full text, headings, links, images, schema, and mobile view of three pages (AI, Testing, Cyber Security) |
| Live versions | Compared with staging. The H1s are the same, so live search data applies to these pages |
| Google Search Console | 19 September to 18 December 2026 |
| Semrush | India database, 21 December 2026 |
| Competitors | Their matching course pages, listed in section 3 |
| Google documentation | Spam policies, helpful content, structured data, Course list, title links, SEO starter guide, AI features |

Limits:

- Semrush positions come from the rows I pulled. In the tables, **–** means "no ranking seen", not "proved to have none".
- "Unavailable" means Semrush returned no figure.
- QSpiders loads its courses by script. I read them in a browser. I found no digital marketing or cyber security course page there.
- Naresh IT's old digital marketing page now returns a 404 error, and I found no replacement.
- Search Console hides rare searches, so its query lists are incomplete.
- Page speed was not measured.

## 3. Three-competitor comparison

### Search visibility in India (Semrush)

| Site | Ranking keywords | Estimated monthly visits | Top 3 | Positions 4–10 | Where it comes from |
|---|---|---|---|---|---|
| Cinute Digital | 114 | 157 | 2 | 6 | Mostly course and city pages |
| TryCatch | 247 | 2,176 | 7 | 19 | Mostly its own brand name |
| Naresh IT | 5,184 | 52,999 | 292 | 925 | Course pages and a large blog |
| QSpiders | 2,451 | 244,794 | 225 | 263 | Mostly brand and branch searches |

**Naresh IT is the real content competitor.** TryCatch is the local one. QSpiders wins on its name, not on its course pages.

### Page by page

| Category | TryCatch | Naresh IT | QSpiders |
|---|---|---|---|
| Testing | [Testing with AI](https://www.trycatchclasses.com/software-testing-training-course/), 210 hours, Mumbai in title | [Full Stack Software Testing](https://nareshit.com/courses/full-stack-software-testing-online-training), 7 modules, 329 topics | [Testing course](https://qspiders.com/course/7?mode=online), long numbered syllabus |
| Data Science | [Data Science](https://www.trycatchclasses.com/data-science-training-course/), 245 hours | [Full Stack Data Science](https://nareshit.com/courses/full-stack-data-science-ai-online-training), fee and batch shown | [Data Science Master](https://qspiders.com/course/48?mode=online), short outline |
| BI / Data Analytics | [Data Analytics](https://www.trycatchclasses.com/data-analytics-training/), 175 hours | [Data Analytics with AI](https://nareshit.com/courses/data-analytics-with-ai-course), 10 modules, ₹20,000 | [Data Analyst Master](https://qspiders.com/course/46?mode=online), short outline |
| AI | [AI Automation](https://www.trycatchclasses.com/ai-automation-training/), 58 hours, plus separate AI pages | [Gen AI and Agentic AI](https://nareshit.com/courses/generative-ai-online-training), 17 modules, ₹27,000 | AI/ML category listed; no page read |
| Digital Marketing | [Digital Marketing with AI](https://www.trycatchclasses.com/digital-marketing-training-course/), 105 hours | None found (old page is 404) | None found |
| Cyber Security | [Cyber Security](https://www.trycatchclasses.com/cyber-security-training/), 100 hours, hacking focus | [Cyber Security & Ethical Hacking](https://nareshit.com/courses/cyber-security-and-ethical-hacking), 11 modules | None found |

### What they do better, and where they are weak

| Competitor | Better than CDPL | Weaker than CDPL | What to learn |
|---|---|---|---|
| TryCatch | Full syllabus on the page. Many support pages (Playwright, Power BI, Excel) and career guides. | "100% Guaranteed Placements", celebrity section, same template on every page. | Link support pages and guides to the main course page. Do not copy the guarantees. |
| Naresh IT | "Is it for you", "What you need first", modules, next batch, teacher and often the fee, in one clear order. | Fee is "Shared on call" on some pages. Based in Hyderabad, so weak on Mumbai searches. | This is the best page order to follow. |
| QSpiders | Batch finder and detailed testing syllabus. | All pages share the homepage title, description and canonical. General FAQs that do not answer about the course. | CDPL's page setup is already stronger. |

CDPL's own strengths: a comparison of several courses on one page, sample projects with "What you keep for your portfolio", certificates that can be checked online, and honest "no job guarantee" answers.

## 4. Keyword gap analysis

Intent: **I** = wants information, **C** = comparing courses, **T** = ready to act. KD = Semrush difficulty out of 100. Volume = monthly searches in India. A dash under Intent means I did not record one. Under a website it means no ranking was seen.

### Software Testing

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| software testing course | I | 3,600 | 63 | – | – | – | 49 | Long-term main topic of this page |
| online software testing course | I | 720 | 49 | – | 1 | – | – | Support: say clearly that classes run online |
| software testing course in mumbai | C | 170 | 16 | 20 | – | – | 12 (city page) | Leave to the Mumbai page |
| software testing course in thane | C | 320 | 18 | – | – | – | 13 | Real chance. Send to the Thane page over time |
| software testing course fees | C | 390 | 18 | – | – | – | 46 | Add a fees answer |
| software testing syllabus | I | 390 | 22 | – | – | – | – | Rename the syllabus section |
| manual testing course | C | 720 | 37 | – | 2 | – | – | Manual Testing course page |
| automation testing course | C | 1,600 | 54 | – | – | – | – | Automation course page |
| sdet course | I | 260 | 18 | – | – | – | 32 | Advanced Software Testing page |
| etl testing course | I | 260 | 23 | – | – | – | – | ETL course page |

### Data Science & ML

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| data science course | C | 40,500 | 76 | – | – | – | – | Too hard now. Topic only |
| data science and machine learning course | – | 590 | 68 | – | – | – | – | Best fit for this page |
| data science course in mumbai | C | 1,600 | 56 | – | – | – | – | Mumbai page |
| data scientist course in mumbai | – | 210 | 47 | – | – | – | 21 | Mumbai page |
| data science course in thane | C | 390 | 6 | – | – | – | – | Thane page. Very low difficulty |
| data science classes in mumbai | C | 210 | 48 | 11 | – | – | – | Mumbai page |
| data science course syllabus | I | 2,400 | 43 | – | 5 (blog) | – | – | Support: syllabus section |
| data science course eligibility | I | 1,000 | 28 | – | 6 | – | – | Realistic. Already answered; make it a clear heading |
| data science course after 12th | – | 880 | 12 | – | 4 | – | – | Realistic. Expand the existing FAQ |
| data science course with placement | C | 880 | 45 | – | – | – | – | Do not lead with it |

### Business Intelligence & Data Analytics

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| business intelligence course | I | 880 | 14 | – | – | – | 30 | **Main keyword of this page** |
| bi course | I | 880 | 57 | – | 4 | – | – | Support |
| data analyst course in mumbai | C | 1,900 | 13 | 28 | – | – | – | **Best opportunity.** Data Analytics Hero page |
| data analytics course in mumbai | C | 480 | 9 | – | – | – | – | Same page as above |
| data analyst course in thane | C | 390 | 11 | – | – | 38 | – | Later, only if a useful Thane page can be written |
| data analytics course | C | 6,600 | 63 | – | – | – | – | Second topic of this page |
| data analyst course | C | 74,000 | 44 | – | – | – | – | Do not chase yet |
| data analyst course syllabus | I | 2,900 | 18 | – | – | – | – | Realistic. Hero page or a guide |
| data analytics course fees | I | 9,900 | 24 | – | – | – | – | Only if fees can be explained |
| power bi course in mumbai | C | 210 | 11 | 26 | – | – | 33 | Power BI page |
| power bi course in thane | C | 110 | 8 | – | – | – | 19 | Power BI page |
| power bi course fees | I/C | 1,600 | 11 | – | – | – | – | Power BI page, if fees can be explained |
| advanced excel course | C | 5,400 | 18 | – | – | – | – | Excel course page |

### Artificial Intelligence

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| artificial intelligence course | – | 9,900 | 77 | – | – | – | – | Topic only |
| artificial intelligence course in mumbai | C | 2,900 | 46 | – | – | – | – | Mumbai AI page |
| ai courses in mumbai | C | 2,400 | 44 | 34 | – | – | – | Mumbai AI page |
| prompt engineering course | I | 12,100 | 45 | – | – | – | – | Careful: page one is mostly free or online courses (Google, Udemy, Coursera, IBM) |
| generative ai course | – | 9,900 | 61 | – | 18 | – | – | 55-hour course page |
| ai course after 12th | – | 3,600 | 36 | – | – | – | – | FAQ on this page |
| ai course fees | I | 4,400 | 41 | – | – | – | – | Add a fees answer |
| ai automation course | – | 2,900 | 28 | 21 | – | – | – | **Do not target**: CDPL has no such course |

### Digital Marketing

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| digital marketing course | C | 74,000 | 65 | – | – | – | – | Too hard now. Topic only |
| digital marketing courses in mumbai | C | 3,600 | 60 | – | – | – | 57 (city page) | Mumbai page |
| digital marketing course in thane | C | 1,000 | 23 | – | – | – | – | **Best opportunity.** Thane page |
| digital marketing course in mira road | – | 90 | unavailable | – | – | – | – | Small, but closest to the campus |
| digital marketing course syllabus | I | 720 | 14 | – | – | – | – | **Realistic for this page** |
| digital marketing course eligibility | – | 260 | 13 | – | 4 | – | – | Realistic. Add as an FAQ |
| digital marketing course duration | – | 1,900 | 29 | – | – | – | – | Realistic. Correct the FAQ |
| ai digital marketing course | – | 1,300 | 49 | – | – | – | – | Good fit: all three courses teach AI tools |
| seo course in mumbai | C | 320 | 9 | – | – | – | – | **Do not target**: CDPL has no separate SEO course |

### Cyber Security

| Keyword | Intent | Volume | KD | TryCatch | Naresh IT | QSpiders | Cinute Digital | Recommendation |
|---|---|---|---|---|---|---|---|---|
| cyber security course in mumbai | C | 1,300 | 39 | – | – | – | – | **Main keyword of this page** |
| cyber security course | – | 40,500 | 70 | – | – | – | – | Topic only |
| soc analyst course | I | 720 | 15 | – | – | – | – | **Best opportunity.** Professional course page |
| cyber security course with placement | C | 720 | 18 | – | – | – | – | Answer honestly in the FAQ. Do not put in the title |
| cyber security course syllabus | I | 1,000 | 15 | – | – | – | – | Realistic for this page |
| cyber security course for beginners | – | 320 | 9 | – | – | – | – | Foundation course page |
| cyber security course eligibility | I | 390 | 16 | – | – | – | – | Add as an FAQ |
| cyber security course fees | I | 4,400 | 27 | – | – | – | – | Add a fees answer |
| cyber security course in thane | C | 320 | 13 | – | – | 55 | – | Later. No Thane page exists |
| ethical hacking course | – | 8,100 | 44 | – | – | – | – | **Do not target**: the page says it is not a hacking course |

### The five lists requested

1. **Competitors rank, CDPL does not:** online software testing course, manual testing course, bi course, data science course eligibility, data science course after 12th, digital marketing course eligibility, generative ai course, ai courses in mumbai.
2. **CDPL ranks weakly:** business intelligence course (30), software testing course (49), sdet course (32), power bi course in mumbai (33), digital marketing courses in mumbai (57).
3. **Realistic opportunities:** data analyst course in mumbai, data analytics course in mumbai, business intelligence course, software testing course in thane, digital marketing course in thane, data science course in thane, soc analyst course, digital marketing course syllabus.
4. **Students close to enquiring:** all "in Mumbai" and "in Thane" searches, fees searches, and "near me" searches (software testing course near me: 390, KD 29).
5. **Do not target:** ethical hacking course, seo course in mumbai, ai automation course, free course searches, "job guarantee" searches, and other cities. Istqb certification (8,100, KD 57) is people looking for ISTQB itself.

### Related terms to use naturally, once, where they are true

| Page | Terms |
|---|---|
| Testing | test cases, defect report, Selenium WebDriver, Postman, regression testing, Agile, ISTQB Foundation |
| Data Science | pandas, statistics, feature engineering, model deployment, capstone |
| BI | dashboard, DAX, data model, PivotTable, SQL joins, KPI |
| AI | large language models, transformers, embeddings, neural networks |
| Digital Marketing | keyword research, conversion tracking, remarketing, landing page, GA4 |
| Cyber | SIEM, alert triage, incident response, SOC levels, vulnerability scan |

### Question keywords worth answering

| Question | Volume | KD | Page |
|---|---|---|---|
| what is software testing | 3,600 | unavailable | Blog guide, linked from Testing |
| what is data analyst course | 480 | unavailable | BI |
| which ai course is best | 390 | 52 | AI |
| can i do digital marketing course after 12th | 110 | 9 | Digital Marketing |
| is digital marketing course worth it | 110 | 17 | Digital Marketing |
| which course is best for cyber security | 110 | 42 | Cyber Security |

### Who is on Google's first page for the local searches

- **software testing course in mumbai:** ExcelR, NetTech, QuickXpert, Stad Solution and others. Mostly one dedicated Mumbai testing page each.
- **data analyst course in mumbai:** ExcelR, Techminds, Awdiz, QuickXpert, Raj Computers and others.
- **cyber security course in mumbai:** SevenMentor, Boston Institute, NetTech, D Y Patil and others.

So local searches are mostly won by local institutes with one clear page. The three competitors in this brief are not the only rivals.

## 5. Which page should own which search

Search Console shows several CDPL pages for one search (impressions @ average position):

| Search | Pages shown | Owner |
|---|---|---|
| software testing course in mumbai | City page 59 @ 22; homepage 23 @ 14; this hub 23 @ 44; Advanced Software Testing 17 @ 59 | `/software-testing-course-in-mumbai` |
| software testing course in thane | This hub 43 @ 21; Thane page 4 @ 38 | `/software-testing-course-in-thane` |
| data science course in mumbai | Course page 49 @ 31; city page 44 @ 40; Mumbai Central page 5 @ 66 | `/data-science-course-in-mumbai` |
| data science and machine learning course in india | This hub 56 @ 70; course page 25 @ 50 | This hub |
| data analyst course in mumbai | Python course 48 @ 49; Hero course 23 @ 47 | `/courses/bi-courses/data-analytics` |
| power bi course in mumbai | Power BI page 83 @ 33; BI city page 7 @ 75 | Power BI page |
| business intelligence training in india | BI hub 110 @ 47; Mumbai, Chennai and Bengaluru pages | BI hub |

**Simple rule:** a category page answers "Which course should I choose?". A city page answers "Can I study this near me?". A course page answers "What exactly is in this course?".

The hub should link to the owner page with clear words. Do not add noindex or redirects now.

The AI hub breaks this rule: its title says "in Mumbai", the same as `/artificial-intelligence-course-in-mumbai`. The Cyber Security hub can keep "in Mumbai", because no Mumbai cyber page exists.

## 6. Keyword stuffing report

No page has hidden text or city lists. Most of the problem is stuffed headings and card labels.

| Page | Section | Exact text | Problem | Fix |
|---|---|---|---|---|
| BI | Course card, Hero | "Advanced Analytics Hero / Data Analytics Mastery / Predictive Analytics Pro" | Keyword labels, not course facts | Real topics: MySQL, Advanced Excel, Power BI, Tableau, Python |
| BI | Course card, Python | "Python Data Analytics / Advanced Analytics Libraries / Pandas NumPy Mastery" | Same | pandas cleaning, Matplotlib charts, first ML model |
| BI | Course card, Excel | "Excel Data Analytics / Data Visualization Excel / Excel Analytics Mastery" | Same | XLOOKUP, PivotTables, Power Query |
| BI | Course card, Tableau | "Tableau Data Analytics / Visualization Mastery Tableau / Interactive Dashboards Tableau" | Same | Charts and maps, LOD expressions, dashboards |
| BI | Course card, Power BI | "Power BI Analytics / Data Visualization Power BI / Power BI Mastery" | Same | Data modelling, DAX, publishing reports |
| Digital Marketing | Reviews intro | "advanced Digital Marketing training — SEO, Google Ads (PPC), Facebook & Instagram Ads, content marketing, email automation and analytics (GA4)" | Keyword list above reviews | "Google reviews from CDPL learners." |
| Digital Marketing | Closing block | "Comprehensive SEO & Technical SEO training", "Google Ads (PPC) & Meta Ads mastery" and four more | Six keyword lines | Remove the list |
| Testing | H2s | "Best Software Testing Courses", "Expert Software Testing Training", "Latest Software Testing Course Syllabus 2026-27", "Industry-Level Software Testing Projects for Portfolio", "Software Testing Jobs & Career Roles", "Software Testing Course FAQ" | Main keyword in six headings, some with "best" or "expert" | See the outline in section 8.1 |
| Testing | FAQ 1 | "Which software testing course should I take for placement?" answered with "comprehensive software testing course with placement assistance" | Does not answer "which" | Name the course for each type of student |
| Testing | Python card | "Python Basics Guide / Advanced Python Coding / Learn Python Fast" | Search phrases as features | Data types, functions, files, PyTest |
| AI | Reviews H2 | "Real Results From Real Artificial Intelligence Professionals" | Forced keyword | "What learners say about CDPL" |
| Data Science | H1 | "Data Science Courses with Placement Support and Certification, Online and in Mumbai" | Four searches in one heading | Shorter H1 in section 8.2 |
| Data Science | Card text | "Enroll now & lead the AI revolution!", "Enroll now & shape the future!" | Sales lines, repeated | One plain sentence per course |

Pages with no stuffing found: Cyber Security.

Phrase counts, for information only: "software testing" appears 31 times in about 2,000 words on Testing, and "digital marketing" 42 times in about 1,970 words. There is no target number. The fix is better headings, not a lower count.

## 7. Duplicate and repeated content report

I compared every group of five words across the six pages, without menus, footer and reviews. The highest overlap is **BI and AI at 9.8%**. Most pairs are 2% to 7%.

| Page 1 | Page 2 | Repeated section | Similarity / issue | SEO impact | Action |
|---|---|---|---|---|---|
| Testing | DS, BI, AI, DM | "Choose from our comprehensive range of courses designed to make you job-ready with hands-on projects and expert mentorship." | Identical | Low; wastes the first line under each heading | Write one course-specific sentence per page |
| DS | BI, AI, DM | H2 "Explore Our Industry-Ready Courses" | Identical | Medium; the heading says nothing about the subject | Use "Compare our BI courses" and so on |
| DS | BI | H2 "Ready to Start Your Data Revolution Career?" | Identical | Low | Unique line on each page |
| BI | AI | FAQ pattern: what is it, coding, duration, certificates, salary, job support, batch size, tools | Same order and similar words | Medium; answers are generic and often wrong | Rewrite from real student questions |
| BI | DM | FAQ "What is the batch size and learning format?" | Same question, different numbers (15 and 20) | Trust problem | Use 25 on every page (answer 1, section 16) |
| Testing | DS, BI, AI | Closing list: certificate, lifetime access, 24/7 mentor support, job placement assistance | Identical | Low; "lifetime access" and "24/7" are not true (answers 2 and 3) | Replace with the next step |
| Testing | DS, BI, AI, DM | "Real Results From…" with unsupported success lines | Similar | Trust problem | Use the honest wording from the Cyber page |
| All six | – | Same Google review carousel | Identical | Low | Keep, but choose reviews that match the course; remove one empty review |
| All six | – | Menu, footer, contact, "What you keep for your portfolio" | Shared design | None | **Normal. Keep** |
| Testing | DS | Python Programming card (30 hours) | Same course on two pages | None; both link to one URL | Keep, with a line suited to each reader |

Google says ordinary duplicate content is not a spam violation. This is a quality problem, not a penalty risk.

## 8. Page-by-page audit

### 8.1 Software Testing

`/courses/software-testing-course`

**A. Assessment.** Good base. Nine courses with hours, "Taught in…" under each skill, a clear path and useful projects. Search Console: 549 impressions, 0 clicks, average position 45.

**B. Issues**

| Section | Observed | Why it matters |
|---|---|---|
| FAQ: duration | "8 to 16 weeks", then "3-4 months". Courses run from 15 to 180 hours. | A 15-hour API course does not take 8 weeks |
| Course cards | "1200+ learners", "950+", "700+", "500+", "500+" | Not true. **Remove** (answer 4) |
| Course card | Advanced Software Testing is marked "Beginner", but its text says "for senior roles" | Confuses beginners |
| FAQ: ISTQB | "help you clear the ISTQB certification on your first attempt" | Reads as a promise |
| Careers | FAQ says freshers earn ₹3.5–6 LPA; the QA Engineer card says ₹4–8 LPA | Two answers, no source |
| Careers | LoadRunner listed for Performance Test Engineer | Not found in any CDPL course file |
| Reviews intro | "Join thousands of QA engineers and testers" | No proof on the page |
| FAQ: demo | "at one of our centers" | CDPL shows one campus. To confirm |

**C. Competitors.** Naresh IT is better on "Is it for you" and prerequisites. TryCatch shows its whole 8-part syllabus, including Playwright and mobile testing. QSpiders has the deepest numbered syllabus. CDPL is better at helping students choose between courses.

**D. Keywords.** Primary: software testing courses. Secondary: online software testing course, software testing syllabus, software testing course fees. Supporting: manual testing course, automation testing course, API testing, ETL testing.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Skills, learning path, projects | H2s, FAQ 1, duration, ISTQB answer, Python card | Who each course suits | Learner counts without proof, "thousands", LoadRunner | "Which course should I choose?" table, prerequisites, online/classroom, fees answer |

**F. Structure**

- H1: Software Testing Courses: Manual, Automation and API Testing
- H2: Which testing course should you choose?
  - H3: New to testing · Already a tester · Want automation · Want the full path
- H2: Compare all nine courses
- H2: What you will learn (H3: the six skills)
- H2: Software testing syllabus, step by step (H3: the five stages)
- H2: Projects you will test
- H2: Who can join and what you need first
- H2: Jobs this training prepares you for
- H2: What learners say about CDPL
- H2: Questions students ask
- H2: Talk to us about the right course

**G. Metadata**

- Title: `Software Testing Courses: Manual & Automation | CDPL`
- Description: `Compare 9 software testing courses, from 15 to 180 hours: manual testing, Selenium, API, ETL and SQL. Classroom at Mira Road, Mumbai or live online.`

**H. Internal links.** Keep the Mumbai link. Add "Software testing course in Thane", "What an SDET does" to `/courses/software-testing-course/sdet-course`, and "ISTQB registration" to `/istqb-registration`.

**I. Student experience.** On a phone the page is about 20 screens long, and the course list takes nearly five. Put the choosing table before the cards.

### 8.2 Data Science & Machine Learning

`/courses/ds-ml-courses`

**A. Assessment.** The most complete page. It has a course guide, key facts, a certificate explanation, address, 14 FAQs and "No job guarantee". Search Console: 171 impressions, 0 clicks, position 54. The page is good; the searches are very hard.

**B. Issues**

| Section | Observed | Why it matters |
|---|---|---|
| H1 and title | Lead with "Placement Support" | The brief asks for learning first |
| Course cards | Six of seven cards end with "Enroll now" or "Enroll today" lines | Sales talk where students need facts |
| FAQs | Three pairs overlap: where to start / best for beginners; placement support / job guarantee; online or classroom / is online the same | Longer page, no new answer |
| Reviews intro | "Join thousands of learners", "boosted their earnings" | No proof shown |
| Heading | "Live, Not Recorded", while the text says sessions are recorded for revision | Can confuse. Say "Live classes, with recordings for revision" |
| Closing | "Ready to Start Your Data Revolution Career?" | Same as BI |
| Careers | Salary ranges without a source | Add the hiring-platform note (answer 8) |

**C. Competitors.** Naresh IT shows fee, batch date and teacher. TryCatch has more support pages. CDPL's course guide and honest FAQs are better than all three.

**D. Keywords.** Primary: data science and machine learning courses. Secondary: data science course syllabus, eligibility, after 12th. Supporting: Python, deep learning, generative AI. Mumbai searches belong to the city page.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Course guide, key facts, certificate, address, honest answers | H1, card text, reviews intro, closing | "After 12th" answer | Three overlapping FAQs, "thousands" | Links to BI and AI, mentor details |

**F. Structure**

- H1: Data Science and Machine Learning Courses, Online and in Mumbai
- H2: Which data science course should you choose?
- H2: Compare all seven courses
- H2: Key facts (H3: duration, mode, eligibility, projects, certificate, support)
- H2: What you will learn (H3: the six skills)
- H2: Data science course syllabus (H3: the four stages)
- H2: Projects you will build
- H2: Live classes, with recordings for revision
- H2: Your certificate and how employers check it
- H2: Jobs this training prepares you for
- H2: Where we teach
- H2: Questions students ask

**G. Metadata**

- Title: `Data Science & Machine Learning Courses | CDPL`
- Description: `Compare 7 live data science courses, 20 to 255 hours, online or at Mira Road, Mumbai. See the syllabus, tools, projects and certificate for each.`

**H. Internal links.** Keep the Mumbai and certificate links. Add "Prefer dashboards to coding? See data analytics courses" to BI, and "New to AI? Start with prompt engineering" to that course page.

**I. Student experience.** Already strong. Move the course guide above the seven cards.

### 8.3 Business Intelligence

`/courses/bi-courses`

**A. Assessment.** The best growth chance. Search Console: **1,213 impressions**, the most of the six pages, but 0 clicks at position 47. The skills, path and projects are good. The cards and FAQs are the weak parts.

**B. Issues**

| Section | Observed | Why it matters |
|---|---|---|
| FAQ: salary | "Our graduates report an average 40% salary increase" | Unsupported result claim |
| FAQ: duration | "16 weeks… Fast-track… 10 weeks… 6+ industry projects" | Matches no single course listed. Courses run 20, 90 and 155 hours |
| FAQ: tools | Azure Data Factory | Not found in any CDPL course file. SSIS appears only in the ETL Testing course |
| FAQ: certificates | Preparation for PL-300 and Tableau Desktop Specialist, with "exam prep materials, practice tests" | The syllabus covers these exams, but there is no separate exam training. Use the wording in answer 6 |
| FAQ: support | "works with you until you land your dream BI role" | Close to a guarantee |
| Careers | "Hiring: Google · Facebook · IBM", "Microsoft · Amazon · Infosys" | Remove (answer 7) |
| Careers | Data Scientist, ₹12–30 LPA | Belongs on the Data Science page |
| Course cards | All six marked "Beginner", including the 155-hour big data course | Does not help a student choose |
| H1 | "Master Business Intelligence & Data Analytics - Turn data into actionable insights" | A slogan, not a clear course name |
| Words | "Data analyst course" is not used, though students search it far more than "BI" | Missed match with student language |

**C. Competitors.** Naresh IT puts Excel, SQL, Python, Power BI and Tableau in one clear course, with a fee and next batch. TryCatch uses "Data Analytics Course in Mumbai" in its title but promises 100% placement. QSpiders has only a short outline. CDPL offers separate 20-hour courses, which suit students who need one tool.

**D. Keywords.** Primary: business intelligence course. Secondary: data analytics courses, bi course. Supporting: Power BI, Tableau, Excel, SQL. Send "data analyst course in mumbai" to the Hero course page.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Six skills, learning path, three projects | H1, all card labels, all 8 FAQs, reviews intro | Difference between BI and data analyst work | 40% claim, company names, Data Scientist role, Azure Data Factory | Course choice table, prerequisites, mode, related courses |

**F. Structure**

- H1: Business Intelligence and Data Analytics Courses
- H2: Which course should you choose?
  - H3: Learn one tool · Become a data analyst · Move into data engineering
- H2: Compare all six courses
- H2: What you will learn (H3: the six skills)
- H2: BI course syllabus, step by step (H3: the five stages)
- H2: Dashboards and projects you will build
- H2: BI analyst or data analyst: what is the difference?
- H2: Who can join and what you need first
- H2: Jobs this training prepares you for
- H2: Questions students ask

**G. Metadata**

- Title: `Business Intelligence & Data Analytics Courses | CDPL`
- Description: `Compare 6 business intelligence courses, 20 to 155 hours: Excel, SQL, Power BI, Tableau, Python and big data. Live online or at Mira Road, Mumbai.`

**H. Internal links.** The page has no link to any other category or city page. Add "Data analyst course in Mumbai" to the Hero course, "Business intelligence course in Mumbai" to the city page, and "Move on to data science" to Data Science.

**I. Student experience.** Say plainly: "Need one tool? Choose a 20-hour course. Want an analyst job? Choose the 90-hour Hero Program."

### 8.4 Artificial Intelligence

`/courses/artificial-intelligence-courses`

**A. Assessment.** The weakest page and the most urgent. The Prompt Engineering syllabus, skills and three projects are good. The text around them describes a different, much larger course. Search Console: 58 impressions, 0 clicks.

**B. Issues**

| Section | The page says | What is true |
|---|---|---|
| FAQ: duration | "16–20 weeks… Fast-track options (10–12 weeks)… 8+ industry projects" | One course: 20 hours. Its own page says 3–4 weeks |
| Hero | Python, scikit-learn, TensorFlow, PyTorch, computer vision, MLOps | Mostly taught in the Data Science courses, not in this 20-hour course |
| FAQ: tools | LangChain, OpenCV, AWS / Azure / GCP and more | LangChain is in no CDPL course file. OpenCV is only in the Data Science courses |
| FAQ: certificates | TensorFlow Developer, AWS ML Specialty, AI-102 | Not found in any CDPL course file |
| Course card | "Become an AI Expert in Mumbai" for a 20-hour course marked "Master" | Overstated |
| Careers | Data Scientist, AI Engineer, Machine Learning Scientist, up to "₹35L+" | Not realistic after 20 hours |
| FAQ: support | "Our AI program has a strong placement record" | No proof shown |
| FAQ: what is AI | "demand for AI engineers has grown by over 40% globally" | No source |
| Reviews intro | "designed to get you hired at top AI teams" | Unsupported |
| Hidden schema | "Artificial Intelligence Master Course", 4 months | No such course is listed on the page |
| Metadata | Description ends mid-word: "placement a..." | Cut off by the 160-character limit |

**C. Competitors.** Naresh IT teaches Python, RAG, LangChain and agents in 17 modules, with a fee and batch. TryCatch has separate AI automation, generative AI and prompt engineering pages. CDPL has real AI courses too, but they sit on the Data Science page with no link from here.

**D. Keywords.** Primary: artificial intelligence courses. Secondary: generative ai course, prompt engineering course, ai course for beginners. Supporting: after 12th, fees, syllabus. Leave "in Mumbai" to the city page.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Six skills, four-part syllabus, three projects | Hero, H1, card text, all 8 FAQs | What a 20-hour course can and cannot do | Three career cards, outside certificates, "strong placement record", "40% globally" | The two real AI courses below |

**Recommended fix:** show three courses, with each link going to its existing page:

| Course | Hours | Suits |
|---|---|---|
| Prompt Engineering with Gen AI | 20 | Beginners who want to use AI tools well |
| Deep Learning, NLP and Generative AI | 55 | People who know Python and basic ML |
| Comprehensive Data Science and AI Master Program | 255 | Students who want the full technical path |

**F. Structure**

- H1: Artificial Intelligence Courses
- H2: Which AI course should you choose?
  - H3: Use AI tools at work · Build AI models · Learn data science and AI from the start
- H2: Compare three AI courses
- H2: What you will learn in Prompt Engineering (H3: the six skills)
- H2: Prompt Engineering course syllabus (H3: the four parts)
- H2: Projects you will build
- H2: Do you need Python for AI?
- H2: What you can do after each course
- H2: Questions students ask

**G. Metadata** (use only after all three courses are on the page)

- Title: `Artificial Intelligence Courses: 20 to 255 Hours | CDPL`
- Description: `Compare 3 AI courses: prompt engineering (20 hours), deep learning and generative AI (55 hours), and a data science and AI program (255 hours).`

**H. Internal links.** Add links to the 55-hour and 255-hour courses, the Data Science page, and "Artificial intelligence course in Mumbai".

**I. Student experience.** A student cannot tell today whether this is a 20-hour or a 20-week course. Fix that before anything else.

### 8.5 Digital Marketing

`/courses/digital-marketing-courses`

**A. Assessment.** The skills, syllabus and three projects are clear. The hero, reviews intro, FAQs and closing list are promotional. Search Console: 219 impressions, 2 clicks, position 30.

**B. Issues**

| Section | Observed | Why it matters |
|---|---|---|
| Hero | "real growth stacks", "recruiter introductions included" | Unclear words and an unsupported promise. It never names SEO or Ads |
| H1 | "Master Digital Marketing & Analytics - Build measurable impact" | Slogan |
| FAQ: duration | "self-paced options" | Not found in the three course files |
| FAQ: certificates | "exam simulators", Google Ads and Meta Blueprint preparation | The syllabus covers these exams. Remove "exam simulators" and use the wording in answer 6 |
| FAQ: tools | Klaviyo | Not found in any course file |
| FAQ: support | "ongoing mentorship until they land roles" | Close to a guarantee |
| Careers | FAQ says ₹3–6 LPA; the card says ₹4–8 LPA | Two answers, no source |
| Careers | "Hiring: Google · Facebook · Adobe · Salesforce" and others | Remove (answer 7) |
| Careers | Digital Marketing Manager, 5+ years, ₹10–18 LPA | Not a role after a beginner course |
| Reviews | Intro says "Our alumni run performance marketing campaigns". The reviews include QA learners | The intro and the reviews do not match |
| Course card | "End-to-end mastery: full-funnel strategies, analytics-driven decisions, and campaign leadership" | A beginner cannot tell what is taught |

**C. Competitors.** TryCatch is the only one of the three with a full page here: 105 hours, a clear syllabus and Mumbai in the title, but also "100% Job Guarantee". Naresh IT gets visits from simple guides on eligibility and types of digital marketing. CDPL's business-owner course is something neither showed.

**D. Keywords.** Primary: digital marketing courses. Secondary: digital marketing course syllabus, duration, eligibility. Supporting: SEO, Google Ads, Meta Ads, GA4, AI digital marketing course.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Six skills, learning path, projects | Hero, H1, card text, FAQs, reviews intro | Who each course suits | Company names, manager role, closing keyword list | Eligibility, after 12th, mode, related courses |

**F. Structure**

- H1: Digital Marketing Courses with SEO, Paid Ads, Analytics and AI
- H2: Which digital marketing course should you choose?
  - H3: New to marketing · Business owner · Want a marketing career
- H2: Compare all three courses
- H2: What you will learn (H3: the six skills)
- H2: Digital marketing course syllabus (H3: the three courses)
- H2: Campaigns and projects you will work on
- H2: Who can join and what you need first
- H2: Jobs and freelance work this prepares you for
- H2: Questions students ask

**G. Metadata**

- Title: `Digital Marketing Courses: SEO, Ads, GA4 & AI | CDPL`
- Description: `Compare 3 digital marketing courses, 30 to 80 hours: SEO, Google Ads, Meta Ads, GA4 and AI tools. For beginners, career changers and business owners.`

**H. Internal links.** The page has no link to any other category or city page. Add "Digital marketing course in Mumbai", "Digital marketing course in Thane" and "Learn data analytics".

**I. Student experience.** Start with who each course is for. Replace "growth stacks" and "omnichannel" with plain words.

### 8.6 Cyber Security

`/courses/cyber-security-courses`

**A. Assessment.** The clearest and most honest page. It says who each course suits, how many hours a week, and that it does not guarantee a job. Google has indexed it, but it has almost no search data yet.

**B. Issues** (small)

| Section | Observed | Why it matters |
|---|---|---|
| Careers | No jobs section | The Professional course page already lists four entry-level roles |
| FAQs | No answer on fees, eligibility, 12th pass or certificate | Students search for these |
| Campus | "Mira Road classroom", but no address or directions | Weak for local searches |
| Teacher | No trainer details | Weak proof of expertise |
| Links | No link to other categories or the campus page | Isolated page |
| Buttons | "Book a Free Demo" | You plan to change this to "Request a Demo" |

**C. Competitors.** TryCatch and Naresh IT teach ethical hacking and give fuller syllabuses. CDPL is different: defensive security and SOC work. That is a clear position, so keep it. CDPL's length and weekly-hours table is better than both.

**D. Keywords.** Primary: cyber security course in mumbai. Secondary: cyber security course syllabus, eligibility, fees. Supporting: SOC, SIEM, Splunk. Send "soc analyst course" to the Professional course page.

**E. Content**

| Keep | Rewrite | Expand | Remove | Add |
|---|---|---|---|---|
| Almost everything | Nothing major | FAQs | Nothing | Entry-level roles, eligibility, fees answer, certificate, address, trainer |

**F. Structure**

- H1: Cyber Security Courses in Mumbai (keep)
- H2: Compare our cyber security courses
- H2: Which course suits you? (keep)
- H2: What you will learn (keep; H3: the six skills)
- H2: Cyber security course syllabus (now "The Learning Path")
- H2: Hands-on projects (keep)
- H2: Entry-level jobs in cyber security (new)
- H2: Who can join (new)
- H2: What learners say about CDPL (keep)
- H2: Questions students ask
- H2: Visit our Mira Road classroom (new)

**G. Metadata.** Keep both. They are clear and correct.

- Title: `Cyber Security Courses in Mumbai: 3 to 14 Months | CDPL`
- Description: `Compare 3 cyber security courses in Mumbai, 72 to 360 hours: foundation, SOC professional and master. Classroom at Mira Road or live online.`

**H. Internal links.** Add "SOC analyst course" to the Professional page, "Learn Python first" to the Python course, and the campus page.

**I. Student experience.** Add a one-line jobs answer near the comparison table: which programme fits a first SOC role.

> **For the developer:** the site adds " | CDPL" to every title by itself. Enter each title above without it. Descriptions are cut at 160 characters.

## 9. Content depth (thin content) assessment

Yes = clear answer. Part = incomplete or conflicting. No = missing or wrong.

| Student needs | Testing | DS | BI | AI | DM | Cyber |
|---|---|---|---|---|---|---|
| 1. Introduction | Yes | Yes | Part | No | Part | Yes |
| 2. What is taught | Yes | Yes | Yes | Part | Yes | Yes |
| 3. Syllabus | Yes | Yes | Yes | Yes | Yes | Yes |
| 4. Tools | Yes | Yes | Part | No | Part | Yes |
| 5. Projects | Yes | Yes | Yes | Yes | Yes | Yes |
| 6. Skills | Yes | Yes | Yes | Yes | Yes | Yes |
| 7. Who should enrol | Part | Yes | No | No | Part | Part |
| 8. Prerequisites | Part | Yes | Part | Part | Part | Yes |
| 9. Beginner suitability | Yes | Yes | Part | Part | Part | Yes |
| 10. Duration and format | Part | Yes | Part | No | Part | Yes |
| 11. Careers | Yes | Yes | Part | No | Part | Part |
| 12. Outcomes | Part | Yes | Part | No | Part | Part |
| 13. FAQs | Yes | Yes | Part | No | Part | Part |
| 14. Related courses | Part | Part | No | No | No | No |
| 15. How to enquire | Yes | Yes | Yes | Yes | Yes | Yes |
| **Total /15** | **12.5** | **14.5** | **9** | **5.5** | **9.5** | **12** |

No page needs more words for its own sake. AI is thin because its answers are wrong, not because it is short. Google says it has no preferred word count.

Compared with competitors, the most common missing facts are **who it is for, what you need first, next batch and fees**. Naresh IT shows most of these.

## 10. SEO, AEO, AIO, GEO and SXO

| Area | Testing | DS | BI | AI | DM | Cyber |
|---|---|---|---|---|---|---|
| **SEO** title length | 56 | 57 | 57 | 48 | 55 | 55 |
| Description length | 139 | 136 | 157 | 160, cut off | 132 | 140 |
| One H1 | Yes, clear | Yes, too long | Slogan | Slogan | Slogan | Yes, clear |
| Canonical and indexable | Yes | Yes | Yes | Yes | Yes | Yes |
| Images with no alt attribute | 0 | 0 | 0 | 0 | 0 | 0 |
| Schema matches the page | **No** | Yes | **No** | **No** | **No** | Yes |
| **AEO** direct answers | Part | Yes | Part | No | Part | Yes |
| **AIO** consistent facts | Part | Yes | No | No | No | Yes |
| **GEO** specific, checkable facts | Part | Yes | Part | No | Part | Yes |
| **SXO** score /9 | 8.0 | 9.0 | 7.0 | 4.5 | 7.0 | 8.0 |

**What helps with AI answers.** Google says no special file or schema is needed for its AI features. A page must be indexed and allowed to show a snippet. What helps is one correct answer to each question, the same on every page. Today an AI tool reading the AI page could tell a student the course takes 16–20 weeks.

**E-E-A-T (proof of real experience).** The projects and certificate check are good proof. Missing on all six pages: named trainers. Add only trainers who really teach the course and agree to be shown.

**URLs.** Clear and stable. Do not change them.

### Schema

| Page | Now | Do this |
|---|---|---|
| DS, Cyber | Course list matching the visible courses | Keep |
| Testing, BI, DM | One made-up "Full" or "Master" course for the whole page, plus hidden enrolment steps | Replace with a course list matching the visible cards |
| AI | "Artificial Intelligence Master Course", 4 months, plus hidden steps | Remove now. Add a course list once three courses are shown |
| All | FAQ data | Harmless if it matches the page. Google stopped showing FAQ results in May 2026, so it gives no extra display |

The code itself labels these hidden steps "Dummy Enrollment" (`src/lib/schema-generators.ts`, for example lines 1522, 1726 and 1819). A Course list needs at least three courses, and Google does not promise to show it.

### Image alt text

Main photos already have sensible alt text. Keep those that describe the picture. Suggested only where a real, matching photo is used:

| Page | Example |
|---|---|
| Testing | "Learners at a CDPL software testing session" |
| Data Science | Keep: "Participants at computers during a CDPL machine learning training program" |
| BI | Keep: "CDPL session on Power BI at Vidyavardhini's College of Engineering and Technology" |
| AI | "Students around a screen at a CDPL session" |
| Digital Marketing | Keep: "Students with a CDPL trainer in the classroom" |
| Cyber | Keep: "CDPL trainer teaching in a computer lab" |

Small icons and decorative pictures should keep empty alt text.

## 11. Student-perspective evaluation

| A student asks | Testing | DS | BI | AI | DM | Cyber |
|---|---|---|---|---|---|---|
| What exactly will I learn? | Yes | Yes | Yes | Part | Yes | Yes |
| Is it suitable for a beginner? | Part | Yes | Part | Part | Part | Yes |
| What tools will I learn? | Yes | Yes | Part | No | Part | Yes |
| What is in the syllabus? | Yes | Yes | Yes | Yes | Yes | Yes |
| Will I get practice? | Yes | Yes | Yes | Part | Yes | Yes |
| What skills will I gain? | Yes | Yes | Yes | Yes | Yes | Yes |
| What can I do afterwards? | Yes | Yes | Part | No | Part | Part |
| Why choose this course? | Part | Yes | Part | No | Part | Part |
| How do I enquire? | Yes | Yes | Yes | Yes | Yes | Yes |
| **Score** (Yes 1, Part 0.5) | **8.0** | **9.0** | **7.0** | **4.5** | **7.0** | **8.0** |

**Confusing on several pages**

- Batch size is "maximum 15" on BI and AI, and "max 20" on Digital Marketing. The real limit is 25.
- Pages promise "lifetime access", but the Manual Testing course says recordings last 1 year. Neither should be mentioned.
- "24/7 mentor support" appears on four pages. Support is only during mentors' working hours.
- The phone number in the closing section differs from the call and WhatsApp number. Check that both are answered.

**Mobile.** No sideways scrolling on the three pages checked. Length: Testing about 20 screens, AI 15, Cyber Security 13. The first screen on AI and Testing offers "Download Brochure" and "Watch CDPL", but no way to compare courses. Cyber Security's "Compare the Courses" button is the better example.

**Buttons.** One main action is enough: "Request a Demo" or "Talk to a course adviser". Keep the brochure as the second choice.

## 12. Google guideline check

Checked against Google's documents on 21 December 2026.

| Topic | Result | Detail |
|---|---|---|
| Structured data must match visible content | **Confirmed issue** | Hidden enrolment steps on Testing, BI, AI and DM. "Master" courses that are not on the page |
| Misleading claims | **Confirmed quality issue** | Wrong AI and BI course facts. Google asks whether content has easily checked factual errors |
| Keyword stuffing | Potential risk, low | Card labels on BI and headings on Testing. Not extreme |
| Doorway pages | Potential risk, outside these six | Many city pages exist. Each must be useful by itself |
| Scaled content | Potential risk, low | The six pages differ. The repeated FAQ pattern should be rewritten |
| Duplicate content | General improvement | Low overlap, and not a spam issue |
| Unnatural internal links | None found | – |
| First-hand experience | General improvement | Add real trainers and real student work |
| Page experience | Partly checked | Mobile layout is fine. Speed was not measured |

I found no evidence of a Google penalty.

**Staging site:** it is open to Google and marked "index, follow". The pages point to the live site as the main copy, which lowers the risk. Password protection or noindex on staging only is still safer. That setting must never reach the live site.

## 13. Internal links

I tested every internal link in the HTML of the six pages, including menu and footer: 61 addresses, all working. No irrelevant links were found. Repeated link text such as "View Course Details : Manual Software Testing" is normal for course cards.

**The gap:** only Testing and Data Science link to a city page, and no hub's main content links to another hub.

| From | Suggested link text | To |
|---|---|---|
| Testing | Software testing course in Thane | `/software-testing-course-in-thane` |
| Testing | What an SDET does | `/courses/software-testing-course/sdet-course` |
| Data Science | Data analytics and BI courses | `/courses/bi-courses` |
| Data Science | Start with prompt engineering | `/courses/artificial-intelligence-courses/prompt-engineering-course` |
| BI | Data analyst course in Mumbai | `/courses/bi-courses/data-analytics` |
| BI | Business intelligence course in Mumbai | `/business-intelligence-course-in-mumbai` |
| BI | Move on to data science | `/courses/ds-ml-courses` |
| AI | Deep learning, NLP and generative AI course | `/courses/ds-ml-courses/generative-ai-course` |
| AI | Data Science and AI Master Program | `/courses/ds-ml-courses/ai-course` |
| AI | Artificial intelligence course in Mumbai | `/artificial-intelligence-course-in-mumbai` |
| Digital Marketing | Digital marketing course in Mumbai | `/digital-marketing-course-in-mumbai` |
| Digital Marketing | Digital marketing course in Thane | `/digital-marketing-course-in-thane` |
| Cyber | SOC analyst course | `/courses/cyber-security-courses/cyber-security-professional-course` |
| Cyber | Learn Python basics | `/courses/software-testing-course/python-course` |

Place each link once, inside a sentence that helps the student.

## 14. How the scores were made

**SEO score /100**

| Check | Max | Testing | DS | BI | AI | DM | Cyber |
|---|---|---|---|---|---|---|---|
| Title, description and H1 | 20 | 14 | 14 | 8 | 6 | 8 | 19 |
| Right search, no clash with other pages | 20 | 12 | 13 | 9 | 4 | 8 | 14 |
| Accurate content | 20 | 8 | 10 | 2 | 2 | 4 | 20 |
| Internal links | 15 | 11 | 11 | 6 | 2 | 5 | 6 |
| Correct schema | 10 | 3 | 9 | 3 | 1 | 3 | 9 |
| Current visibility (Search Console) | 15 | 5 | 3 | 6 | 1 | 4 | 1 |
| **Total** | **100** | **53** | **60** | **34** | **16** | **32** | **69** |

**Accuracy /5** starts at 5. I took away up to 1 point for each: wrong facts, tools or certificates not taught, unsupported results, stuffed or sales text; and 0.5 for generic repeated blocks. Results: Testing 2, DS 2.5, BI 0.5, AI 0.5, DM 1, Cyber 5. The "Accurate content" row is this number times four.

**Content quality /10** = content depth (section 9, scaled to 5) + accuracy /5.

**SXO /9** = the nine student questions in section 11.

The points are my judgement of what I observed. Use them to compare pages, not as a Google measure. Cyber Security scores high for quality, but it is new and has no visibility yet.

## 15. Priority plan

Effort: Small = under half a day. Medium = one to two days. Large = more than two days. These are estimates for your team.

| Priority | Page | Issue | Recommended fix | Expected benefit | Effort |
|---|---|---|---|---|---|
| **P0** | AI | Wrong duration, projects, tools and certificates, also on the live site | Correct the hero, card, careers and FAQs to match the real course | Students get true information | Small |
| **P0** | BI | "Average 40% salary increase", company names, tools not taught | Apply answers 5, 7 and 8 in section 16 | Removes misleading claims | Small |
| **P0** | Digital Marketing | "Until they land roles", company names, Klaviyo, self-paced, exam simulators | Remove; apply answers 6 and 7 | Same | Small |
| **P0** | Testing | Learner counts, "first attempt", conflicting duration | Remove the counts and "first attempt"; fix the duration | Same | Small |
| **P0** | Testing, BI, AI, DM | Made-up course and enrolment schema | Use the Data Science and Cyber version; remove from AI for now | Meets Google's rules | Small |
| **P1** | AI | Only one course shown | Show the 55-hour and 255-hour courses, linked to their pages | A real category page | Medium |
| **P1** | BI | Slogan H1, stuffed cards, generic FAQs | New H1, title, card labels, choice table, FAQs | Better match for 1,213 existing impressions | Medium |
| **P1** | BI Hero course | "data analyst course in mumbai" split between two pages | Make the Hero page the clear owner and link to it from the hub | Best new search chance | Medium |
| **P1** | Testing | Keyword-led headings, no choice table | New headings, choice table, prerequisites | Clearer page | Medium |
| **P1** | Testing, DS, BI, AI, DM | Hubs and city pages compete | Apply the ownership rule and add links | One clear page per search | Small |
| **P1** | Digital Marketing | Hero and FAQs do not explain the courses | Rewrite, add eligibility and duration | Better enquiries | Medium |
| **P2** | Cyber | No jobs, eligibility, fees or address | Add these short sections | Answers high-intent questions | Medium |
| **P2** | Data Science | Long H1, sales lines, overlapping FAQs | Shorten and merge | Easier to read | Small |
| **P2** | All | Batch size, recordings and support differ | Confirm one fact for each and use it everywhere | Consistent facts for students and AI tools | Small |
| **P2** | All | No named trainers | Add real trainers with permission | Stronger trust | Medium |
| **P2** | All | Reviews do not match the course | Choose matching reviews, remove the empty one | More useful proof | Small |
| **P2** | Staging | Open to Google | Password or staging-only noindex | Avoids test pages in search | Small |
| **P1** | All | No fee information | Show "Monthly EMI from ₹…" once the exact figure is received (answer 9) | Answers the fees searches in section 4 | Small |
| **P1** | All | Batch size, recordings, 24/7 support, salary source | Apply answers 1, 2, 3 and 8 on every page | One true version of each fact | Small |
| **P3** | Testing, DM | Few support guides | Write guides: testing roadmap, digital marketing eligibility | Reaches early-stage students | Large |

## 16. Answers from CDPL and the wording to use

Answered by CDPL on 23 December 2026. These answers replace every "To confirm" note above. Apply them on all six category pages and on any course or city page that repeats the same text.

| # | Question | Answer | What to change on the pages |
|---|---|---|---|
| 1 | Batch size | Up to 25 students | Replace "maximum 15 learners", "maximum 15 students" and "max 20" with: "Batches of up to 25 students." |
| 2 | How long recordings last | Do not mention | Remove "Lifetime access to course materials", "lifetime access to recordings" and "Access recordings for 1 year". Do not promise any time period. |
| 3 | 24/7 mentor support | No. Only during mentors' working hours | Replace "24/7 mentor support" with: "Doubt support from mentors during working hours." |
| 4 | Learner counts (1200+, 950+, 700+, 500+) | Not true | **Remove** from the Testing course cards. Also remove "Join thousands of…" lines on Testing, DS and DM, which make the same kind of claim. |
| 5 | "Average 40% salary increase" | No proof; results vary | Remove the sentence. If a line is needed: "Salary after the course varies with each learner's experience, skills and the role they apply for." |
| 6 | Exams: PL-300, Tableau Desktop Specialist, Google Ads, GA4, Meta Blueprint | Yes. The syllabus prepares students; there is no separate exam training | BI: "The syllabus covers the skills tested in the Microsoft PL-300 (Power BI Data Analyst) and Tableau Desktop Specialist exams." DM: "The syllabus covers the skills tested in the Google Ads, Google Analytics 4 and Meta Blueprint exams." Remove "exam prep materials", "practice tests" and "exam simulators". This answer does not cover the AI page: still remove TensorFlow Developer, AWS Machine Learning Specialty and AI-102 there. |
| 7 | Company names as hirers | Remove from every page | Delete every "Hiring: …" line on the career cards (BI, DM and any other page). If companies are named at all, use one separate line: "Our students are placed in companies such as …". **Before publishing, the placement team must give the list. Name only companies where a CDPL student was actually placed.** |
| 8 | Salary ranges | Averages from hiring platforms | Put this line under every salary range: "Average salaries in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer." Use one range per role, so the FAQ and the career card show the same figures. |
| 9 | Fees | Show a monthly EMI starting figure | Show "Monthly EMI from ₹…" on each page or course card. **Pending:** the exact figure (not rounded) for each course or category, from management. Do not publish a rounded or estimated number. |

### Still pending

| Item | From | Blocks |
|---|---|---|
| Exact EMI starting figure per course or category | Management | Fees line on all six pages |
| List of companies where CDPL students were placed | Placement team | The optional "Our students are placed in" line |

Everything else in the P0 rows of section 15 can be done now.

## 17. Final recommendation

1. **AI page first.** It gives students wrong facts today, on the live site. The correction is small, and it protects trust.
2. **BI second.** It has the most Search Console impressions of the six and the best mix of demand and low difficulty.
3. **Testing third.** It is already close for local searches and needs clearer headings and choices.
4. **Digital Marketing fourth, Data Science fifth, Cyber Security sixth.** The last two are good and need only small changes.

Do all the P0 items on the four pages together. The same text is on the live site, so correct it there too. Do not wait for the redesign.

**How to measure it.** Record the Search Console figures in this report as the starting point. Check again 8 to 12 weeks after release: impressions, average position for the main keyword of each page, and enquiries by page. Do not judge by total traffic alone.

## 18. Google documents used

- [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Course list](https://developers.google.com/search/docs/appearance/structured-data/course)
- [Title links](https://developers.google.com/search/docs/appearance/title-link)
- [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [AI features in Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Search documentation updates (FAQ results removed)](https://developers.google.com/search/updates)
