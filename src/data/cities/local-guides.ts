// Hand-written pages for the three Data Science city pages that are kept and
// rewritten (doc 25: Mira Road, Mumbai, Thane). A slug listed here renders the
// guide instead of the template's overview, why-choose and career sections,
// and its FAQs replace every other FAQ source for that page.
//
// Copy is doc 25 §3–§5 with fees left out until R7, and with every sentence
// that still needs confirmation removed: same trainer in both modes,
// recordings, switching a single session between modes, evening batches,
// parking, travel time from Thane, placement scope and demo classes.
//
// Strings support **bold** and [link text](/path).

import { COURSES } from "@/data/courses/registry";
import { dsMlCourseItems } from "@/data/hubs/hub-pages";
import { CAMPUS_ADDRESS, PHONE_DISPLAY, openingHours } from "@/lib/campus-info";
import type { HubCourseSchemaItem } from "@/lib/schema-generators";

export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "programmes" }
  | { kind: "modes" }
  | { kind: "campus"; map?: boolean };

export type GuideSection = {
  id: string;
  title: string;
  /** Label in the "On this page" links; sections without one are not listed. */
  nav?: string;
  blocks: GuideBlock[];
};

export type LocalGuide = {
  /** Heading of the key facts box, e.g. "Data science course in Mira Road". */
  name: string;
  facts: { label: string; value: string }[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  closing: { title: string; text: string };
  /** ISO date the course facts on the page were last checked. */
  reviewed: string;
};

export type GuideProgramme = HubCourseSchemaItem & { bestFor: string };

/** Data science programmes, in the order a learner meets them; hours come from the hub's cards. */
const BEST_FOR: [string, string][] = [
  [COURSES["machine-learning-course"].href, "Complete beginners, no coding needed"],
  [COURSES["machine-learning-using-python"].href, "You already know Python"],
  [COURSES["data-visualization-in-r-programming"].href, "Researchers and analysts who prefer R"],
  [COURSES["generative-ai-course"].href, "After the Hero Program"],
  [COURSES["data-science-course"].href, "A full career switch"],
  [COURSES["ai-course"].href, "The full path, from Python to generative AI"],
];

export function dataScienceProgrammes(): GuideProgramme[] {
  const items = dsMlCourseItems();
  return BEST_FOR.flatMap(([href, bestFor]) => {
    const item = items.find((i) => i.url === href);
    return item ? [{ ...item, bestFor }] : [];
  });
}

const hoursLine = openingHours()
  .map(({ days, time }) => `${days} ${time}`)
  .join(" · ");

const FEE_FACT = "Same for classroom and live online, GST included. Call for the current fee";
const NEXT_BATCH = `Call ${PHONE_DISPLAY} for the next date`;

const miraRoad: LocalGuide = {
  name: "Data science course in Mira Road",
  facts: [
    { label: "Where", value: CAMPUS_ADDRESS },
    { label: "Modes", value: "Classroom or live online, same fee" },
    { label: "Programmes", value: "6, from 20 hours (R) to 255 hours (Master Program)" },
    { label: "Fees", value: FEE_FACT },
    { label: "Hours", value: `${hoursLine} · walk-ins welcome` },
    { label: "Batch size", value: "Up to 20 students per classroom batch" },
    { label: "Phone", value: PHONE_DISPLAY },
    { label: "Next batch", value: NEXT_BATCH },
  ],
  sections: [
    {
      id: "why-classroom",
      title: "Why learn data science in a classroom rather than online?",
      nav: "Classroom or online",
      blocks: [
        {
          kind: "p",
          text: "Data science is learned by doing: writing code, getting it wrong and fixing it with someone beside you. A classroom gives you that: a trainer who can see your screen, classmates working on the same dataset, and a fixed time each week that keeps you moving when self-paced videos would stall.",
        },
        {
          kind: "p",
          text: "Sessions run for two hours, and most learners spend six to eight hours a week on the course, including practice. If you cannot travel, you can join the same batch live online instead; the syllabus, hours, certificate and fee are the same.",
        },
      ],
    },
    {
      id: "courses",
      title: "Which data science courses can you take at the Mira Road campus?",
      nav: "Courses",
      blocks: [
        {
          kind: "p",
          text: "Every data science programme below runs in classroom batches here as well as online. Start with the one that matches where you are today.",
        },
        { kind: "programmes" },
        {
          kind: "p",
          text: "**Not sure which to pick?** Most beginners start with the Hero Program. If you already work with data in Excel and want dashboards rather than models, our [Business Intelligence course for Mumbai learners](/business-intelligence-course-in-mumbai) is the better fit.",
        },
      ],
    },
    {
      id: "where",
      title: "Where is the data science institute in Mira Road?",
      nav: "Where we are",
      blocks: [
        { kind: "campus", map: true },
        {
          kind: "p",
          text: "Take the East exit at Mira Road station; Shanti Shopping Centre is directly across the road. Go to B-Wing, first floor. It is under a five-minute walk.",
        },
        {
          kind: "p",
          text: "The campus is easiest to reach from Mira Road, Bhayandar, Kashimira, Dahisar, Borivali, Naigaon and Vasai, all on or near the Western Line. [Full directions and the campus page](/mira-road-campus)",
        },
      ],
    },
    {
      id: "a-week",
      title: "What does a week on the course look like?",
      blocks: [
        {
          kind: "p",
          text: "Each week mixes short concept sessions with hands-on work in Jupyter notebooks. A typical module covers one idea (cleaning a messy dataset, building a regression model, or testing whether a result is real or chance) and ends with you applying it to a dataset of your own.",
        },
        {
          kind: "p",
          text: "By the end of the Hero Program you will have built projects you can show an employer, covering data cleaning and exploration, visualisation with Matplotlib and Seaborn, statistics, and machine learning with scikit-learn. You also earn CDPL certificates in Python Programming, Data Visualisation in Python, Statistics & Probability, and Machine Learning Algorithms.",
        },
      ],
    },
    {
      id: "who-for",
      title: "Who is this course for?",
      blocks: [
        {
          kind: "ul",
          items: [
            "**Graduates and final-year students** who want a first data role. No coding is needed for the Hero Program.",
            "**Working professionals** in finance, operations or marketing who already work with data and want to model it.",
            "**Software testers and developers** moving into machine learning. You can start with the ML Algorithms course if you already know Python.",
          ],
        },
      ],
    },
    {
      id: "jobs",
      title: "What jobs can you get after the course?",
      blocks: [
        {
          kind: "p",
          text: "The roles our programmes prepare you for include **Data Analyst, Data Scientist, Machine Learning Engineer and Python Developer**, and, after the Deep Learning and Master programmes, **NLP Engineer** and **Generative AI specialist**. CDPL's placement support covers resume building, mock interviews and job referrals. We do not guarantee a job; nobody honestly can.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a data science institute near Mira Road station?",
      answer: "Yes. CDPL's campus is in Shanti Shopping Centre, B-Wing, directly opposite the East exit of Mira Road station.",
    },
    {
      question: "Can I see the classroom before joining?",
      answer: `Yes. Walk in during opening hours, book a campus visit, or call ${PHONE_DISPLAY}, and a counsellor will walk you through the course and show you the classroom.`,
    },
    {
      question: "Do I need to know coding?",
      answer: "Not for the Hero Program: it starts from Python basics. The ML Algorithms course expects you to know Python already.",
    },
    {
      question: "Is the classroom course more expensive than online?",
      answer: "No. The fee is the same for both, inclusive of GST. The syllabus, hours and certificates are identical.",
    },
    {
      question: "Are there weekend batches?",
      answer: "Yes. Saturday batches run at the campus alongside weekday batches.",
    },
  ],
  closing: {
    title: "See the classroom before you decide",
    text: "Book a visit, meet a trainer and get a straight answer on which programme fits you.",
  },
  reviewed: "2026-12-01",
};

const mumbai: LocalGuide = {
  name: "Data science course in Mumbai",
  facts: [
    { label: "Where you learn", value: "Classroom in Mira Road (Western Line) or live online" },
    { label: "Campus", value: CAMPUS_ADDRESS },
    { label: "Programmes", value: "6, from 20 to 255 hours" },
    { label: "Fees", value: FEE_FACT },
    { label: "Beginner start", value: "Machine Learning and Data Science with Python - Hero Program, 95 hours, no coding needed" },
    { label: "Next batch", value: NEXT_BATCH },
  ],
  sections: [
    {
      id: "choosing",
      title: "How do you choose a data science course in Mumbai?",
      blocks: [
        {
          kind: "p",
          text: "Most data science courses in Mumbai teach the same core: Python, statistics, machine learning. The differences that matter are in how you learn it:",
        },
        {
          kind: "ul",
          items: [
            "**Is there a classroom you can actually reach?** A course two hours away will not survive your first busy month.",
            "**Will you build real projects?** Employers ask what you built, not which certificate you hold.",
            "**Are the placement claims specific?** \"Assistance\" should mean named activities, such as resume reviews, mock interviews and referrals, not a percentage.",
          ],
        },
        {
          kind: "p",
          text: "That is why we publish the hours and syllabus of every programme, and why our placement support is described as what it is.",
        },
      ],
    },
    {
      id: "courses",
      title: "Which data science programmes can you choose from?",
      nav: "Courses",
      blocks: [
        { kind: "programmes" },
        {
          kind: "p",
          text: "**Fees are inclusive of GST** and do not change between classroom and online. Call for the current fee of the programme you are considering.",
        },
      ],
    },
    {
      id: "where",
      title: "Should you study in the classroom or online from your part of Mumbai?",
      nav: "Where we are",
      blocks: [
        {
          kind: "p",
          text: "Our only classroom is in Mira Road, directly opposite the station. Whether to travel or study online depends mostly on which line you live on:",
        },
        {
          kind: "ul",
          items: [
            "**Western Line (Borivali, Kandivali, Malad, Goregaon, Andheri):** Mira Road is a direct Western Line local, with no change of train.",
            "**Mira-Bhayandar, Vasai and Virar:** the campus is a short ride away. See our [Mira Road data science course](/data-science-course-in-mira-road).",
            "**Thane and Ghodbunder Road:** road access via Ghodbunder Road, or learn online. See [data science for Thane learners](/data-science-course-in-thane).",
            "**Central Mumbai, Harbour Line and Navi Mumbai:** the commute is long, and most learners from these areas choose live online. You get the same live sessions and the same certificates.",
          ],
        },
        { kind: "campus" },
      ],
    },
    {
      id: "classroom-or-online",
      title: "Classroom or online: what is the difference?",
      nav: "Classroom or online",
      blocks: [{ kind: "modes" }],
    },
    {
      id: "skills",
      title: "What skills do Mumbai employers look for in data roles?",
      blocks: [
        {
          kind: "p",
          text: "Mumbai's demand for data skills is spread across banking, insurance, capital markets, media and e-commerce. Across those employers, entry-level data roles tend to ask for the same core: **SQL and Python for working with data, statistics to judge whether a result is meaningful, and the ability to explain a finding to someone who is not technical.** Our programmes are built around those three things, with machine learning and generative AI on top.",
        },
        {
          kind: "p",
          text: "The roles our programmes are mapped to include Data Analyst, Business Analyst, Data Scientist and Python Developer; the advanced programmes add Machine Learning Engineer, NLP Engineer and Generative AI specialist.",
        },
      ],
    },
    {
      id: "projects",
      title: "What will you build during the course?",
      blocks: [
        {
          kind: "p",
          text: "In the Hero Program you work through data cleaning and exploratory analysis, visualisation, statistics and hypothesis testing, and core machine-learning algorithms with model validation, each applied to a dataset rather than a slide. The Masterclass adds SQL, Excel and BI dashboards in Power BI and Tableau; the Master Program adds R, deep learning, NLP, generative AI and prompt engineering.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is the fee for a data science course in Mumbai at CDPL?",
      answer: `It depends on the programme, from a 20-hour R course to a 255-hour Master Program. Every fee is inclusive of GST and is the same online or in the classroom. Call ${PHONE_DISPLAY} for the current fee.`,
    },
    {
      question: "Does CDPL have a campus in Andheri or central Mumbai?",
      answer: "No. Our only classroom is in Mira Road, opposite the station. From the Western suburbs it is a direct local train; from elsewhere, most learners join live online.",
    },
    {
      question: "Does the course include placement assistance?",
      answer: "Yes: resume building, mock interviews and job referrals. We do not promise a job, and you should be wary of anyone who does.",
    },
    {
      question: "Can I study data science while working full time?",
      answer: "Yes. Saturday batches run alongside weekday batches. Plan for six to eight hours a week.",
    },
    {
      question: "Which programme should a complete beginner choose?",
      answer: "The Machine Learning and Data Science with Python Hero Program. It starts from Python basics and needs no coding background.",
    },
    {
      question: "Will I get a certificate?",
      answer: "Yes. CDPL certificates for each module you complete, listed on each course page.",
    },
  ],
  closing: {
    title: "Talk to a counsellor about the right programme",
    text: "Or visit the Mira Road classroom first.",
  },
  reviewed: "2026-12-01",
};

const thane: LocalGuide = {
  name: "Data science course for Thane learners",
  facts: [
    { label: "Thane centre", value: "None. CDPL's only classroom is in Mira Road" },
    { label: "Options", value: "Live online, or the Mira Road classroom via Ghodbunder Road" },
    { label: "Fees", value: FEE_FACT },
    { label: "Beginner start", value: "Hero Program, 95 hours, no coding needed" },
    { label: "Weekly time", value: "6–8 hours" },
    { label: "Next batch", value: NEXT_BATCH },
  ],
  sections: [
    {
      id: "online",
      title: "How does the live online data science course work from Thane?",
      nav: "Classroom or online",
      blocks: [
        {
          kind: "p",
          text: "Online here means live, not recorded videos. You join the same session as the classroom batch, at the same time, and can ask the trainer questions as they come up. You write code in your own notebook while the trainer works through the same problem.",
        },
        {
          kind: "p",
          text: "If you live in Thane, Kalwa, Mumbra or along the Central Line, this saves a long weekly commute without losing the trainer contact that makes a classroom worth it.",
        },
        { kind: "modes" },
      ],
    },
    {
      id: "where",
      title: "Can you attend the classroom in Mira Road from Thane?",
      nav: "Where we are",
      blocks: [
        {
          kind: "p",
          text: "If you prefer to learn in a room with other people, our campus is opposite Mira Road station (East). From Ghodbunder Road and the Thane West side it is a road journey.",
        },
        { kind: "campus" },
      ],
    },
    {
      id: "courses",
      title: "Which data science programme should you choose?",
      nav: "Courses",
      blocks: [
        {
          kind: "ul",
          items: [
            "**New to data and coding?** The [Machine Learning and Data Science with Python Hero Program](/courses/ds-ml-courses/machine-learning-course): 95 hours, from Python basics to machine learning.",
            "**Already know Python?** [Machine Learning Algorithms using Python](/courses/ds-ml-courses/machine-learning-using-python): 45 hours.",
            "**Planning a full career switch?** The [Advanced Data Science and Machine Learning Masterclass](/courses/ds-ml-courses/data-science-course) (200 hours) or the [Comprehensive Data Science and AI Master Program](/courses/ds-ml-courses/ai-course) (255 hours).",
          ],
        },
        {
          kind: "p",
          text: "Fees are inclusive of GST and the same online or in the classroom. All six programmes are on our [data science courses page](/courses/ds-ml-courses).",
        },
      ],
    },
    {
      id: "working",
      title: "Can you study data science from Thane while working full time?",
      blocks: [
        {
          kind: "p",
          text: "If you work full time, plan for six to eight hours a week. Studying online removes the travel time that usually makes that hard to sustain, and Saturday batches run alongside weekday ones.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Is there a CDPL data science institute in Thane?",
      answer: "No. CDPL's only classroom is in Mira Road. Thane learners study live online or travel to Mira Road.",
    },
    {
      question: "Is the online course cheaper?",
      answer: "No. The fee is the same as the classroom course, inclusive of GST.",
    },
    {
      question: "Is online data science training as good as classroom training?",
      answer: "The content and certificates are identical. What you trade is the in-room experience against the commute. If you are unsure, talk to a counsellor or visit the classroom first.",
    },
    {
      question: "How do I get from Thane to the Mira Road campus?",
      answer: "By road via Ghodbunder Road. If the journey does not suit your week, join the same batch live online instead.",
    },
    {
      question: "Will I get placement assistance if I study online?",
      answer: "Yes, the same assistance as classroom learners: resume building, mock interviews and job referrals.",
    },
  ],
  closing: {
    title: "Join a live batch from home",
    text: "Or plan a visit to the Mira Road classroom.",
  },
  reviewed: "2026-12-01",
};

const GUIDES: Record<string, LocalGuide> = {
  "data-science-course-in-mira-road": miraRoad,
  "data-science-course-in-mumbai": mumbai,
  "data-science-course-in-thane": thane,
};

export function getLocalGuide(slug: string): LocalGuide | undefined {
  return GUIDES[slug.toLowerCase()];
}
