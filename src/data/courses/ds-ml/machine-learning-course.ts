import type { CourseContent } from "@/types/course-page";
import { MACHINE_LEARNING_FAQS } from "@/data/courses/ds-ml/faqs/machine-learning-course";

// Content for /courses/ds-ml-courses/machine-learning-course, moved from the
// old src/components/machine-learning-course/* sections. Kept word for word
// except repeated filler (hidden keyword strings, a per-module "Outcomes"
// line now shown once, repeated card footers, badge rows that repeat the
// hero badges or the stats), which a cleanup pass removed.
export const machineLearningCourse: CourseContent = {
  slug: "machine-learning-course",
  courseName: "Machine Learning and Data Science with Python",
  sourceName: "Machine Learning Course Page",

  seo: {
    title: "Machine Learning & Data Science with Python | CDPL",
    description:
      "95-hour Hero Program in machine learning & data science with Python: supervised & unsupervised ML, hands-on projects and placement assistance in Mumbai.",
    keywords: [
      "machine learning course mumbai",
      "data science with python",
      "python data science training",
      "ml hero program",
      "data scientist jobs mumbai",
      "artificial intelligence course",
      "deep learning training",
    ],
    image: "/og-images/courses-ds-ml-courses-machine-learning-course-og.webp",
  },

  schema: {
    name: "Machine Learning & Data Science with Python Hero Program",
    description:
      "95-Hour Hero Program in Machine Learning and Data Science with Python. Hands-on projects, job assistance, global certificates.",
    duration: "P3M",
    howTo: {
      name: "How to Enroll in CDPL Machine Learning Hero Program",
      description: "A step-by-step guide to enrolling in our specialized Machine Learning and Data Science program.",
      steps: [
        {
          name: "Review Curriculum",
          text: "Evaluate the comprehensive Python, Pandas, Statistics, and scikit-learn modules.",
        },
        { name: "Contact Admissions", text: "Reach out to our admissions team for counseling and batch details." },
        {
          name: "Start Learning",
          text: "Master the Python Data Science and Machine Learning stack with strong placement support!",
        },
      ],
    },
  },

  hero: {
    breadcrumb: "ML & DS with Python",
    badges: [
      { icon: "globe2", text: "Live Online + Classroom" },
      { icon: "clock", text: "95 Hours • ~3 Months" },
      { icon: "award", text: "4 Certificates" },
      { icon: "code", text: "Project-based" },
      { icon: "briefcase", text: "Placement Support" },
      { icon: "star", text: "Mumbai’s Premium Training Institute" },
    ],
    // A 95-hour Hero Program, not a master program.
    h1: "[[Machine Learning]] and [[Data Science]] with [[Python]]: 95-Hour Hero Program",
    note: { text: "Not sure this is the right fit? Compare every", link: { label: "data science course", href: "/courses/ds-ml-courses" } },
    subtitle:
      "Become industry-ready with **Python**, **NumPy**, **Pandas**, **Data Visualization**, **Statistics**, and **scikit-learn** model building. Build portfolio projects and earn **4 QR-verified certificates**.",
    description:
      "Curriculum includes EDA best practices, statistical testing, train/validation workflows, metrics, feature engineering, cross-validation, and hyperparameter tuning.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in ML & DS course" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum" },
    ],
    highlights: [
      "80% practical labs with mentor feedback",
      "Supervised/unsupervised ML with scikit-learn",
      "Portfolio projects with docs & GitHub",
      "4 certificates: Python, Data Viz, Statistics & ML",
    ],
  },

  // Projects follows the curriculum, then tools and roadmap; hiring companies
  // come before testimonials on this page.
  sectionOrder: [
    "program-stats",
    "why-master-program",
    "curriculum",
    "projects",
    "tools",
    "roadmap",
    "career",
    "testimonials",
    "who-should-enroll",
    "faqs",
  ],

  stats: {
    heading: "Why Invest in [[Machine Learning]] & [[Data Science]]?",
    intro: "Data is the new oil, and Python is the engine powering AI, analytics, and automation across industries.",
    items: [
      { value: "25%", label: "Market growth (2020–2030)" },
      { value: "1,01,000+", label: "Job Vacancies in India" },
      { value: "9 LPA", label: "Data Science freshers’ average salary" },
      { value: "75%", label: "Job Satisfaction" },
      { value: "32%", label: "India’s share in the global market" },
    ],
    footnote:
      "*Figures are sourced from the program brochure and are indicative; they may vary by role, skills, and location.",
    outro:
      "Growing adoption across **FinTech, Healthcare, Retail, and SaaS** is accelerating demand for **Python-first ML engineers, data analysts, and data scientists**.",
  },

  why: {
    heading: "Advanced Data Science: [[A Complete Overview]]",
    intro:
      "A mentor-led, job-ready journey through Python, Data Visualization, Statistics & Probability, and Machine Learning, built around hands-on labs and real portfolio projects.",
    points: [
      { icon: "clock", text: "95 Hours" },
      { icon: "award", text: "4 Certificates" },
      { icon: "code", text: "Hands-on Projects" },
      { icon: "check", text: "No Prerequisites" },
      { icon: "briefcase", text: "Job-Ready" },
    ],
    cards: [
      { icon: "briefcase", title: "Career Paths", description: "Data Analyst • ML Engineer • Data Scientist" },
      { icon: "wrench", title: "Toolchain", description: "Python • NumPy • Pandas • scikit-learn" },
      { icon: "package", title: "Deliverables", description: "5+ portfolio projects with docs & demos" },
    ],
    extras: [
      {
        kind: "text",
        text: "This **Hero Program** blends theory with practice so you can confidently analyze data, build models, and ship real demos. You’ll learn to structure datasets, visualize insights, apply **statistical reasoning**, and implement **machine learning algorithms** in **Python**. Each module ends with a guided mini-project and code review to ensure you’re **job-ready** for data-driven roles.",
      },
      {
        kind: "list",
        title: "What You’ll Learn",
        items: [
          "Python foundations → EDA → feature engineering",
          "Visualizations with Matplotlib & Seaborn",
          "Statistics & Probability for inference and hypothesis testing",
          "ML with scikit-learn: supervised & unsupervised",
          "Model evaluation, metrics, and fair comparison",
          "Cross-validation & hyperparameter tuning",
        ],
      },
    ],
    outro:
      "Includes mentor guidance, interview prep, resume & LinkedIn polishing, and **placement assistance** for relevant roles. Outcomes depend on practice, project quality, and interview performance.",
  },

  curriculum: {
    variant: "tracks",
    eyebrow: "34 Modules • 95 Hours",
    heading: "4-Track Core [[Curriculum]]",
    intro:
      "An industry-aligned, 4-certificate journey taking you from Python fundamentals and data visualization to statistical testing and Machine Learning.",
    modules: [
      {
        badge: "12 Modules • Completion Certificate",
        title: "Python Programming",
        summary:
          "Build rock-solid coding foundations in Python and Jupyter Notebook, from syntax and core data structures to functions, file handling, and OOP.",
        topics: [],
        submodules: [
          {
            title: "Introduction to Python",
            description:
              "What is Python, history, why use Python, installing Jupyter Notebooks, running code & basic Jupyter commands.",
          },
          {
            title: "Basics of Python",
            description:
              "Variables & naming rules, data types, type conversion, operators, input/print functions, basic string manipulation.",
          },
          {
            title: "Conditional Statements",
            description:
              "if, else, elif clauses, nested conditionals, logical operators in conditions, real-world decision scenarios.",
          },
          {
            title: "Lists",
            description:
              "Creating lists, indexing & slicing, modifying (append, extend, insert, remove, pop, del), list methods (sort, reverse, count, index).",
          },
          {
            title: "Tuples",
            description:
              "Creating tuples, indexing & slicing, immutability properties, unpacking tuples.",
          },
          {
            title: "Sets",
            description:
              "Creating sets, set operations (union, intersection, difference, symmetric difference), adding/removing elements, membership checks.",
          },
          {
            title: "Dictionaries",
            description:
              "Creating dictionaries, accessing values (get()), adding/updating/removing key-value pairs, methods (keys(), values(), items()).",
          },
          {
            title: "Loops",
            description:
              "for loops, while loops, break, continue, pass statements, combining loops with conditionals.",
          },
          {
            title: "Functions and Recursions",
            description:
              "Defining functions (def, parameters, return), positional/keyword/default arguments, local & global scope, recursive functions (base & recursive cases), built-in & custom exception handling.",
          },
          {
            title: "File I/O",
            description:
              "Opening/closing files, reading & writing files, handling file-related exceptions, working with file paths.",
          },
          {
            title: "Object-Oriented Programming (OOPs)",
            description:
              "Classes & objects, instance vs. class variables/methods, single & multiple inheritance, polymorphism, method overriding, encapsulation (private/protected members), property decorators.",
          },
          {
            title: "Libraries & Modules",
            description:
              "Standard library modules, importing modules, creating custom modules, Python packages.",
          },
        ],
      },
      {
        badge: "7 Modules • Completion Certificate",
        title: "Advanced Data Analytics with Python Libraries",
        summary:
          "Master scientific computing, data wrangling, Exploratory Data Analysis (EDA), and statistical visualization using NumPy, Pandas, Matplotlib, and Seaborn.",
        topics: [],
        submodules: [
          {
            title: "Python Fundamentals",
            description:
              "Python programming overview, core syntax, variables, data types, control structures, functions & script execution.",
          },
          {
            title: "Python Visualization & Environment Setup",
            description:
              "Overview of Python visualization libraries, installing Python & Jupyter Notebook on Windows, macOS, and Linux.",
          },
          {
            title: "Machine Learning Basics (Preview)",
            description:
              "What is ML and why it matters, supervised vs. unsupervised learning, simple classification demo (Logistic Regression), overview of accuracy & ROC curve.",
          },
          {
            title: "Data Analysis with Pandas",
            description:
              "Series & DataFrames, importing/exporting (CSV, Excel, JSON), missing & duplicate data handling, filtering/sorting/ranking/renaming, type conversion & pivot tables, descriptive stats, correlation & covariance, merging/joining/concatenating, grouping & multi-indexing, **Cancer Data Analysis Case Study**.",
          },
          {
            title: "Data Visualization with Matplotlib",
            description:
              "Setup, basic plotting, titles/labels/legends/annotations, axis limits & date formatting, subplots, histograms/box plots/heatmaps/3D plots, direct DataFrame visualization, best practices, **HR Data & Real-Time Monitoring Projects**.",
          },
          {
            title: "Advanced Visualization with Seaborn",
            description:
              "Built-in themes & palettes, line/bar/histogram/scatter, distribution visuals (hist, KDE, rug), pair & joint plots, categorical plots (strip, box, violin, swarm), heatmaps, clustermaps, FacetGrids, **Titanic Survival & Financial Dataset Projects**.",
          },
          {
            title: "Scientific Computing with NumPy",
            description:
              "Arrays vs. Python lists, 1D/2D/multi-dimensional arrays, np.random, indexing/slicing/subarrays, reshaping/resizing/broadcasting, boolean & fancy indexing, np.where(), exponents/logarithms, linear algebra (dot product, matrix multiplication), **Patient Survival & Cancer Statistics Projects**.",
          },
        ],
      },
      {
        badge: "8 Modules • Completion Certificate",
        title: "Statistics & Probability",
        summary:
          "Develop the mathematical and statistical intuition behind Data Science, from probability distributions and CLT to hypothesis testing and regression.",
        topics: [],
        submodules: [
          {
            title: "Introduction to Statistics",
            description:
              "Descriptive vs. inferential statistics, population vs. sample, quantitative vs. qualitative data, scales of measurement (Nominal, Ordinal, Interval, Ratio).",
          },
          {
            title: "Descriptive Statistics",
            description:
              "Mean, Median, Mode; Range, Variance, Standard Deviation, IQR; Skewness & Kurtosis; Five-Number Summary & Boxplots; Histograms, Pie & Bar charts.",
          },
          {
            title: "Probability Basics",
            description:
              "Classical, empirical & subjective probability; Addition & Multiplication rules; Conditional Probability & Bayes’ Theorem; Independent vs. dependent events.",
          },
          {
            title: "Probability Distributions",
            description:
              "Discrete (Bernoulli, Binomial, Poisson) and Continuous (Normal, Standard Normal / Z-Score, Uniform, Exponential).",
          },
          {
            title: "Sampling & Sampling Distributions",
            description:
              "Random, Stratified, Systematic & Cluster sampling; Central Limit Theorem (CLT); Standard Error; Confidence Intervals.",
          },
          {
            title: "Hypothesis Testing",
            description:
              "Null & Alternative hypotheses, Type I & Type II errors, P-value concept, Z-test, T-test (One-sample & Two-sample), ANOVA, Chi-Square test for categorical data.",
          },
          {
            title: "Correlation & Regression",
            description:
              "Covariance vs. Correlation, Pearson & Spearman correlation, Simple Linear Regression, assumptions of linear regression, R² & Adjusted R², residual analysis.",
          },
          {
            title: "Statistics in Machine Learning",
            description:
              "Bias-Variance Tradeoff, Overfitting vs. Underfitting intuition, statistical assumptions in ML, feature selection (P-values, ANOVA), statistical interpretation of Accuracy, Precision, Recall & F1-Score.",
          },
        ],
      },
      {
        badge: "7 Modules • Completion Certificate",
        title: "Machine Learning Algorithms with Python",
        summary:
          "Implement end-to-end supervised and unsupervised Machine Learning models, validation pipelines, hyperparameter tuning, and capstone projects.",
        topics: [],
        submodules: [
          {
            title: "Introduction to Machine Learning",
            description:
              "What is ML, real-world applications, supervised vs. unsupervised learning, Python ML libraries, end-to-end ML workflow.",
          },
          {
            title: "Data Preprocessing",
            description:
              "Handling missing data (imputation, deletion), normalization & scaling (Min-Max, Standardization), encoding categorical data (One-Hot, Label encoding), train/validation/test splitting.",
          },
          {
            title: "Supervised Learning: Regression",
            description:
              "Linear Regression (assumptions, least squares), Polynomial Regression, Regularization (Ridge & Lasso).",
          },
          {
            title: "Supervised Learning: Classification",
            description:
              "Logistic Regression (binary & multiclass), K-Nearest Neighbors (KNN), Decision Trees (structure & interpretation), Random Forests (ensemble basics), Support Vector Machines (SVM margins & kernels).",
          },
          {
            title: "Model Evaluation & Validation",
            description:
              "Regression metrics (MSE, R²), Classification metrics (Accuracy, Precision, Recall, F1, ROC-AUC), Overfitting vs. Underfitting solutions, K-Fold & Stratified Cross-Validation, Hyperparameter Tuning (Grid Search & Random Search).",
          },
          {
            title: "Unsupervised Learning",
            description:
              "K-Means Clustering, Hierarchical Clustering (dendrograms & linkage), Principal Component Analysis (PCA) for dimensionality reduction, Density-Based Clustering (DBSCAN).",
          },
          {
            title: "Capstone Project & Real-World Applications",
            description:
              "Designing and implementing an end-to-end ML solution and domain case studies.",
          },
        ],
      },
    ],
    moduleNote: "Outcomes: 80+ hands-on assignments, assessment checklists, and take-home exercises for mastery.",
    ctas: [
      { label: "Download Detailed Syllabus (PDF)", kind: "syllabus" },
      { label: "Apply Now", kind: "enroll" },
    ],
  },

  tools: {
    heading: "[[Tools & Technologies]] You'll Master",
    intro:
      "Master the complete Python Data Science & Machine Learning stack, from coding and data wrangling to statistical testing and model building.",
    items: [
      { name: "Python", logo: "/techstack_logos/python-logo.svg", description: "Primary language for Data Science & ML workflows" },
      { name: "Jupyter Notebook", logo: "/techstack_logos/jupyter-logo.svg", description: "Interactive notebooks for coding, EDA & experiments" },
      { name: "NumPy", logo: "/techstack_logos/numpy-logo.svg", description: "Fast arrays, broadcasting & linear algebra" },
      { name: "Pandas", logo: "/techstack_logos/pandas-logo.svg", description: "Data cleaning, wrangling, merging & EDA" },
      { name: "Matplotlib", logo: "/techstack_logos/matplotlib-logo.svg", description: "Custom charts, subplots & visual storytelling" },
      { name: "Seaborn", logo: "/techstack_logos/seaborn-logo.png", description: "Statistical plots, heatmaps & distributions" },
      { name: "Statistics & Probability", icon: "sigma", description: "Hypothesis testing, distributions & regression" },
      { name: "Scikit-Learn", logo: "/techstack_logos/scikit-learn-logo.svg", description: "Preprocessing, ML algorithms, CV & tuning" },
    ],
    ctas: [
      {
        label: "Explore Curriculum Tracks",
        kind: "scroll",
        href: "curriculum",
        ariaLabel: "Explore the curriculum tracks that use these tools",
      },
    ],
  },

  roadmap: {
    heading: "Your [[Data Science]] Career Roadmap",
    intro:
      "Follow these **4 structured steps** to go from beginner to **job-ready Data Science & Machine Learning professional**.",
    steps: [
      {
        title: "Complete the 95-Hour Hero Program",
        badge: "Job-Ready Foundations",
        description:
          "Master Python programming, NumPy, Pandas, Matplotlib, Seaborn, Statistics & Probability, and Scikit-Learn through 80% hands-on labs.",
      },
      {
        title: "Build 5+ Real-World Projects",
        badge: "Domain Portfolio",
        description:
          "Ship end-to-end projects across Healthcare, Finance, HR, and Clustering/Classification, documented cleanly on GitHub with clear visual storytelling.",
      },
      {
        title: "Clear Capstone & Earn 4 Certificates",
        badge: "Verified Credentials",
        description:
          "Complete 80+ assignments, assessments, and your end-to-end ML Capstone to earn 4 QR-verified certificates across Python, Data Viz, Statistics, and ML.",
      },
      {
        title: "Career Prep & Land a Data Role",
        badge: "Offer & Onboarding",
        description:
          "Day-1 SWOT analysis, ATS resume optimization, LinkedIn/Naukri polishing, mock technical interviews, and placement drives for Data Analyst, Junior Data Scientist & ML roles.",
      },
    ],
    extras: [
      {
        kind: "stats",
        items: [
          { value: "~ 3 Months", label: "Program Duration", note: "95+ hours guided learning" },
          { value: "5+", label: "Real-World Projects", note: "Across Healthcare, Finance & HR" },
          { value: "4", label: "Verified Certificates", note: "Python, Data Viz, Stats & ML" },
        ],
      },
    ],
    outro: "Learn from anywhere. Your journey to a Data Science career starts here.",
    ctas: [
      {
        label: "Get Personalized Roadmap",
        kind: "careerSession",
        ariaLabel: "Get personalized Data Science roadmap guidance",
      },
    ],
  },

  projects: {
    heading: "Real-World [[Projects You’ll Build]]",
    intro:
      "Build an interview-ready portfolio across **Healthcare, Finance, HR, and Retail** using **Python, Pandas, Visualization, Statistics, and Scikit-Learn**.",
    items: [
      {
        icon: "heart",
        title: "Patient Data Analysis & Prediction System",
        meta: "Healthcare",
        description:
          "Analyze patient demographics and clinical vitals to uncover health risk factors and predict outcomes using Python.",
        features: [
          "Clean, impute, and explore clinical datasets with Pandas",
          "Run statistical tests and visualize health distributions",
          "Train & evaluate classification models (Logistic Regression, Random Forest)",
        ],
        tags: ["Python", "Pandas", "Matplotlib", "Scikit-Learn", "Statistics"],
      },
      {
        icon: "lineChart",
        title: "Financial Portfolio Optimization Model",
        meta: "Finance / BFSI",
        description:
          "Build a quantitative model using historical market data to balance risk and return through statistical and ML analysis.",
        features: [
          "Compute covariance, correlation, and return distributions with NumPy",
          "Visualize asset risk-return profiles in Seaborn",
          "Apply regression and validation metrics to evaluate portfolio models",
        ],
        tags: ["Python", "NumPy", "Seaborn", "Scikit-Learn", "Statistics"],
      },
      {
        icon: "activity",
        title: "Cancer Survival & Mortality Analysis",
        meta: "Healthcare Analytics",
        description:
          "Execute an end-to-end EDA case study analyzing patient survival rates, incidence trends, and clinical correlations.",
        features: [
          "Handle missing values, duplicates, and data type transformations",
          "Perform multi-level grouping, pivot analysis, and correlation heatmaps",
          "Create executive-ready visual dashboards from cleaned datasets",
        ],
        tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      },
      {
        icon: "users",
        title: "HR Attrition & Titanic Survival Modeling",
        meta: "HR & Predictive Analytics",
        description:
          "Uncover employee turnover drivers and survival patterns using statistical testing and supervised classification pipelines.",
        features: [
          "Visualize categorical drivers via box, violin, and FacetGrid plots",
          "Validate hypotheses using Chi-Square and T-tests",
          "Compare KNN, Decision Trees, SVM, and Random Forests via ROC-AUC",
        ],
        tags: ["Python", "Pandas", "Seaborn", "Scikit-Learn"],
      },
      {
        icon: "pieChart",
        title: "Customer Segmentation (Clustering & PCA)",
        meta: "Retail / Marketing",
        description:
          "Segment customers using unsupervised learning and dimensionality reduction to identify distinct buyer personas.",
        features: [
          "Scale behavioral features using Standardization & Min-Max scaling",
          "Compare K-Means, Hierarchical Clustering, and DBSCAN",
          "Reduce feature dimensions with PCA and visualize clusters",
        ],
        tags: ["Python", "Scikit-Learn", "NumPy", "Seaborn"],
      },
      {
        icon: "rocket",
        title: "End-to-End Machine Learning Capstone",
        meta: "Multi-Domain",
        description:
          "Design and deliver a complete ML solution from raw dataset ingestion and statistical validation to tuned model evaluation.",
        features: [
          "Build a complete preprocessing & feature encoding pipeline",
          "Prevent overfitting with K-Fold Cross-Validation & Ridge/Lasso",
          "Optimize performance using Grid Search & Random Search tuning",
        ],
        tags: ["Python", "Pandas", "Scikit-Learn", "Jupyter Notebook"],
      },
    ],
    outro:
      "These **industry-aligned data projects** reflect real metrics, clean engineering practices, and clear communication, exactly what **hiring managers** look for in **Data Analysts, ML Engineers, and Data Scientists**. Outcomes and tools may vary by dataset, domain, and role.",
  },

  testimonials: {
    heading: "What Our [[Students Say]]",
    intro: "Real outcomes from learners who completed our mentor-led Machine Learning & Data Science program.",
    outro: "{rating} · {reviews} reviews · Professional ML & Data Science Program in Mumbai",
  },

  career: {
    heading: "Top Companies Hiring [[Data Science Professionals]]",
    intro:
      "Join the ranks of Data Scientists, ML Engineers, and Analytics Professionals at India’s leading product and services companies.",
    rolesTitle: "Roles You Can Target",
    roles: ["Data Scientist", "ML Engineer", "Data Analyst", "Junior Data Scientist", "BI Analyst"],
    companiesTitle: "Top Hiring Companies",
    companies: ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture", "Capgemini", "HCLTech", "IBM"],
    companiesNote: "Roles and openings vary by location, skills, and experience.",
    ctas: [
      {
        label: "Apply for Placement Assistance",
        kind: "careerSession",
        ariaLabel: "Apply for data science roles via our placement cell",
      },
      {
        label: "Download Job-Ready Syllabus (PDF)",
        kind: "syllabus",
        ariaLabel: "Download the syllabus to see job-ready skills",
      },
    ],
  },

  audience: {
    heading: "Who Is This [[Course For]]",
    intro:
      "Whether you’re starting out or leveling up, this program turns **Python**, **Data Science**, and **Machine Learning** skills into measurable career outcomes: portfolio projects, practical tooling, and interview-ready confidence.",
    items: [
      {
        icon: "userCheck",
        title: "Beginners & Non-Coders",
        description:
          "Start your Data Science journey from zero: learn Python, statistics, and analytics step by step with hands-on practice.",
        points: ["No prior coding required", "Guided projects and mentor feedback"],
      },
      {
        icon: "briefcase",
        title: "Working Professionals",
        description:
          "Upskill with Python-first ML to boost roles in technology, finance, healthcare, marketing, and education.",
        points: ["Career-oriented case studies", "Practical tools: Pandas, Seaborn, scikit-learn"],
      },
      {
        icon: "rocket",
        title: "Intermediate Learners",
        description: "Go deeper into machine learning, statistics, and model evaluation to deliver end-to-end solutions.",
        points: ["End-to-end ML pipelines", "Model tuning, cross-validation & PCA"],
      },
      {
        icon: "graduationCap",
        title: "Students & Career Switchers",
        description:
          "Build a job-ready portfolio and transition into high-growth roles like Data Analyst, ML Engineer, or Data Scientist.",
        points: ["Portfolio projects recruiters love", "Interview prep & placement guidance"],
      },
    ],
    outro:
      "Ideal for **Python beginners**, **working professionals**, **intermediate learners**, and **career switchers** seeking **Data Analyst**, **ML Engineer**, or **Data Scientist** roles. Learning paths adapt by background and pace.",
  },

  faq: {
    heading: "[[Frequently Asked Questions]]",
    intro: "Everything you need to know about our mentor-led Machine Learning & Data Science program.",
    items: MACHINE_LEARNING_FAQS,
  },

  cta: {
    heading: "Ready to Launch Your [[Data Science Career]]?",
    intro:
      "Enroll now to get **job assistance**, **4 global certificates**, and a portfolio recruiters love, built with **Python, Statistics, Machine Learning,** and **real projects**.",
    actions: [
      { label: "Call: +91 78883 83788", kind: "tel", ariaLabel: "Call Cinute Digital to enroll in the Data Science course" },
      { label: "Email Us", kind: "mailto", ariaLabel: "Email Cinute Digital to get the course brochure" },
      { label: "Apply Now", kind: "enroll", ariaLabel: "Apply now for the Data Science program" },
      { label: "WhatsApp +91 78883 83788", kind: "whatsapp", ariaLabel: "Message us on WhatsApp for quick guidance" },
    ],
    highlights: [
      { icon: "briefcase", title: "Job Assistance", description: "Resume, mock interviews, referrals" },
      { icon: "award", title: "Global Certificates", description: "4 verifiable credentials" },
      { icon: "github", title: "Project Portfolio", description: "GitHub + live demos" },
    ],
    footnotes: [
      { icon: "clock", text: "Secure your seat today." },
      { icon: "users", text: "Limited cohorts, mentor-led, flexible schedules." },
    ],
  },
};
