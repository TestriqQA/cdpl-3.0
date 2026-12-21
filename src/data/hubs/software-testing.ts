// Software Testing category hub (/courses/software-testing-course), rendered by
// src/components/category-hub/CategoryHubPage.tsx.
//
// This is the national category page. City wording lives on the city pages:
// the hero note is the one intended mention of Mumbai and hands Mumbai
// searchers to /software-testing-course-in-mumbai, so the two pages don't
// compete for "… in mumbai" searches.

import type { CategoryHubContent } from "@/types/category-hub";
import type { CourseCardIcon } from "@/components/courses/CourseCard";

const ST = "/courses/software-testing-course";

type RawCourse = {
  id: number;
  title: string;
  description: string;
  duration: string;
  students: string;
  level: string;
  popular: boolean;
  link: string;
  icon: CourseCardIcon;
  features: string[];
  syllabusLink?: string;
};

const RAW_COURSES: RawCourse[] = [
    // --- Software Testing Courses ---
    {
        id: 1,
        title: 'Manual Software Testing',
        description: 'Master manual testing, SDLC, STLC, and bug tracking with JIRA. Ideal for beginners starting their QA career.',
        duration: '50 Hours',
        students: '1200+',
        level: 'Beginner',
        popular: true,
        link: '/courses/software-testing-course/manual-testing-course',
        icon: 'BookOpen',
        features: ['ISTQB Foundation Prep', 'Test Case Design', 'Defect Life Cycle'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/manual-software-testing.pdf',
    },
    {
        id: 2,
        title: 'Advanced Automation Testing',
        // Second sentence ("The most industry-demanded automation course in
        // Thane.") dropped rather than trimmed: without "in Thane" it becomes
        // an unqualified superlative, which BLG-205 removes site-wide.
        description: 'Learn Selenium WebDriver with Java, TestNG, and CI/CD pipelines.',
        duration: '85 Hours',
        students: '950+',
        level: 'Intermediate',
        popular: true,
        link: '/courses/software-testing-course/automation-testing-course',
        icon: 'Code',
        features: ['Selenium WebDriver', 'CI/CD Integration (Jenkins)', 'Advanced Java Concepts'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-automation-testing.pdf',
    },
    {
        id: 3,
        title: 'API Testing using POSTMAN and RestAPIs',
        description: 'Master API testing using Postman, Rest Assured, and Groovy for robust web services validation.',
        duration: '15 Hours',
        students: '700+',
        level: 'Intermediate',
        popular: false,
        link: '/courses/software-testing-course/api-testing',
        icon: 'Zap',
        features: ['Postman & Swagger', 'Rest Assured Framework', 'JSON/XML Validation'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/api-testing-using-postman-and-restapis.pdf',
    },
    {
        id: 4,
        title: 'ETL Testing Course',
        description: 'Learn Data Warehouse testing, SQL queries, and ETL tools like Talend and Informatica. High-demand skills for QA experts.',
        duration: '100 Hours',
        students: '500+',
        level: 'Intermediate',
        popular: true,
        link: '/courses/software-testing-course/etl-testing',
        icon: 'Shield',
        features: ['Data Warehousing Concepts', 'SQL Testing', 'ETL Tools', 'ETL Testing Lifecycle & Test Planning'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/etl-testing-&-development.pdf',
    },
    {
        id: 5,
        title: 'Database Management System using MySQL',
        description: 'Master SQL for QA. Learn complex queries, database design, and backend validation techniques essential for software testers.',
        duration: '30 Hours',
        students: '500+',
        level: 'Beginner',
        popular: false,
        link: '/courses/software-testing-course/dbms-course',
        icon: 'Database',
        features: ['SQL Fundamentals', 'Database Design', 'Normalization', 'Complex Queries'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/database-management-system-using-mysql.pdf',
    },
    {
        id: 6,
        title: 'Advanced Software Testing',
        description: 'Go beyond the basics—build test strategies, manage risk, and master QA metrics for senior roles.',
        duration: '95 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/software-testing-course/advance-software-testing',
        icon: 'ChartBar',
        features: ['Test Strategy & Risk-Based Testing', 'Traceability & Coverage Techniques', 'Test Management & Metrics', 'Performance/Security Test Readiness'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-software-testing.pdf',
    },
    {
        id: 7,
        title: 'Master Program in Java Programming',
        description: 'Perfect for automation testers. Master Core Java, OOPs, Collections, and Exception handling from scratch.',
        duration: '30 Hours',
        students: 'Not specified',
        level: 'Beginner',
        popular: true,
        link: '/courses/software-testing-course/java-course',
        icon: 'Cog',
        features: [
            'Core Java Fundamentals (Variables, OOP, Collections, Exception Handling)',
            'Enterprise Java (Spring Boot, REST APIs, Hibernate/JPA)',
            'Testing & Build Tools (JUnit/Mockito, Maven/Gradle)',
            'CI/CD & Deployment (GitHub Actions, Docker, AWS Basics)',
            '50+ Hands-on Projects (E-Commerce, Banking System, etc.)',
            'Tools: IntelliJ IDEA, Git, Postman'
        ],
        syllabusLink: 'https://www.cinutedigital.com/downloads/java-programming.pdf',
    },
    {
        id: 8,
        title: 'Advanced Manual & Automation Testing — Master Program',
        description: 'Integrated program: Advanced Manual Testing + Selenium + API + JMeter + placement support.',
        duration: '180 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/software-testing-course/advance-manual-automation-testing',
        icon: 'Trophy',
        features: [
            'Risk-Based Strategy & Quality Metrics',
            'Advanced Test Design & Bug Advocacy',
            'Automation Frameworks (POM/Hybrid, API + UI)',
            'CI/CD, Parallel & Cross-Browser at Scale'
        ],
        syllabusLink: 'https://www.cinutedigital.com/downloads/advanced-manual-and-automation-testing-master-program.pdf',
    },

    // Python Programming — ADDED TO SOFTWARE TESTING (as prerequisite)
    {
        id: 9,
        title: 'Python Programming',
        description: 'Learn Python for automation scripting and AI-driven testing. Master data structures and advanced coding for QA.',
        duration: '30 Hours',
        students: '',
        level: 'Beginner',
        popular: true,
        link: '/courses/software-testing-course/python-course',
        icon: 'TrendingUp',
        features: ['Python Basics Guide', 'Advanced Python Coding', 'Learn Python Fast', 'Real-World Python Projects & Automation Mastery'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/python-programming.pdf',
    },
];

export const softwareTestingHub: CategoryHubContent = {
  category: "software-testing",
  sourceName: "Software Testing Course Category Page",

  seo: {
    title: "Software Testing Courses & Certification Programs",
    description:
      "Software Testing courses & certification programs at CDPL: master Manual & Automation Testing (Selenium, Java, API) with placement support.",
    keywords: [
      "software testing course",
      "software testing courses",
      "software testing certification",
      "manual testing course",
      "automation testing course selenium",
      "qa training with placement",
      "software testing classes",
      "certified software tester",
      "software testing course for beginners",
      "selenium training",
      "api testing course",
    ],
    image: "/og-images/courses-software-testing-course-og.png",
  },

  heroImage: {
    src: "/events/exploring-career-opportunities-as-a-software-test-engineer-a-roadmap-for-success/exploring-career-opportunities-roadmap.jpg",
    alt: "CDPL speaker presenting to students at a session on software testing careers",
  },
  hero: {
    breadcrumb: "Software Testing",
    badges: [
      { icon: "sparkles", text: "India's comprehensive Software Testing Training Institute" },
      { icon: "users", text: "{studentsPlaced} Students Placed" },
      { icon: "star", text: "{rating} Student Rating" },
      { icon: "award", text: "Industry-Led Expert Mentors" },
    ],
    h1: "[[Software Testing Courses]] & Programs at CDPL",
    note: {
      text: "Looking for our Mumbai classroom batch? View the",
      link: { label: "Software Testing Course in Mumbai", href: "/software-testing-course-in-mumbai" },
    },
    subtitle:
      "Become a Job-Ready QA Professional. Master Manual & Automation Testing (Selenium, Playwright, API) with industry-expert mentors. Placement Support, ISTQB-aligned training, and real-time projects.",
    ctas: [
      { label: "Download Brochure", kind: "brochure", primary: true },
      { label: "Watch CDPL", kind: "video", href: "https://www.youtube.com/watch?v=8kB2wESj1n8" },
    ],
    highlights: [
      "100% Live Interactive Classes",
      "90+ Real-World Testing Projects",
      "Selenium, Playwright & Automation",
      "API & Performance Testing",
      "ISTQB & Industry Certifications",
      "Job Support",
      "Flexible Batches",
      "Lifetime Access",
    ],
  },

  why: {
    eyebrow: "Software Testing & Quality Assurance",
    heading: "Expert [[Software Testing Training]]",
    intro:
      "Six skills from our Manual Testing, Automation (Selenium, Java, API) and Database courses. Every point here comes straight from the course syllabus.",
    // Points are taken from the course syllabi in src/data/courses.
    cards: [
      {
        icon: "brain",
        title: "Test Strategy & Test Design",
        description: "Learn to choose what to test and write test cases that catch real defects.",
        points: [
          "Equivalence partitioning and boundary value analysis",
          "Decision tables and state transition testing",
          "Requirements traceability matrix (RTM)",
        ],
        course: "/courses/software-testing-course/manual-testing-course",
      },
      {
        icon: "barChart",
        title: "Test Reporting & Metrics",
        description: "Log bugs clearly and show how a release is doing in numbers a team can act on.",
        points: [
          "Bug reports with severity, priority and evidence",
          "Defect density, test coverage and pass/fail rates",
          "Projects, sprints and test cases in Jira and TestRail",
        ],
        tools: ["Jira", "TestRail", "Zephyr"],
        course: "/courses/software-testing-course/manual-testing-course",
      },
      {
        icon: "database",
        title: "Test Data & Database Checks",
        description: "Use SQL to set up test data and confirm the backend saved what the screen shows.",
        points: [
          "SELECT, INSERT, UPDATE and DELETE for testing",
          "Joins that check data across tables",
          "Keys, constraints and COMMIT/ROLLBACK to keep data clean",
        ],
        tools: ["MySQL"],
        course: "/courses/software-testing-course/dbms-course",
      },
      {
        icon: "zap",
        title: "Test Automation & Frameworks",
        description: "Go from a first Selenium script to a full framework you build yourself.",
        points: [
          "Selenium WebDriver with Java or Python",
          "TestNG and PyTest, with parallel runs",
          "Page Object Model and a hybrid framework",
        ],
        tools: ["Selenium", "Java", "Python", "Git"],
        course: "/courses/software-testing-course/automation-testing-course",
      },
      {
        icon: "briefcase",
        title: "Real-World QA Projects",
        description: "Test applications from different industries and keep the work for your portfolio.",
        points: [
          "E-commerce site: registration, cart, checkout and payment",
          "Banking app: writing and running test cases",
          "Healthcare mobile app: defect reports and retesting",
        ],
        tools: ["Jira", "Postman"],
        course: "/courses/software-testing-course/manual-testing-course",
      },
      {
        icon: "award",
        title: "Certification & Interview Prep",
        description: "Prepare for the ISTQB Foundation exam and for QA interviews.",
        points: [
          "ISTQB-aligned syllabus",
          "5+ mock interviews with feedback",
          "50+ common interview questions and answers",
        ],
        course: "/courses/software-testing-course/manual-testing-course",
      },
    ],
    outro: "Ready to launch your QA career or level up as an SDET?",
    ctas: [{ label: "Explore Software Testing Courses", kind: "scroll", href: "courses" }],
  },

  courses: {
    eyebrow: "Popular Courses",
    heading: "Best [[Software Testing Courses]]",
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
      linkTitle: `View ${c.title} Course Details`,
      features: c.features,
      syllabusLink: c.syllabusLink,
      icon: c.icon,
    })),
  },

  // The old hub showed every course's full module list in tabs. That syllabus
  // lives on each course page; the hub shows the order to take them in.
  path: {
    eyebrow: "Learning Path",
    heading: "Latest [[Software Testing Course Syllabus]] 2026-27",
    intro:
      "Not sure where to start? Follow the path from QA basics to automation, or take the master program that covers all of it. Each course page has the full module-by-module syllabus.",
    stages: [
      {
        title: "Foundations",
        description:
          "Start here if you are new to QA: how software is built and tested, writing test cases and defect reports, and the SQL every tester uses to check data.",
        topics: ["SDLC & STLC", "Black-Box Test Design", "Test Plan & RTM", "Defect Tracking", "Agile & JIRA", "SQL Queries", "Database Design"],
        courses: [
          { title: "Manual Software Testing", href: `${ST}/manual-testing-course` },
          { title: "Database Management System using MySQL", href: `${ST}/dbms-course` },
        ],
      },
      {
        title: "Backend Testing",
        description:
          "Add the backend skills that set testers apart: validating APIs with Postman and checking data pipelines in ETL and data-warehouse projects.",
        topics: ["Postman", "REST APIs", "HTTP Assertions", "Environments & Data Files", "Data Warehousing", "ETL Validation with SQL", "Talend & Informatica"],
        courses: [
          { title: "API Testing using POSTMAN and RestAPIs", href: `${ST}/api-testing` },
          { title: "ETL Testing Course", href: `${ST}/etl-testing` },
        ],
      },
      {
        title: "Automation",
        description:
          "Learn a programming language, then build Selenium automation frameworks with TestNG or PyTest, page objects, reporting and CI/CD.",
        topics: ["Java or Python", "Selenium WebDriver", "TestNG / PyTest", "Page Object Model", "Hybrid Frameworks", "Reports & Logs", "CI/CD (Jenkins)"],
        courses: [
          { title: "Python Programming", href: `${ST}/python-course` },
          { title: "Master Program in Java Programming", href: `${ST}/java-course` },
          { title: "Advanced Automation Testing", href: `${ST}/automation-testing-course` },
        ],
      },
      {
        title: "Senior QA",
        description:
          "For testers moving into senior roles: test strategy, risk-based planning, coverage and the quality metrics teams report to stakeholders.",
        topics: ["Risk-Based Testing", "Test Strategy", "Traceability & Coverage", "Test Management", "QA Metrics"],
        courses: [{ title: "Advanced Software Testing", href: `${ST}/advance-software-testing` }],
      },
      {
        title: "All in One",
        description:
          "One 180-hour program that covers the whole path, from manual testing to Selenium, API, database and performance testing, with placement support.",
        topics: ["Manual Testing", "Selenium Automation", "API & Database Testing", "Performance & Security Basics", "Capstone & Interview Prep"],
        courses: [
          {
            title: "Advanced Manual & Automation Testing — Master Program",
            href: `${ST}/advance-manual-automation-testing`,
          },
        ],
      },
    ],
  },

  testimonials: {
    eyebrow: "Student Success Stories",
    heading: "Real Results From [[Software Testing Professionals]]",
    intro:
      "Join thousands of QA engineers and testers who accelerated their careers with our comprehensive Software Testing training — mastering manual & automated testing, test design, and modern QA tools.",
  },

  // Scenarios, tools, length and deliverables come from the project sections of
  // the course pages in src/data/courses. The photos are stock (Unsplash)
  showcase: {
    eyebrow: "Capstone Projects",
    heading: "Industry-Level [[Software Testing Projects]] for Portfolio",
    intro:
      "Three projects from our courses, with what you test, the tools you use and the work you keep to show in interviews.",
    items: [
      {
        title: "E-Commerce Platform Testing",
        meta: "Retail · 2–3 weeks · Intermediate",
        description:
          "Test an online store the way a customer uses it: search, cart, checkout, payments, refunds and order tracking, on web and mobile.",
        deliverables: [
          "Test cases for the full buying journey",
          "Cross-browser and responsive test results",
          "Defect reports with evidence and priority",
        ],
        tools: ["Jira", "Postman", "BrowserStack"],
        image: {
          src: "/images/projects/ecommerce-testing.webp",
          alt: "Shopper paying online with a bank card on a laptop",
        },
      },
      {
        title: "Banking Application QA",
        meta: "Finance · 3–4 weeks · Advanced",
        description:
          "Check secure logins, fund transfers, KYC and statements through both the screens and the API behind them.",
        deliverables: [
          "Risk-based test scenarios",
          "A traceability matrix linking tests to requirements",
          "API tests for login and fund transfer",
        ],
        tools: ["TestRail", "Postman", "Swagger"],
        image: {
          src: "/images/projects/banking-app-testing.webp",
          alt: "Money transfer screen in a banking app on a phone",
        },
      },
      {
        title: "Automation Framework with CI/CD Pipeline",
        meta: "Retail · Web automation",
        description:
          "Automate login, cart, payment and checkout with Selenium and TestNG, then have Jenkins run the tests for you.",
        deliverables: [
          "A Page Object Model framework in your own Git repository",
          "Cross-browser tests with API and database checks",
          "Jenkins results and test reports",
        ],
        tools: ["Selenium", "Java", "TestNG", "Jenkins"],
        image: {
          src: "/images/projects/test-automation-framework.webp",
          alt: "Code open in an editor on a laptop",
        },
      },
    ],
  },

  career: {
    eyebrow: "Career Opportunities",
    heading: "Software Testing [[Jobs & Career Roles]]",
    intro: "Launch your career in QA and software testing. Explore the roles our graduates move into after the course.",
    paths: [
      {
        role: "QA Engineer",
        trending: true,
        description: "Perform manual and automated testing to ensure software quality.",
        salaryRange: "₹4-8 LPA",
        skills: ["Manual Testing", "Automation", "Test Planning", "Bug Reporting"],
        opportunities: ["Startups", "IT Companies", "Product Companies", "Consulting Firms"],
      },
      {
        role: "Automation Test Engineer",
        trending: true,
        description: "Develop and maintain automated test suites and frameworks.",
        salaryRange: "₹5-10 LPA",
        skills: ["Selenium", "API Testing", "Framework Design", "Scripting"],
        opportunities: ["Tech Giants", "Product Companies", "Testing Services", "Startups"],
      },
      {
        role: "Performance Test Engineer",
        description: "Conduct performance and load testing to optimize applications.",
        salaryRange: "₹6-12 LPA",
        skills: ["JMeter", "LoadRunner", "Performance Analysis", "Optimization"],
        opportunities: ["Enterprise Companies", "Financial Services", "E-Commerce", "Tech Companies"],
      },
      {
        role: "QA Lead / Manager",
        description: "Lead QA teams and manage testing strategies and processes.",
        salaryRange: "₹10-18 LPA",
        skills: ["Team Management", "Test Strategy", "Process Improvement", "Leadership"],
        opportunities: ["IT Companies", "Product Companies", "Consulting Firms", "Startups"],
      },
    ],
    outro: "**Ready to Launch Your QA Career?** Get personalized career guidance and placement support.",
    ctas: [
      { label: "Talk to Career Counselor", kind: "careerSession" },
      { label: "Download Career Guide", kind: "brochure" },
      { label: "View Job Openings", kind: "link", href: "/jobs/live-jobs" },
    ],
  },

  // One list for the page and its FAQPage schema (the old page showed eight
  // questions while its schema carried a different seven).
  faq: {
    heading: "Software Testing Course [[FAQ]]",
    intro:
      "Everything you need to know about our Software Testing courses, tools you’ll learn, certification paths, and career support.",
    items: [
      {
        question: "Which software testing course should I take for placement?",
        answer:
          "CDPL offers a comprehensive software testing course with placement assistance. Our curriculum covers Manual Testing, Automation (Selenium), API Testing, and ETL testing, ensuring you are job-ready for top QA roles with industry-recognized certification.",
      },
      {
        question: "Do I need coding experience for the Software Testing course?",
        answer:
          "No prior coding experience is required. We start from the absolute basics of Manual Testing and SDLC. For Automation Testing, we teach you necessary Java and Python scripting from scratch, ensuring even non-IT students can master the tools.",
      },
      {
        question: "Is it possible to switch from a non-IT background to QA?",
        answer:
          "Absolutely! Many of our successful students come from non-IT backgrounds like sales, teaching, or admin. Our step-by-step training makes the transition smooth.",
      },
      {
        question: "What is the duration of the Software Testing course?",
        answer:
          "The duration varies from 8 to 16 weeks depending on the track you choose (Manual, Automation, or Master Program). Typical batches run for 3-4 months with weekend and weekday options available.",
      },
      {
        question: "Will I get ISTQB certification support?",
        answer:
          "Yes, our course is fully aligned with the ISTQB Foundation Level syllabus. We provide dedicated training, mock exams, and resources to help you clear the ISTQB certification on your first attempt.",
      },
      {
        question: "What is the average salary after a software testing course?",
        answer:
          "Freshers can expect a salary of ₹3.5 LPA to ₹6 LPA. For candidates with automation skills (Selenium, Playwright, API), the packages can range from ₹6 LPA to ₹12 LPA+, depending on the company and expertise.",
      },
      {
        question: "Does CDPL provide placement support?",
        answer:
          "Yes, we provide placement assistance, which includes resume building, LinkedIn optimization and interview preparation to help you move into a QA role.",
      },
      {
        question: "Is there a demo session available?",
        answer:
          "Absolutely! We encourage students to attend a free interactive demo session at one of our centers (or online) to experience our teaching style and interact with our expert mentors.",
      },
      {
        question: "What tools will I learn in this QA training?",
        answer:
          "You will master industry-standard tools like Selenium WebDriver, JUnit, TestNG, Maven, Jenkins (for CI/CD), Postman (API), JMeter (Performance), JIRA (Bug Tracking), and SQL (Database Testing).",
      },
    ],
  },

  cta: {
    heading: "Start Your [[Software Testing Career]] Today!",
    intro:
      "Join successful graduates who have launched their QA careers with our expert-led training. Placement Support & ISTQB-Aligned Curriculum.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Download Brochure", kind: "brochure" },
    ],
    highlights: [
      { icon: "award", title: "Industry-recognized certificate" },
      { icon: "infinity", title: "Lifetime access to course materials" },
      { icon: "headphones", title: "24/7 mentor support" },
      { icon: "briefcase", title: "Job placement assistance" },
      { icon: "code", title: "Real-world projects" },
      { icon: "message", title: "Interview preparation" },
    ],
    footnotes: [
      { icon: "phone", text: "+91 84889 88984" },
      { icon: "mail", text: "contact@cinutedigital.com" },
      { icon: "mapPin", text: "Mumbai, Maharashtra, India" },
    ],
  },
};
