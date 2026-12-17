import type { CourseContent } from "@/types/course-page";
import { DATA_ANALYTICS_FAQS } from "@/data/courses/bi/faqs/data-analytics";

// Content for /courses/bi-courses/data-analytics, moved from the old
// src/components/data-analytics/* sections. Kept word for word except repeated
// filler (hidden keyword lists, a visible "Keywords:" line, feature chips that
// repeat the stats, the same sentence and button on every tool / module card).
export const dataAnalyticsCourse: CourseContent = {
  slug: "data-analytics",
  courseName: "Advanced Data Analytics Hero Program",
  sourceName: "Data Analytics Course Page",

  seo: {
    title: "Data Analytics Course in Mumbai | Data Analyst Training",
    description:
      "90-hour advanced data analytics course in Mumbai: MySQL, Advanced Excel, Power BI, Tableau & Python with 6 real-time projects and placement assistance.",
    keywords: [
      "data analyst full course",
      "advanced data analytics",
      "data analytics course Mumbai",
      "data analyst course Mumbai",
      "data analytics training",
      "business intelligence course",
      "power bi and tableau course",
      "mysql and excel course",
      "master data analytics",
    ],
    image: "/og-images/courses-bi-courses-data-analytics-og.webp",
  },

  schema: {
    name: "Advanced Data Analytics Hero Program: Full Course in Mumbai",
    description:
      "Master the data analyst full course in Mumbai with 90 hours of intensive training across MySQL, Advanced Excel, Power BI, Tableau and Python, with real-time projects and job placement support.",
    duration: "P4M",
    howTo: {
      name: "How to Enroll in CDPL Advanced Data Analytics Program",
      description: "A step-by-step guide to enrolling in our 90-hour intensive Data Analytics training program.",
      steps: [
        { name: "Review Curriculum", text: "Evaluate the comprehensive MySQL, Excel, Power BI, Tableau, and Python tracks." },
        { name: "Contact Admissions", text: "Reach out to our admissions team for counseling and batch details." },
        {
          name: "Start Learning",
          text: "Master data analytics, business intelligence, and dashboarding to secure top data analyst roles.",
        },
      ],
    },
  },

  hero: {
    breadcrumb: "Advanced Data Analytics",
    layout: "centered",
    h1: "Advanced [[Data Analytics]] Hero Program: Full Course in Mumbai",
    subtitle:
      "Master the data analyst full course in Mumbai with 90 hours of intensive training. From advanced data analytics to business intelligence, we prepare you for high-impact roles with interview preparation and 6 real-time projects.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in Advanced Data Analytics course" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum", quiet: true },
    ],
    tools: ["MySQL", "Excel", "Power BI", "Tableau", "Python"],
    highlights: [
      { icon: "clock", text: "90 Hours • ~4 Months" },
      { icon: "monitor", text: "Live Online + Classroom" },
      { icon: "laptop", text: "80% hands-on labs with mentor feedback" },
      { icon: "layoutDashboard", text: "90+ Case Studies & 6 Real-time Projects" },
      { icon: "database", text: "MySQL mastery: joins, CTEs, window functions" },
      { icon: "briefcase", text: "3-Month Internship, Interviews & Placement Support" },
    ],
  },

  // Projects sits right after the curriculum on this page; the rest keeps the
  // template's default order.
  sectionOrder: [
    "program-stats",
    "curriculum",
    "projects",
    "callback",
    "tools",
    "roadmap",
    "testimonials",
    "career",
    "who-should-enroll",
    "faqs",
  ],

  stats: {
    heading: "Why Choose Our [[Advanced Data Analytics]] Hero Program?",
    intro: "Hands-on **data analytics training** in Mumbai and Thane, rated {rating} by our learners.",
    items: [
      { value: "90 Hours", label: "Comprehensive Training", note: "MySQL • Excel • Power BI • Tableau • Python" },
      { value: "80 : 20", label: "Practical : Theory", note: "Projects • Labs • Code Reviews" },
      { value: "14+", label: "Years Expertise", note: "Mentor-led • Industry-Aligned" },
      { value: "100%", label: "Job Assistance", note: "Resume • Mock Interviews • Referrals" },
      { value: "1 : 1", label: "Doubt Solving", note: "Live Support • Code Walkthroughs" },
      { value: "AAA", label: "Global Certification", note: "Verifiable • Resume-Ready" },
    ],
    footnote: "*Outcomes vary by prior experience, pace, and project depth.",
  },

  curriculum: {
    variant: "tracks",
    heading: "5-Track Core Curriculum",
    intro:
      "Master the complete Data & Business Analytics stack (MySQL, Advanced Excel, Power BI, Tableau, and Python Libraries) through 80% hands-on labs and real-world projects.",
    modules: [
      {
        badge: "10 Modules • Completion Certificate",
        title: "Database Management System using MySQL",
        summary:
          "Master relational database design, complex SQL queries, joins, subqueries, window functions, CTEs, and query optimization using MySQL.",
        topics: [],
        submodules: [
          {
            title: "Introduction to DBMS & MySQL",
            description:
              "Understanding DBMS (Relational, NoSQL, Hierarchical), data models, schemas & data independence; MySQL overview, history, features & modern use cases.",
          },
          {
            title: "Getting Started with MySQL",
            description:
              "MySQL Server & Workbench installation, user accounts & security setup, Command Line Interface (CLI) basics, MySQL Workbench GUI.",
          },
          {
            title: "Database Design and Modeling",
            description:
              "ER modeling & relational schema conversion, Normalization (1NF–BCNF) & denormalization trade-offs, table creation (data types, keys, constraints), single/composite indexing basics.",
          },
          {
            title: "SQL Basics and Essential Clauses",
            description:
              "SELECT, WHERE, logical operators (AND, OR, NOT), IN, BETWEEN, LIKE, IS NULL, ORDER BY, LIMIT, OFFSET, INSERT/UPDATE/DELETE, transactions (COMMIT, ROLLBACK), arithmetic & concatenation.",
          },
          {
            title: "Advanced SQL",
            description:
              "Joins (INNER, LEFT, SELF, CROSS, USING, NATURAL JOIN), Scalar & Correlated Subqueries, UNION/UNION ALL, GROUP BY, HAVING, SUM/AVG, Window Functions (ROW_NUMBER, RANK, DENSE_RANK with OVER, running totals & moving averages).",
          },
          {
            title: "Database Administration",
            description:
              "User accounts & privileges, analytical security best practices, EXPLAIN & indexing strategies (B-tree, hash, full-text), mysqldump backups & recovery, server parameter tuning & slow query logs.",
          },
          {
            title: "SQL Advanced Features",
            description:
              "DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), TCL (COMMIT, ROLLBACK, SAVEPOINT), DCL (GRANT, REVOKE).",
          },
          {
            title: "SQL Objects",
            description:
              "Views, Stored Procedures, User-Defined Functions (UDFs) & Triggers, Common Table Expressions (CTEs) & Temporary Tables.",
          },
          {
            title: "Real-World Applications",
            description:
              "Sales & finance database case studies, designing and optimizing a business-scenario capstone database.",
          },
          {
            title: "Assessment and Certification",
            description: "Practical & theoretical final assessment test and MySQL certification.",
          },
        ],
      },
      {
        badge: "13 Modules • Completion Certificate",
        title: "Advanced Excel for Data Analytics & Visualization",
        summary:
          "Go from core spreadsheet operations to XLOOKUP, nested formulas, PivotTables, Power Query ETL, forecasting, and executive Excel dashboards.",
        topics: [],
        submodules: [
          {
            title: "Introduction to Excel",
            description:
              "Excel interface, ribbons & shortcuts, workbook/worksheet navigation, creating/saving files, predictive entry features.",
          },
          {
            title: "Data Handling in Excel",
            description:
              "Data types (Text, Numbers, Dates), data entry/modification, AutoFit, removing duplicates, handling null/missing values, Auto Fill & Flash Fill, Freeze Panes, Text-to-Columns.",
          },
          {
            title: "Essential Excel Functions",
            description:
              "Formulas vs. functions, arithmetic & logical ops, SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, COUNTIF, COUNTIFS, IF/AND/OR/NOT, nested IF, Text functions (CONCAT, TEXTJOIN, LEFT, RIGHT, MID, LEN, TRIM, SUBSTITUTE, FIND, SEARCH), Date/Time (DATE, TODAY, NOW, DAY, MONTH, YEAR, DATEDIF).",
          },
          {
            title: "Data Manipulation Techniques",
            description:
              "Basic & custom sorting, filtering, conditional formatting & custom rules, data validation & drop-down lists.",
          },
          {
            title: "Data Visualization in Excel",
            description:
              "Column, Bar, Line, Pie, Scatter, Bubble & Combo charts; data labels, legends, titles & Sparklines.",
          },
          {
            title: "Working with PivotTables and PivotCharts",
            description:
              "Creating & modifying PivotTables, rows/columns/filters/values, grouping data, calculated fields & items, Slicers, Timelines, integrating PivotCharts.",
          },
          {
            title: "Data Analysis Tools in Excel",
            description:
              "Descriptive statistics via Data Analysis ToolPak (Mean, Median, Mode, Std Dev), linear regression & trendlines, Forecast Sheets for predictions.",
          },
          {
            title: "Advanced Formulas and Functions",
            description:
              "VLOOKUP, HLOOKUP, XLOOKUP, INDEX & MATCH, combining nested functions, error handling with IFERROR and IFNA.",
          },
          {
            title: "Advanced Data Handling using Power Query",
            description: "Introduction to Power Query & Power Pivot, importing, transforming & cleaning data.",
          },
          {
            title: "Dashboarding and Reporting",
            description: "Creating interactive dashboards, formatting chart elements & layout design.",
          },
          {
            title: "Real-World Applications and Projects",
            description:
              "End-to-end Excel project (cleaning to dashboarding), data storytelling for effective communication.",
          },
          {
            title: "Excel Tips, Tricks, and Best Practices",
            description:
              "Advanced keyboard shortcuts, Quick Access Toolbar, workbook readability, avoiding common formula errors.",
          },
          {
            title: "Hands-On Projects",
            description:
              "Sales Performance Analysis, Financial Data Visualization, Customer Insights Dashboard & Domain Applications (Finance, Sales, Inventory).",
          },
        ],
      },
      {
        badge: "10 Modules • Completion Certificate",
        title: "Data Analytics & Visualization with Power BI",
        summary:
          "Connect multi-source data, clean via Power Query, build Star Schema data models, write DAX measures, and publish interactive Power BI Service dashboards.",
        topics: [],
        submodules: [
          {
            title: "Introduction to BI Concepts and Power BI",
            description:
              "Business Intelligence fundamentals, BI lifecycle, Power BI Desktop vs. Power BI Service vs. Mobile.",
          },
          {
            title: "Setting Up Power BI",
            description:
              "Installation & setup, interface overview, connecting to CSV, Excel, Folder, XML & Databases, Load vs. Transform Data.",
          },
          {
            title: "Data Transformation using Power Query Editor",
            description:
              "Data cleaning, profiling, merging & appending queries, shaping datasets for modeling.",
          },
          {
            title: "Data Modeling in Power BI",
            description:
              "Building relational data models, Fact & Dimension tables, relationships & cardinality.",
          },
          {
            title: "Data Visualization Basics",
            description: "Core charts, formatting, KPI cards, slicers & interactive filtering.",
          },
          {
            title: "DAX (Data Analysis Expressions)",
            description:
              "Calculated columns vs. measures, core DAX functions, CALCULATE, FILTER, time intelligence & business KPIs.",
          },
          {
            title: "Advanced Visualization Techniques",
            description:
              "Custom visuals, drill-throughs, bookmarks, tooltips & conditional formatting.",
          },
          {
            title: "Dashboards and Reports",
            description:
              "Designing multi-page reports, publishing to Power BI Service, sharing & dashboard configuration.",
          },
          {
            title: "Case Studies and Real-World Applications",
            description: "Domain-driven BI reporting scenarios & optimization.",
          },
          {
            title: "Hands-On Projects",
            description: "End-to-end interactive Power BI business dashboard projects.",
          },
        ],
      },
      {
        badge: "12 Modules • Completion Certificate",
        title: "Data Analytics & Visualization with Tableau",
        summary:
          "Build interactive visual analytics, geospatial maps, calculated fields, table calculations, parameters, and executive Stories in Tableau.",
        topics: [],
        submodules: [
          {
            title: "Introduction to BI Concepts and Tableau",
            description: "What is Tableau, why Tableau, Tableau Product Suite overview.",
          },
          {
            title: "Setting Up Tableau",
            description:
              "Installing Tableau Desktop/Public, interface overview, connecting to data sources, saving & exporting workbooks.",
          },
          {
            title: "Data Integration Techniques",
            description: "Relationships in Tableau, Joins (types & use cases), Unions for merging data.",
          },
          {
            title: "Data Categorization and Management",
            description:
              "Logical vs. physical layers, Dimensions vs. Measures, Discrete vs. Continuous fields, String/Numeric/Date/Boolean data types.",
          },
          {
            title: "Creating Fundamental Charts",
            description: "Bar charts, Line charts, Scatter plots & foundational visual analysis.",
          },
          {
            title: "Enhancing Visualizations",
            description:
              "Marks Card customization (colors, shapes, sizes), labels, tooltips & interactive highlighting.",
          },
          {
            title: "Advanced Visualization Techniques",
            description:
              "Specialized charts (Treemaps, Heatmaps, Gantt, Bullet charts), Dual-Axis & combined charts, Geospatial & Density Maps with custom geocoding.",
          },
          {
            title: "Organizing and Filtering Data",
            description: "Grouping, manual & field-based sorting, Context & Dimension filters.",
          },
          {
            title: "Advanced Data Analysis",
            description:
              "Calculated fields (Logical, String, Date), Table Calculations (running totals, percentages), Analytics Tools (Reference lines, Forecasting, Clustering, Trend analysis), Sets & Custom Parameters.",
          },
          {
            title: "Building Dashboards and Stories",
            description:
              "Dashboard layout best practices, Filter Actions & interactivity, Storytelling with Tableau Stories & narrative captions.",
          },
          {
            title: "Hands-On Projects",
            description:
              "Sales Performance Analysis, Financial Data Visualization, Customer Insights Dashboard.",
          },
          {
            title: "Assessment and Certification",
            description: "Practical & theoretical final test and Tableau certification.",
          },
        ],
      },
      {
        badge: "7 Modules • Completion Certificate",
        title: "Advanced Data Analytics with Python Libraries",
        summary:
          "Automate data cleaning, Exploratory Data Analysis (EDA), and statistical visualization using Python, Pandas, Matplotlib, Seaborn, and NumPy.",
        topics: [],
        submodules: [
          {
            title: "Python Fundamentals",
            description:
              "Python programming overview, syntax, variables, data types, conditionals, loops, functions, modules & script execution.",
          },
          {
            title: "Introduction to Python Visualization & Environment Setup",
            description:
              "Overview of Python visualization libraries, installing Python & Jupyter Notebook on Windows, macOS & Linux.",
          },
          {
            title: "Machine Learning Basics",
            description:
              "What is ML & why it matters, supervised vs. unsupervised learning, simple classification demo (Logistic Regression), accuracy & ROC curve overview.",
          },
          {
            title: "Data Analysis with Pandas",
            description:
              "DataFrames & Series, CSV/Excel/JSON I/O, missing & duplicate handling, filtering/sorting/ranking, type conversion & pivot tables, EDA, correlation & covariance, merging/joining, grouping & multi-indexing, Cancer Data Analysis Case Study & Projects.",
          },
          {
            title: "Data Visualization with Matplotlib",
            description:
              "Setup, basic plotting, titles/labels/legends/annotations, date/time formatting, subplots, histograms/box plots/heatmaps/3D plots, DataFrame plotting, simple animations & widgets, HR Data & Real-Time Monitoring Projects.",
          },
          {
            title: "Advanced Visualization with Seaborn",
            description:
              "Themes & palettes, line/bar/hist/scatter, distribution visuals (hist, KDE, rug), pair & joint plots, categorical plots (strip, box, violin, swarm), heatmaps, clustermaps, FacetGrids, Titanic Survival & Financial Visualization Projects.",
          },
          {
            title: "Scientific Computing with NumPy",
            description:
              "Arrays vs. lists, 1D/2D/nD arrays, np.random, indexing/slicing, reshaping/broadcasting, boolean & fancy indexing, np.where(), exponents/logarithms, linear algebra (dot product, matrix multiplication), Patient Survival & Cancer Statistics Projects.",
          },
        ],
      },
    ],
    moduleNote:
      "Outcomes: 90+ case studies, hands-on labs, assessment checklists, and real-world domain projects.",
    ctas: [
      { label: "Download Detailed Syllabus (PDF)", kind: "syllabus" },
      { label: "Apply Now", kind: "enroll" },
    ],
  },

  tools: {
    heading: "Tools & Technologies Mastered in This Data Analytics Course",
    intro:
      "Master the exact 5-tool industry stack used by top Data Analysts and BI Developers, from database querying and spreadsheets to executive dashboards and Python EDA.",
    items: [
      { name: "MySQL", logo: "/techstack_logos/mysql-logo.svg", description: "Database Design & Analytical SQL" },
      { name: "Microsoft Excel", logo: "/techstack_logos/excel-logo.svg", description: "Formulas, PivotTables & Power Query" },
      { name: "Power BI", logo: "/techstack_logos/power-bi-logo.svg", description: "Data Modeling, DAX & Dashboards" },
      { name: "Tableau", logo: "/techstack_logos/tableau-logo.svg", description: "Visual Analytics, Maps & Stories" },
      { name: "Python", logo: "/techstack_logos/python-logo.svg", description: "Data Scripting & Automation" },
      { name: "Pandas", logo: "/techstack_logos/pandas-logo.svg", description: "DataFrames, Cleaning & EDA" },
      { name: "NumPy", logo: "/techstack_logos/numpy-logo.svg", description: "Arrays & Numerical Computing" },
      { name: "Matplotlib & Seaborn", logo: "/techstack_logos/matplotlib-logo.svg", description: "Statistical & Exploratory Plots" },
    ],
  },

  roadmap: {
    layout: "vertical",
    heading: "Your Roadmap to Becoming a Data Analyst in 4 Steps",
    intro:
      "Follow these 4 proven steps to move from beginner to job-ready Data Analyst with a multi-tool portfolio recruiters trust.",
    steps: [
      {
        title: "Complete the 90-Hour Analytics Hero Program",
        badge: "Job-Ready Foundations",
        description:
          "Master MySQL, Advanced Excel & Power Query, Power BI (DAX), Tableau, and Python libraries (Pandas, NumPy, Matplotlib, Seaborn) with 80% hands-on labs.",
      },
      {
        title: "Build 6 Real-Time Domain Projects",
        badge: "Multi-Tool Portfolio",
        description:
          "Ship real-world projects across BFSI, Media, HR, Healthcare, Transport, and Marketing, with interactive Tableau/Power BI dashboards and Python notebooks.",
      },
      {
        title: "Practical Internship & Mock Drills",
        badge: "Internship & Interview Readiness",
        description:
          "Gain real-world exposure with CDPL’s 3-month paid internship and placement track, plus resume/LinkedIn revamp, SQL drills, and BI scenario mock interviews.",
      },
      {
        title: "Apply & Land an Analytics Role",
        badge: "Offer & Onboarding",
        description:
          "Target roles: Data Analyst, Business Analyst, BI Developer, MIS/Reporting Analyst (₹6–14 LPA depending on experience, location & skills).",
      },
    ],
  },

  projects: {
    imageSlots: true,
    heading: "Real-Time Industry Projects & Capstones",
    intro:
      "Apply MySQL, Excel, Power BI, Tableau, and Python to solve real business challenges across BFSI, Media, HR, Healthcare, Marketing, and Transport.",
    items: [
      {
        icon: "users",
        title: "Customer Churn Analysis in Retail Banking",
        image: { src: "/images/projects/placeholder.svg", alt: "Customer Churn Analysis in Retail Banking preview" },
        meta: "BFSI",
        description:
          "Spot the transaction and engagement patterns behind retail banking customers who leave.",
        tags: ["MySQL", "Excel", "Power BI"],
        features: [
          "Join multi-table banking records with SQL CTEs and window functions",
          "Segment high-risk customer cohorts and track retention KPIs",
          "Present retention insights to leadership in interactive visuals",
        ],
      },
      {
        icon: "megaphone",
        title: "Audience Engagement Analysis for Digital Media",
        image: { src: "/images/projects/placeholder.svg", alt: "Audience Engagement Analysis for Digital Media preview" },
        meta: "Media",
        description:
          "Find what drives page views, time spent, bounce rate and shares across content categories.",
        tags: ["Excel", "MySQL", "Power BI"],
        features: [
          "Clean and merge multi-source web engagement logs in Power Query",
          "Model content performance by time, device and geography",
          "Build an interactive Power BI dashboard with DAX measures",
        ],
      },
      {
        icon: "map",
        title: "Peak Hour Traffic & Ridership Analysis",
        image: { src: "/images/projects/placeholder.svg", alt: "Peak Hour Traffic & Ridership Analysis preview" },
        meta: "Transportation",
        description:
          "Pinpoint peak hours, busy routes and seasonal trends in city bus and metro ridership.",
        tags: ["Tableau", "Python", "Pandas", "Matplotlib"],
        features: [
          "Run time-based EDA and ridership aggregation in Pandas",
          "Build route heatmaps and trend stories in Tableau",
          "Recommend fleet scheduling and capacity changes",
        ],
      },
      {
        icon: "userCheck",
        title: "Employee Attrition Trend Analysis",
        image: { src: "/images/projects/placeholder.svg", alt: "Employee Attrition Trend Analysis preview" },
        meta: "Human Resources",
        description:
          "Break down exits by department, tenure, age and role to guide HR retention plans.",
        tags: ["Excel", "MySQL", "Seaborn", "Tableau"],
        features: [
          "Query turnover metrics with SQL aggregations",
          "Build PivotTable and Power Query HR dashboards in Excel",
          "Visualise attrition distributions in Seaborn and Tableau",
        ],
      },
      {
        icon: "activity",
        title: "Hospital Resource Utilization & Patient Analysis",
        image: { src: "/images/projects/placeholder.svg", alt: "Hospital Resource Utilization & Patient Analysis preview" },
        meta: "Healthcare",
        description:
          "Track bed, ventilator and staff-shift usage to spot peak demand and idle capacity.",
        tags: ["Python", "Pandas", "NumPy", "Seaborn"],
        features: [
          "Clean clinical utilisation datasets with Pandas and NumPy",
          "Analyse patient survival and resource correlations",
          "Recommend resource allocation with statistical plots",
        ],
      },
      {
        icon: "percent",
        title: "Marketing Campaign Performance & ROI Analysis",
        image: { src: "/images/projects/placeholder.svg", alt: "Marketing Campaign Performance & ROI Analysis preview" },
        meta: "Sales & Marketing",
        description:
          "Compare email, social and ad campaigns on CTR, conversion rate and CPA to find the best ROI.",
        tags: ["Excel", "Power BI", "MySQL"],
        features: [
          "Consolidate multi-channel campaign spend and conversion tables",
          "Calculate CPA, CTR and ROI with DAX and XLOOKUP",
          "Design a marketing performance scorecard for leadership",
        ],
      },
    ],
  },

  callback: {
    heading: "Have Questions? Get a Callback",
    intro: "Share your number and our team will walk you through the program.",
    points: [
      { icon: "calendar", text: "Fees and the next batch date" },
      { icon: "compass", text: "Whether the program fits your background" },
      { icon: "briefcase", text: "How the internship and placement support work" },
    ],
  },

  testimonials: {
    heading: "What Our [[Students Say]]",
    intro:
      "Real feedback from graduates of our **Advanced Data Analytics** program.",
  },

  career: {
    heading: "Placement Partners & Career Opportunities in Mumbai",
    intro:
      "Careers across data analytics, business intelligence, data engineering lite, and strategic decision-making.",
    rolesTitle: "Target Roles",
    roles: ["Data Analyst", "Business Analyst", "BI Developer", "MIS / Reporting Analyst", "Analytics Engineer"],
    companiesTitle: "Companies Hiring Data Analytics Professionals",
    companies: ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture", "Capgemini", "HCLTech", "IBM"],
    ctas: [
      {
        label: "Apply for Placement Assistance",
        kind: "careerSession",
        ariaLabel: "Apply for placement assistance in analytics roles",
      },
    ],
  },

  audience: {
    heading: "Is This Data Analyst Full Course Right for You?",
    intro:
      "Whether you’re starting out or leveling up, this Advanced Data Analytics program turns Python, SQL, BI, and ML fundamentals into measurable career outcomes-portfolio projects, practical tooling, and interview-ready confidence.",
    items: [
      {
        icon: "graduationCap",
        title: "Students & Fresh Graduates",
        description:
          "Start your analytics journey from zero: learn Python/SQL, BI dashboards, and decision-making with real datasets.",
        points: ["No prior experience required", "Guided projects + mentor feedback"],
      },
      {
        icon: "briefcase",
        title: "Working Professionals",
        description:
          "Upskill to data-driven roles in product, finance, marketing, or operations using BI, analytics, and automation.",
        points: ["Industry case studies", "Pandas • Power BI • SQL"],
      },
      {
        icon: "barChart",
        title: "Business Analysts",
        description:
          "Level up from reports to insights: model KPIs, build interactive dashboards, and run experiments that move metrics.",
        points: ["Storytelling with data", "A/B testing & forecasting basics"],
      },
      {
        icon: "repeat",
        title: "Career Switchers",
        description:
          "Transition into high-demand analytics roles with a portfolio that proves hands-on skills and business impact.",
        points: ["Interview prep + ATS resume", "Placement assistance"],
      },
    ],
    ctas: [{ label: "Enroll Now", kind: "enroll" }],
  },

  faq: {
    heading: "Frequently Asked Questions About the Data Analytics Course",
    intro:
      "Everything you need to know about our **Advanced Data Analytics** program: curriculum, tools, projects, and **career support**.",
    items: DATA_ANALYTICS_FAQS,
  },

  cta: {
    heading: "Ready to Master [[Advanced Data Analytics?]]",
    intro:
      "Join the **Hero Program** for hands-on **Power BI**, **Tableau**, **SQL**, and **Python** training with **placement assistance**.",
    actions: [
      { label: "Call: +91 78883 83788", kind: "tel", ariaLabel: "Call admissions at +91 78883 83788" },
      { label: "Email Us", kind: "mailto", ariaLabel: "Email admissions at contact@cinutedigital.com" },
      { label: "Download Syllabus", kind: "syllabus", ariaLabel: "Download the Advanced Data Analytics syllabus" },
    ],
    highlights: [
      { icon: "award", title: "International Certification", description: "QR-verifiable" },
      { icon: "briefcase", title: "End-to-End Placement Support", description: "Resume • Mock Interviews" },
      { icon: "trophy", title: "Job-Ready Portfolio", description: "Dashboards & Notebooks" },
    ],
  },
};
