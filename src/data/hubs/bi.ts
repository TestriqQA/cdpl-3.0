import type { CategoryHubContent } from "@/types/category-hub";

// Content for /courses/bi-courses, moved from the old src/components/BI-Courses/*
// sections and their data.ts / faqData.ts. Repeated filler was dropped (duplicate
// stat strips, per-card buttons that only opened the enrol modal, a stale
// "20% discount" promo) and unsupported claims have since been corrected.

const RAW_COURSES = [
    {
        id: 17,
        title: 'Advanced Data Analytics - Hero Program',
        category: 'Business Intelligence',
        description: 'Elevate to pro with Advanced Data Analytics Hero Program! Master SQL, Python, Tableau, predictive modeling & big data. Hands-on, job-focused.',
        duration: '90 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/data-analytics',
        titleAttribute: 'Advanced Data Analytics - Hero Program Overview',
        icon: 'BarChart3',
        features: ['Advanced Analytics Hero', 'Data Analytics Mastery', 'Predictive Analytics Pro'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-data-analytics-hero-program.pdf',
    },
    {
        id: 18,
        title: 'Advanced Data Analytics with Python Libraries',
        category: 'Business Intelligence',
        description: 'Master Advanced Data Analytics with Python Libraries! Harness Pandas, NumPy, Matplotlib, Seaborn & Scikit-learn for insights & predictions. Hands-on projects.',
        duration: '20 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/data-analytics-python',
        titleAttribute: 'Advanced Data Analytics with Python Libraries Overview',
        icon: 'BarChart3',
        features: ['Python Data Analytics', 'Advanced Analytics Libraries', 'Pandas NumPy Mastery'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-data-analytics-with-python-libraries.pdf',
    },
    {
        id: 19,
        title: 'Advanced Excel for Data Analytics & Visualization',
        category: 'Business Intelligence',
        description: 'Master Excel for Data Analytics & Visualization! Unlock PivotTables, Power Query, charts, dashboards & advanced formulas. Hands-on, real-world projects.',
        duration: '20 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/data-analytics-and-visualization',
        titleAttribute: 'Advanced Excel for Data Analytics & Visualization Overview',
        icon: 'BarChart3',
        features: ['Excel Data Analytics', 'Data Visualization Excel', 'Excel Analytics Mastery'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-excel-for-data-analytics-&-visualization.pdf',
    },
    {
        id: 20,
        title: 'Data Analytics & Visualization with Tableau',
        category: 'Business Intelligence',
        description: 'Master Data Analytics & Visualization with Tableau! Build interactive dashboards, explore data with drag-and-drop, uncover insights & tell stories. Hands-on projects.',
        duration: '20 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/data-analytics-with-tableau',
        titleAttribute: 'Data Analytics & Visualization with Tableau Overview',
        icon: 'BarChart3',
        features: ['Tableau Data Analytics', 'Visualization Mastery Tableau', 'Interactive Dashboards Tableau'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/data-analytics-&-visualization-with-tableau.pdf',
    },
    {
        id: 21,
        title: 'Data Analytics & Visualization with Power BI',
        category: 'Business Intelligence',
        description: 'Master Data Analytics & Visualization with Power BI! Create stunning dashboards, DAX formulas, data modeling & insights. Hands-on projects for business intelligence.',
        duration: '20 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/power-bi-course',
        titleAttribute: 'Data Analytics & Visualization with Power BI Overview',
        icon: 'BarChart3',
        features: ['Power BI Analytics', 'Data Visualization Power BI', 'Power BI Mastery'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/data-analytics-&-visualization-with-power-bi.pdf',
    },
    {
        id: 22,
        title: 'Data Analytics With BI And Big Data Engineering Master Program',
        category: 'Business Intelligence',
        description: 'Master Data Analytics with BI & Big Data Engineering Master Program! Harness Power BI, Tableau, Spark, Hadoop & ETL pipelines for scalable insights. Hands-on, industry-ready.',
        duration: '155 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/bi-courses/masters-in-data-engineering',
        titleAttribute: 'Data Analytics With BI And Big Data Engineering Master Program Overview',
        icon: 'BarChart3',
        features: ['Power BI/Tableau', 'Big Data Concepts', 'Data Warehousing'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/data-analytics-with-bi-and-big-data-engineering-master-program.pdf',
    },
];

const RAW_CAREER = {
    title: "BI Career Outlook",
    description: "Explore high-growth career paths and salary expectations for BI professionals. Salary ranges are averages in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer.",
    subtitle: "Top Roles",
    paths: [
        {
            id: 1,
            role: "BI Analyst",
            trending: true,
            demandLevel: "Very High",
            experience: "0-2 Years",
            description: "The entry-point role focused on reporting, dashboard creation, and data interpretation.",
            salaryRange: "\u20b96 LPA - \u20b912 LPA",
            skills: [
                "SQL",
                "Power BI",
                "Tableau",
                "Excel"
            ],
            responsibilities: [
                "Analyze complex data sets",
                "Create interactive dashboards",
                "Generate business reports"
            ],
            opportunities: [
                "IT Services",
                "Finance",
                "E-commerce"
            ]
        },
        {
            id: 2,
            role: "BI Developer",
            trending: true,
            demandLevel: "High",
            experience: "2-5 Years",
            description: "Focuses on designing and implementing data warehouses and ETL processes.",
            salaryRange: "\u20b98 LPA - \u20b918 LPA",
            skills: [
                "Advanced SQL",
                "ETL Tools",
                "Cloud Platforms (Azure/AWS)",
                "Python"
            ],
            responsibilities: [
                "Design ETL processes",
                "Maintain data warehouses",
                "Optimize SQL queries"
            ],
            opportunities: [
                "Product Companies",
                "Consulting Firms"
            ]
        }
    ]
};

const RAW_FAQS = [
    {
        id: 1,        q: "What is Business Intelligence and why should I learn it?",
        a: "Business Intelligence (BI) is the process of transforming raw data into actionable insights for better decision-making. Learning BI opens doors to careers in reporting, dashboards and data analysis as organizations increasingly rely on data-driven strategies."
    },
    {
        id: 2,        q: "Do I need coding experience to learn Business Intelligence?",
        a: "No prior coding experience is required! Our BI course starts from the basics and gradually builds your skills. You'll learn SQL for data querying, basic Python for analytics, and powerful visualization tools like Power BI and Tableau through hands-on projects. We focus on practical skills that directly apply to real-world business scenarios."
    },
    {
        id: 3,        q: "How long does it take to complete the BI course?",
        a: "It depends on the course. The Excel, Python, Power BI and Tableau courses are 20 hours each. The Advanced Data Analytics Hero Program is 90 hours (about 4 months), and the BI and Big Data Engineering Master Program is 155 hours (about 5.5 months)."
    },
    {
        id: 4,        q: "What certifications will I receive after completing the course?",
        a: "You receive a CDPL certificate when you complete the course. The syllabus also covers the skills tested in the Microsoft PL-300 (Power BI Data Analyst) and Tableau Desktop Specialist exams. You register for and take those exams yourself."
    },
    {
        id: 5,        q: "What is the average salary for BI professionals in India?",
        a: "Entry-level BI Analysts earn ₹6-12 LPA, BI Developers earn ₹8-15 LPA, and Analytics Managers can earn ₹15-25 LPA. Salary ranges are averages in India as reported on job and hiring platforms. Actual offers depend on your experience, skills and the employer."
    },
    {
        id: 6,        q: "What kind of job support do you provide after course completion?",
        a: "We offer comprehensive career support including resume building, portfolio creation, mock interviews with industry experts, and direct referrals to our hiring partner network. Our placement team helps you prepare and apply. Results depend on your projects and interviews."
    },
    {
        id: 7,        q: "What is the batch size and learning format?",
        a: "Batches have up to 25 students. All sessions are live and interactive, and mentors answer doubts during working hours."
    },
    {
        id: 8,        q: "What tools and technologies will I master in this course?",
        a: "You use Excel with Power Query, MySQL, Power BI with DAX, Tableau, and Python with pandas, NumPy, Matplotlib and Seaborn. The Master Program adds Hadoop, Apache Spark and Databricks."
    }
];

export const biHub: CategoryHubContent = {
  category: "bi",
  sourceName: "Business Intelligence Course Category Page",

  seo: {
    title: "Business Intelligence & Data Analytics Courses",
    description:
      "Compare 6 business intelligence courses, 20 to 155 hours: Excel, SQL, Power BI, Tableau, Python and big data. Live online or at Mira Road, Mumbai.",
    keywords: ["business intelligence course", "power bi training", "tableau course", "data visualization", "data analysis"],
    image: "/og-images/courses-bi-courses-og.webp",
  },

  heroImage: {
    src: "/events/the-application-of-power-bi-at-vidyavardhinis-college-of-engineering-and-technology/the-application-of-power-bi-at-vidyavardhinis.jpg",
    alt: "CDPL session on Power BI at Vidyavardhini’s College of Engineering and Technology",
  },
  hero: {
    breadcrumb: "Business Intelligence",
    badges: [
      { icon: "sparkles", text: "India's comprehensive Business Intelligence Training Institute" },
      { icon: "users", text: "{studentsPlaced} Students Placed" },
      { icon: "star", text: "{rating} Student Rating" },
      { icon: "award", text: "Industry-Led Expert Mentors" },
    ],
    h1: "Master [[Business Intelligence]] & Data Analytics - Turn data into actionable insights",
    note: {
      text: "Looking for a classroom batch in Mumbai? View the",
      link: { label: "Business Intelligence Course in Mumbai", href: "/business-intelligence-course-in-mumbai" },
    },
    subtitle:
      "Industry-focused training in Business Intelligence with hands-on projects using SQL, Power BI, Tableau, Python (Pandas), and ETL workflows. Learn data modeling, KPI design, dashboarding, storytelling with data, and best practices for data governance. Build a BI portfolio and get placement support for BI Analyst, Data Analyst, and Analytics Engineer roles.",
    ctas: [{ label: "Talk to Expert", kind: "expert", primary: true }],
  },

  why: {
    eyebrow: "Business Intelligence Excellence",
    heading: "Transform Data Into [[Strategic Decisions]]",
    intro:
      "Six skills from our Excel, SQL, Power BI, Tableau, Python and Big Data courses. Every point here comes straight from the course syllabus.",
    cards: [
      {
        icon: "barChart",
        title: "Advanced Data Visualization",
        description: "Build Tableau charts, maps and dashboards that business users can explore.",
        points: [
          "Treemaps, heatmaps, Gantt and bullet charts",
          "Geographic maps with custom geocoding",
          "Dashboards and Stories with filters and actions",
        ],
        tools: ["Tableau"],
        course: "/courses/bi-courses/data-analytics-with-tableau",
      },
      {
        icon: "zap",
        title: "Power BI Models & DAX",
        description: "Connect data, model it and publish reports others can use.",
        points: [
          "Star schema, relationships and cardinality",
          "DAX calculated columns and measures",
          "Publish and share reports in Power BI Service",
        ],
        tools: ["Power BI", "Power Query"],
        course: "/courses/bi-courses/power-bi-course",
      },
      {
        icon: "table",
        title: "Excel Analysis & Dashboards",
        description: "Clean data, summarise it with PivotTables and present it in dashboards.",
        points: [
          "XLOOKUP, INDEX-MATCH and nested formulas",
          "PivotTables, slicers and PivotCharts",
          "Power Query cleaning and interactive dashboards",
        ],
        tools: ["Excel", "Power Query"],
        course: "/courses/bi-courses/data-analytics-and-visualization",
      },
      {
        icon: "code",
        title: "SQL for Data Analytics",
        description: "Design MySQL databases and write the queries analysts use every day.",
        points: [
          "Joins, subqueries and window functions",
          "ER modeling and normalization",
          "Views, stored procedures and triggers",
        ],
        tools: ["MySQL"],
        course: "/courses/bi-courses/data-analytics",
      },
      {
        icon: "trendingUp",
        title: "Python Analytics & ML Basics",
        description: "Analyze and chart data in Python, then see a first machine learning model.",
        points: [
          "pandas cleaning, merging and grouping",
          "Matplotlib and Seaborn charts",
          "Logistic regression with accuracy and ROC curve",
        ],
        tools: ["Python", "Pandas", "NumPy", "Matplotlib"],
        course: "/courses/bi-courses/data-analytics-python",
      },
      {
        icon: "database",
        title: "ETL & Big Data Pipelines",
        description: "Move from analyst work to pipelines that handle data at scale.",
        points: [
          "Hadoop with HDFS and MapReduce",
          "PySpark programming on Databricks",
          "ETL/ELT pipelines built end to end",
        ],
        tools: ["Hadoop", "Spark", "Databricks", "Python"],
        course: "/courses/bi-courses/masters-in-data-engineering",
      },
    ],
    outro: "Ready to start your BI career journey?",
    ctas: [{ label: "Explore BI Courses", kind: "scroll", href: "courses" }],
  },

  courses: {
    eyebrow: "Popular Courses",
    heading: "Explore Our [[Industry-Ready]] Courses",
    intro:
      "Choose from our comprehensive range of courses designed to make you job-ready with hands-on projects and expert mentorship.",
    items: RAW_COURSES.map((c) => ({
      title: c.title,
      description: c.description,
      duration: c.duration,
      level: c.level,
      students: c.students,
      popular: c.popular,
      link: c.link,
      linkTitle: c.titleAttribute,
      features: c.features,
      syllabusLink: c.syllabusLink,
      icon: c.icon,
    })),
  },

  testimonials: {
    eyebrow: "Student Success Stories",
    heading: "Real Results From [[Real BI Professionals]]",
    intro:
      "Google reviews from CDPL learners across our courses.",
  },

  showcase: {
    eyebrow: "Capstone Projects",
    heading: "Hands-on [[BI Projects]]",
    intro:
      "Three projects from our courses, with what you analyze, the tools you use and the work you keep to show in interviews.",
    items: [
      {
        title: "Retail Banking Churn Analysis",
        meta: "BFSI · Customer retention analysis",
        description:
          "Find the transaction and engagement patterns behind retail banking customers who leave, and present retention insights.",
        deliverables: [
          "SQL analysis with CTEs and window functions",
          "High-risk customer segments and retention KPIs",
          "Interactive retention visuals for leadership",
        ],
        tools: ["MySQL", "Excel", "Power BI"],
        image: {
          src: "/images/projects/banking-churn.webp",
          alt: "Sorting financial papers with a calculator",
        },
      },
      {
        title: "Patient Care Dashboard",
        meta: "Healthcare · Dashboard design",
        description:
          "Analyze admission rates, treatment outcomes and wait times to improve a hospital network's operational efficiency.",
        deliverables: [
          "Dashboards on admissions and wait times",
          "Care bottlenecks highlighted in visuals",
          "Resource allocation guidance from the data",
        ],
        tools: ["Power BI", "DAX"],
        image: {
          src: "/images/projects/patient-care.webp",
          alt: "Stethoscope on a cloth",
        },
      },
      {
        title: "Retail Sales Performance",
        meta: "Retail · Excel analysis",
        description:
          "Evaluate sales across a retail chain's stores to find top products, regions and trends for inventory and marketing.",
        deliverables: [
          "PivotTables by product, region and store",
          "Excel charts of sales trends",
          "Conditional formatting on sales results",
        ],
        tools: ["Excel"],
        image: {
          src: "/images/projects/retail-sales.webp",
          alt: "Clothes on display in a retail store",
        },
      },
    ],
  },

  career: {
    eyebrow: "Career Opportunities",
    heading: "BI [[Career Outlook]]",
    intro: RAW_CAREER.description,
    paths: RAW_CAREER.paths.map((p) => ({
      role: p.role,
      trending: p.trending,
      demandLevel: p.demandLevel,
      experience: p.experience,
      description: p.description,
      salaryRange: p.salaryRange,
      skills: p.skills,
      responsibilities: p.responsibilities,
      opportunities: p.opportunities,
    })),
    outro: "**Ready to Launch Your BI Career?** Get personalized career guidance and placement support.",
    ctas: [
      { label: "Talk to Career Counselor", kind: "careerSession" },
      { label: "Download Career Guide", kind: "brochure" },
    ],
  },

  faq: {
    intro:
      "Everything you need to know about our Business Intelligence course, career opportunities, certifications, and how we help you succeed in the BI industry.",
    items: RAW_FAQS.map((f) => ({ question: f.q, answer: f.a })),
  },

  cta: {
    heading: "Ready to Start Your [[Data Revolution]] Career?",
    intro: "Not sure which course suits you? Talk to us before you enrol.",
    actions: [
      { label: "Talk to Expert", kind: "expert" },
    ],
    highlights: [
      { icon: "award", title: "CDPL certificate you can verify online" },
      { icon: "users", title: "Batches of up to 25 students" },
      { icon: "headphones", title: "Doubt support from mentors during working hours" },
      { icon: "code", title: "Real-world projects" },
      { icon: "message", title: "Interview preparation" },
      { icon: "briefcase", title: "Placement support" },
    ],
    footnotes: [
      { icon: "phone", text: "+91 84889 88984" },
      { icon: "mail", text: "contact@cinutedigital.com" },
      { icon: "mapPin", text: "Mumbai, Maharashtra, India" },
    ],
  },
};
