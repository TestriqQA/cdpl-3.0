// Data Science & Machine Learning category hub (/courses/ds-ml-courses),
// rendered by src/components/category-hub/CategoryHubPage.tsx. Moved from the
// old src/components/DS&ML-Courses/* sections and their data files.
//
// Cleanup on the move: the hero's "Sub-Courses" link list (the course grid and
// the learning path link every course), the stat strip repeated in the career
// section, per-card buttons that only opened the enrol modal, the FAQ "Still
// have questions?" box, the closing consultation form (the hero already has the
// lead form) and a "Limited Time: 20% Discount" promo. Course links point at
// the canonical /courses/... paths instead of the old flat URLs, which only
// reached the pages through a 301.

import type { CategoryHubContent } from "@/types/category-hub";
import type { CourseCardIcon } from "@/components/courses/CourseCard";
import { COURSES, type CourseSlug } from "@/data/courses/registry";
import { BUSINESS_INFO } from "@/lib/seo-config";

const href = (slug: CourseSlug) => COURSES[slug].href;

const { streetAddress, addressLocality, addressRegion, postalCode } = BUSINESS_INFO.address;
const CAMPUS_ADDRESS = `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`;

type RawCourse = {
  title: string;
  description: string;
  duration: string;
  level: string;
  popular: boolean;
  link: string;
  titleAttribute: string;
  icon: CourseCardIcon;
  features: string[];
  syllabusLink: string;
};

const RAW_COURSES: RawCourse[] = [
  {
    title: "Machine Learning and Data Science with Python - Hero Program",
    description:
      "Master Machine Learning & Data Science with Python in our Hero Program! Hands-on projects, expert mentorship & job-ready skills. Enroll now & launch your tech career!",
    duration: "95 Hours",
    level: "Beginner",
    popular: true,
    link: href("machine-learning-course"),
    titleAttribute: "Machine Learning and Data Science with Python - Hero Program Overview",
    icon: "TrendingUp",
    features: ["Python", "Pandas & NumPy", "scikit-learn"],
    syllabusLink: "https://www.cinutedigital.com/downloads/machine-learning-and-data-science-with-python-hero-program.pdf",
  },
  {
    title: "Deep Learning, NLP and Generative AI",
    description:
      "Dive into Deep Learning, NLP & Generative AI! Master neural networks, text processing & AI creation with hands-on projects. Enroll now & lead the AI revolution!",
    duration: "55 Hours",
    level: "Advanced",
    popular: true,
    link: href("generative-ai-course"),
    titleAttribute: "Deep Learning, NLP and Generative AI Course Overview",
    icon: "TrendingUp",
    features: ["Python", "TensorFlow & PyTorch", "NLTK & spaCy"],
    syllabusLink: "https://www.cinutedigital.com/downloads/deep-learning-nlp-and-generativeai.pdf",
  },
  {
    title: "Advanced Data Science and Machine Learning Masterclass",
    description:
      "Elevate your career with Advanced Data Science & Machine Learning Masterclass! Deep-dive into algorithms, big data & AI. Expert-led, project-based. Enroll today!",
    duration: "200 Hours",
    level: "Beginner to Advanced",
    popular: false,
    link: href("data-science-course"),
    titleAttribute: "Advanced Data Science and Machine Learning Masterclass Overview",
    icon: "TrendingUp",
    features: ["Python & SQL", "Power BI & Tableau", "scikit-learn & TensorFlow"],
    syllabusLink: "https://www.cinutedigital.com/downloads/advanced-data-science-and-machine-learning-masterclass.pdf",
  },
  {
    title: "Comprehensive Data Science and AI - Master Program",
    description:
      "Unlock expertise in Comprehensive Data Science & AI Master Program! From ML to deep learning, big data & ethics. Hands-on, industry-aligned. Enroll now & shape the future!",
    duration: "255 Hours",
    level: "Beginner to Advanced",
    popular: true,
    link: href("ai-course"),
    titleAttribute: "Comprehensive Data Science and AI Master Program Overview",
    icon: "TrendingUp",
    features: ["Python, R & SQL", "TensorFlow & PyTorch", "AWS SageMaker"],
    syllabusLink: "https://www.cinutedigital.com/downloads/comprehensive-data-science-and-ai-master-program.pdf",
  },
  {
    title: "Machine Learning Algorithms using Python Programming",
    description:
      "Master Machine Learning Algorithms using Python Programming! Implement regression, classification, clustering & more with scikit-learn. Hands-on code, real projects. Enroll now!",
    duration: "45 Hours",
    level: "Intermediate",
    popular: true,
    link: href("machine-learning-using-python"),
    titleAttribute: "Machine Learning Algorithms using Python Programming Overview",
    icon: "TrendingUp",
    features: ["Python & Pandas", "scikit-learn", "XGBoost"],
    syllabusLink: "https://www.cinutedigital.com/downloads/machine-learning-algorithms-using-python-programming.pdf",
  },
  {
    title: "Machine Learning and Data Visualization using R Programming",
    description:
      "Master Machine Learning & Data Visualization using R Programming! Explore ggplot2, tidyverse, ML models & interactive dashboards. Hands-on projects. Enroll now & excel in data!",
    duration: "20 Hours",
    level: "Intermediate",
    popular: true,
    link: href("data-visualization-in-r-programming"),
    titleAttribute: "Machine Learning and Data Visualization using R Programming Overview",
    icon: "TrendingUp",
    features: ["R & RStudio", "ggplot2", "caret"],
    syllabusLink: "https://www.cinutedigital.com/downloads/machine-learning-and-data-visualization-using-r-programming.pdf",
  },
  // Lives under the Software Testing hub; listed here as the prerequisite.
  {
    title: "Python Programming",
    description:
      "Master Python Programming from absolute basics all the way to advanced and professional-level concepts! Dive deep into Python syntax, data structures, object-oriented programming, functional programming, automation scripting, and real-world problem-solving through engaging, hands-on projects that reinforce every concept.",
    duration: "30 Hours",
    level: "Beginner",
    popular: true,
    link: href("python-course"),
    titleAttribute: "Python Programming Course Overview",
    icon: "TrendingUp",
    features: ["Python", "Pandas & NumPy", "Jupyter & VS Code"],
    syllabusLink: "https://www.cinutedigital.com/downloads/python-programming.pdf",
  },
];

export const dsMlHub: CategoryHubContent = {
  category: "ds-ml",
  sourceName: "Data Science & Machine Learning Course Category Page",

  // This hub owns the broad searches ("data science courses", "online data
  // science courses", "... certification", "... with placement"); course pages
  // own their skill and the city pages own the local searches.
  seo: {
    // Final <title>: "Data Science Courses Online with Placement Support | CDPL"
    // (57 chars). "Fees" joins the title, description and H1 only once the
    // fee table is on the page (Cycle 4 R7) - a title promising fees on a page
    // with none sends searchers straight back to Google.
    title: "Data Science Courses Online with Placement Support",
    description:
      "Compare 7 live data science courses, 20 to 255 hours, online or at Mira Road, Mumbai. See syllabus, certification and placement support.",
    keywords: [
      "data science courses",
      "online data science courses",
      "data science certification courses",
      "data science courses with placement",
      "machine learning training",
      "python for data science",
    ],
    image: "/og-images/courses-ds-ml-courses-og.webp",
  },

  heroImage: {
    src: "/events/power-load-forecasting-using-machine-learning-short-term-training-program/power-load-forecasting.jpeg",
    alt: "Participants at computers during a CDPL machine learning training program",
  },
  hero: {
    breadcrumb: "Data Science",
    badges: [
      { icon: "sparkles", text: "India's comprehensive Data Science Training Institute" },
      { icon: "users", text: "{studentsPlaced} Students Placed" },
      { icon: "star", text: "{rating} Student Rating" },
      { icon: "award", text: "Industry-Led Expert Mentors" },
    ],
    h1: "[[Data Science Courses]] with Placement Support and Certification, Online and in Mumbai",
    // Answer block: a self-contained summary that search and AI answers can
    // quote as-is. The fee sentence is added with the fee table (R7).
    subtitle:
      "CDPL's data science courses teach **Python**, **statistics**, **SQL**, **machine learning**, **deep learning** and **generative AI** through live, mentor-led classes, online or at our Mira Road, Mumbai centre. Courses run from 20 to 255 hours. Every course includes real projects, a QR-verified certificate and placement support for Data Analyst, Data Scientist and ML Engineer roles.",
    // "Ready to talk" offer: the demo class. Upcoming demo dates join it once
    // batch dates are confirmed (C4-09).
    ctas: [
      { label: "Book a Free Demo Class", kind: "demo", primary: true },
      { label: "Download Brochure", kind: "brochure" },
      { label: "Watch CDPL", kind: "video", href: "https://www.youtube.com/watch?v=8kB2wESj1n8" },
    ],
    highlights: [
      "100% Live Interactive Classes",
      "90+ Real-World Data Projects",
      "Python, Pandas & Machine Learning",
      "Machine Learning & Model Deployment",
      "Industry Certifications",
      "Job Support",
      "Flexible Batches",
      "Lifetime Access",
    ],
    // Key facts box. Fees, next batch and "fee last updated" join it with
    // the fee table (R7) and confirmed batch dates (C4-09).
    featuresTitle: "Data science courses: key facts",
    features: [
      { icon: "clock", title: "Duration", description: "20 to 255 hours of live classes, weekday or weekend batches" },
      { icon: "globe2", title: "Mode", description: "Live online, or classroom at Mira Road, Mumbai" },
      { icon: "graduationCap", title: "Eligibility", description: "Students, graduates and working professionals; no coding needed for beginner courses" },
      { icon: "code", title: "Projects", description: "Real projects in every course; capstones in the 200 and 255-hour programs" },
      { icon: "badgeCheck", title: "Certificate", description: "QR-verified CDPL certificate that employers can check online" },
      { icon: "briefcase", title: "Placement support", description: "Resume and LinkedIn review, mock interviews, job referrals. No job guarantee" },
    ],
  },

  why: {
    eyebrow: "Data Science & ML Excellence",
    heading: "Become a Data Scientist - [[Build & Deploy Models]]",
    intro:
      "Six skills from our Machine Learning, Data Science and Generative AI courses, taught in Python with Power BI and Tableau. Every point here comes straight from the course syllabus.",
    // Points are taken from the course syllabi in src/data/courses.
    cards: [
      {
        icon: "brain",
        title: "Machine Learning Algorithms",
        description: "Train and compare regression, classification and clustering models in Python.",
        points: [
          "Linear, polynomial, Ridge and Lasso regression",
          "Logistic regression, KNN, decision trees and SVM",
          "K-Means, hierarchical clustering, DBSCAN and PCA",
        ],
        tools: ["Python", "NumPy", "Pandas", "Scikit-learn"],
        course: href("machine-learning-using-python"),
      },
      {
        icon: "database",
        title: "Data Wrangling & Preprocessing",
        description: "Clean and reshape raw data with Pandas so it is ready for analysis and models.",
        points: [
          "Missing and duplicate data handling in Pandas",
          "Merging, joining, grouping and pivot tables",
          "Scaling, encoding and train/validation/test splits",
        ],
        tools: ["Python", "Pandas", "NumPy", "Jupyter Notebook"],
        course: href("machine-learning-course"),
      },
      {
        icon: "sigma",
        title: "Statistics & Hypothesis Testing",
        description: "Learn the statistics behind data science, from probability to significance tests.",
        points: [
          "Descriptive statistics, probability and Bayes",
          "Sampling, CLT and confidence intervals",
          "Z-test, T-test, ANOVA and chi-square tests",
        ],
        course: href("data-science-course"),
      },
      {
        icon: "barChart",
        title: "Dashboards in Power BI & Tableau",
        description: "Turn cleaned data into interactive dashboards that show business results.",
        points: [
          "Power Query transforms and star-schema modeling",
          "DAX measures, drill-down and interactive visuals",
          "Tableau table calculations, dashboards and stories",
        ],
        tools: ["Power BI", "Tableau"],
        course: href("ai-course"),
      },
      {
        icon: "brainCircuit",
        title: "NLP & Generative AI",
        description: "Process text and work with large language models in Python.",
        points: [
          "Text processing with NLTK and spaCy",
          "Prompt engineering and large language models",
          "Image, video and speech tools for generative AI",
        ],
        tools: ["NLTK", "spaCy", "TensorFlow"],
        course: href("generative-ai-course"),
      },
      {
        icon: "eye",
        title: "Computer Vision & OCR",
        description: "Detect objects and read text from images with deep learning.",
        points: [
          "Fundamentals of image processing",
          "Object and character detection",
          "Medical image analysis project in PyTorch",
        ],
        tools: ["Python", "PyTorch"],
        course: href("generative-ai-course"),
      },
    ],
    outro: "Ready to level up? Start building production-ready ML systems today.",
    ctas: [{ label: "Explore DS & ML Courses", kind: "scroll", href: "courses" }],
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
      popular: c.popular,
      link: c.link,
      linkTitle: c.titleAttribute,
      features: c.features,
      syllabusLink: c.syllabusLink,
      icon: c.icon,
    })),
    extras: [
      {
        kind: "list",
        title: "Which data science course should you choose?",
        items: [
          "**New to coding:** start with Python Programming (30 hours), then the 95-hour Machine Learning and Data Science with Python Hero Program.",
          "**Fresher or career changer who wants a job:** the 200-hour Advanced Data Science and Machine Learning Masterclass or the 255-hour Comprehensive Data Science and AI Master Program, both with capstone projects and placement support.",
          "**Already know Python:** Machine Learning Algorithms using Python Programming (45 hours), then Deep Learning, NLP and Generative AI (55 hours).",
          "**Working with R or statistics:** Machine Learning and Data Visualization using R Programming (20 hours).",
        ],
      },
    ],
    // Offers for visitors still comparing ("what does it cost?") and still
    // unsure ("which one fits me?"), below the grid and the course guide. The
    // WhatsApp offer becomes "fee sheet and EMI plans" once both are confirmed
    // (R7, C4-38).
    ctas: [
      { label: "Ask for current fees on WhatsApp", kind: "whatsapp" },
      {
        label: "Free 10-minute course-fit call",
        kind: "careerSession",
        modalTitle: "Book a Free 10-Minute Course-Fit Call",
      },
    ],
  },

  // Answer-first sections for the "online …" (8.1K) and "… certification"
  // (1.0K) searches, straight after the courses.
  afterCourses: [
    {
      id: "online",
      data: {
        heading: "Online Data Science Courses ([[Live]], Not Recorded)",
        intro:
          "Every CDPL data science course runs as a live online batch as well as in the classroom. Trainers teach live from our Mira Road classroom and each session is streamed to that batch's online learners, so you ask questions in real time and get the same projects, certificate and placement support as classroom students. Sessions are recorded for revision, and weekday and weekend batches suit students and working professionals.",
        ctas: [{ label: "Book a Free Demo Class", kind: "demo" }],
      },
    },
    {
      id: "certification",
      data: {
        heading: "Data Science [[Certification]]",
        intro:
          "Every course ends with a QR-verified CDPL certificate. Each one carries a unique certificate number and QR code that employers can check on our certificate validation page, along with the course name and hours. It is issued once you complete all assessments and the mock interview process. It is a CDPL professional certificate, not a university degree.",
        image: {
          src: "/certifications_images/cdpl_certifications_validation/cdpl_certificate_validation.webp",
          alt: "CDPL data science certificate sample",
          width: 2000,
          height: 1414,
        },
        ctas: [{ label: "Check a CDPL certificate", kind: "link", href: "/cdpl-certificate-validation" }],
      },
    },
  ],

  // The old hub showed every course's full module list in tabs. That syllabus
  // lives on each course page; the hub shows the order to take them in.
  path: {
    eyebrow: "Learning Path",
    heading: "Data Science & Machine Learning [[Course Syllabus]]",
    intro:
      "Structured for maximum learning and career readiness. Start with Python, learn the core machine learning algorithms, then move into deep learning and generative AI, or take a master program that covers the whole path. Each course page has the full module-by-module syllabus.",
    stages: [
      {
        title: "Python Foundations",
        description:
          "Start here if you are new to programming: Python syntax, data structures and object-oriented code, the base every data science and machine learning course builds on.",
        topics: ["Python Core Syntax", "Functions & Modules", "Data Structures", "File Handling & Errors", "Object-Oriented Programming", "Standard Library"],
        courses: [{ title: "Python Programming", href: href("python-course") }],
      },
      {
        title: "Machine Learning",
        description:
          "Learn the core machine learning algorithms on real datasets: scikit-learn and pandas in Python, or ML algorithms, ggplot2 and statistical modeling in R. The 95-hour hero program covers supervised and unsupervised ML end to end, from data wrangling and EDA to model deployment.",
        topics: [
          "Data Wrangling & EDA",
          "Regression & Classification",
          "Decision Trees & Ensembles",
          "Gradient Boosting",
          "SVM & KNN",
          "Clustering & Dimensionality Reduction",
          "ggplot2 in R",
        ],
        courses: [
          { title: "Machine Learning Algorithms using Python Programming", href: href("machine-learning-using-python") },
          { title: "Machine Learning and Data Visualization using R Programming", href: href("data-visualization-in-r-programming") },
          { title: "Machine Learning and Data Science with Python - Hero Program", href: href("machine-learning-course") },
        ],
      },
      {
        title: "Deep Learning & Generative AI",
        description:
          "Neural networks, natural language processing and generative AI in Python: CNNs for computer vision, sequence models and transformers, then diffusion models and large language models.",
        topics: [
          "Neural Networks",
          "CNNs & Computer Vision",
          "RNNs & LSTMs",
          "Transformers & Attention",
          "NLP Pipelines",
          "Diffusion Models",
          "LLMs & Prompt Engineering",
        ],
        courses: [{ title: "Deep Learning, NLP and Generative AI", href: href("generative-ai-course") }],
      },
      {
        title: "Master Programs",
        description:
          "The whole path in one program, with capstone projects: the 200-hour masterclass runs from EDA and ML algorithms through to model deployment and end-to-end pipelines; the 255-hour master program spans Python, ML, deep learning, NLP, generative AI and cloud deployment.",
        topics: [
          "Statistics for AI",
          "Feature Engineering",
          "Model Interpretability",
          "MLOps & Production",
          "Big Data & Distributed ML",
          "Reinforcement Learning & AutoML",
          "AI Ethics & Governance",
        ],
        courses: [
          { title: "Advanced Data Science and Machine Learning Masterclass", href: href("data-science-course") },
          { title: "Comprehensive Data Science and AI - Master Program", href: href("ai-course") },
        ],
      },
    ],
  },

  testimonials: {
    eyebrow: "Student Success Stories",
    heading: "Real Results From [[Data Science & ML Graduates]]",
    intro:
      "Join thousands of learners who advanced their careers through hands-on Data Science & Machine Learning training. See how alumni moved into data roles, shipped models to production, and boosted their earnings.",
  },

  // Scenarios, tools and deliverables come from the project sections of the
  // course pages in src/data/courses. The photos are stock (Unsplash).
  showcase: {
    eyebrow: "Capstone Projects",
    heading: "Hands-On [[Data Science & ML Projects]]",
    intro:
      "Three projects from our courses, with what you build, the tools you use and the work you keep to show in interviews.",
    items: [
      {
        title: "Predictive Maintenance",
        meta: "Industrial equipment · Failure prediction",
        description: "Forecast equipment failures from sensor data to cut downtime, and set the thresholds that trigger alerts.",
        deliverables: [
          "Features built from sensor telemetry",
          "Classification and survival models compared",
          "Failure thresholds and alerting rules",
        ],
        tools: ["Python", "scikit-learn", "XGBoost"],
        image: {
          src: "/images/projects/predictive-maintenance.webp",
          alt: "Engineer working on a laptop beside factory machines",
        },
      },
      {
        title: "Customer Churn Analysis",
        meta: "Telecommunication · Classification",
        description: "Build a model that finds telecom customers likely to leave, so the team can act on retention.",
        deliverables: [
          "A classification model for customer churn",
          "Customer data analysed in Pandas",
          "Retention actions based on model results",
        ],
        tools: ["Python", "Pandas"],
        image: {
          src: "/images/projects/customer-churn.webp",
          alt: "Analytics charts on a laptop screen",
        },
      },
      {
        title: "Image Recognition System",
        meta: "Computer vision · Image classification",
        description: "Train and evaluate a CNN to classify images, then serve it through a small inference API.",
        deliverables: [
          "A CNN with augmentation and transfer learning",
          "F1 score and confusion matrix results",
          "A FastAPI inference endpoint",
        ],
        tools: ["PyTorch", "Torchvision", "FastAPI"],
        image: {
          src: "/images/projects/image-recognition.webp",
          alt: "Camera and lenses on a dark surface",
        },
      },
    ],
  },

  career: {
    eyebrow: "Career Opportunities",
    heading: "Data Science & ML [[Career Paths]]",
    intro: "Launch your career in Data Science and Analytics. Explore diverse career paths after completing the course.",
    paths: [
      {
        role: "Data Scientist",
        trending: true,
        demandLevel: "Very High",
        experience: "1-3+ Years",
        description: "Design and implement machine learning models to solve complex business problems.",
        salaryRange: "₹8L - ₹25L+",
        skills: ["ML", "Python", "Statistics", "AI"],
        responsibilities: ["Build predictive models", "Analyze complex datasets", "Collaborate with stakeholders"],
        opportunities: ["Top Tech Companies", "Global Consulting Firms"],
      },
      {
        role: "Data Analyst",
        demandLevel: "High",
        experience: "0-2 Years",
        description: "Analyze large datasets to extract actionable insights and create reports.",
        salaryRange: "₹5L - ₹12L+",
        skills: ["SQL", "Excel", "Visualization", "Business Intelligence"],
        responsibilities: ["Create dashboards", "Clean and transform data", "Generate business reports"],
        opportunities: ["E-commerce", "Finance", "Healthcare"],
      },
      {
        role: "Machine Learning Engineer",
        trending: true,
        demandLevel: "Very High",
        experience: "2-4+ Years",
        description: "Build and deploy scalable machine learning systems in production.",
        salaryRange: "₹10L - ₹30L+",
        skills: ["MLOps", "Cloud", "Deployment", "Software Engineering"],
        responsibilities: ["Deploy ML models", "Optimize model performance", "Build ML pipelines"],
        opportunities: ["Product Companies", "FinTech", "AI Startups"],
      },
    ],
    outro: "**Ready to Launch Your Data Science Career?** Get personalized career guidance and placement support.",
    ctas: [
      { label: "Talk to Career Counselor", kind: "careerSession" },
      { label: "Download Career Guide", kind: "brochure" },
      { label: "View Job Openings", kind: "link", href: "/jobs/live-jobs" },
    ],
  },

  // The address is the Google Business Profile form from BUSINESS_INFO, so it
  // matches the footer and every JSON-LD block character for character.
  where: {
    heading: "Where We [[Teach]]",
    intro: `Classroom batches run at our centre at ${CAMPUS_ADDRESS}. Live online batches are open across India: online learners join the same live sessions as the classroom batch, with the same mentors and projects.`,
    ctas: [
      {
        label: "Data science course in Mumbai: batches and directions",
        kind: "link",
        href: "/data-science-course-in-mumbai",
      },
    ],
  },

  // Hub-level DS & ML questions. The old page showed the Business Intelligence
  // hub's FAQ word for word, so /courses/bi-courses and this page emitted the
  // same FAQPage. Every fact below is taken from this hub or its course pages
  // (durations, prerequisites, tools, career-card salaries); the answers are
  // plain text because page.tsx also feeds them into the FAQPage schema.
  faq: {
    intro:
      "Everything you need to know about our Data Science & Machine Learning courses: where to start, the tools you’ll learn, certification, salaries and placement support.",
    items: [
      {
        question: "Which Data Science & Machine Learning course should I start with?",
        answer:
          "If you are new to programming, start with Python Programming (30 hours). Then learn the core algorithms in Machine Learning Algorithms using Python Programming (45 hours) or the 95-hour Machine Learning and Data Science with Python Hero Program. Once you are comfortable with Python and machine learning basics, move on to Deep Learning, NLP and Generative AI (55 hours), or take a master program that covers the whole path.",
      },
      {
        question: "Which data science course is best for beginners?",
        answer:
          "The best course for a beginner teaches Python, statistics and machine learning with real projects and live help. At CDPL, beginners start with Python Programming (30 hours) or the 95-hour Machine Learning and Data Science with Python Hero Program, which assume no coding.",
      },
      {
        question: "What is the difference between the Hero Program, the Masterclass and the Master Program?",
        answer:
          "The 95-hour Machine Learning and Data Science with Python Hero Program covers supervised and unsupervised machine learning end to end, from data wrangling and EDA to model deployment. The 200-hour Advanced Data Science and Machine Learning Masterclass goes deeper, from EDA and ML algorithms through to model deployment, MLOps and end-to-end pipelines. The 255-hour Comprehensive Data Science and AI Master Program spans Python, machine learning, deep learning, NLP, generative AI and cloud deployment, with capstone projects.",
      },
      {
        question: "Do I need coding experience to learn data science and machine learning?",
        answer:
          "No. Python Programming and the Machine Learning and Data Science with Python Hero Program start from the basics, so beginners can begin there. Deep Learning, NLP and Generative AI expects Python and machine learning basics, and basic Python and math make the Comprehensive Data Science and AI Master Program easier to follow.",
      },
      {
        question: "Can I learn data science without an IT background?",
        answer:
          "Yes. Our beginner courses start from basic Python and statistics, and they are open to commerce, science and arts graduates as well as IT students.",
      },
      {
        question: "Can a 12th pass student become a data scientist?",
        answer:
          "Yes, but most data scientist jobs ask for a degree. A 12th pass student can start with Python and data analysis now and take a full program alongside or after graduation.",
      },
      {
        question: "Should I learn Python or R for data science?",
        answer:
          "Most of our data science and machine learning courses use Python, because Pandas, NumPy, scikit-learn, TensorFlow and PyTorch all run on it and it is widely used in Data Scientist and ML Engineer roles. R is strong for statistics and visualization: Machine Learning and Data Visualization using R Programming (20 hours) teaches ML algorithms, ggplot2 and statistical modeling in R, and suits analysts who want R alongside Python.",
      },
      {
        question: "What tools and technologies will I learn?",
        answer:
          "Python, Pandas, NumPy, scikit-learn, TensorFlow and PyTorch for data wrangling and modeling; SQL for data querying; Matplotlib, Seaborn, Tableau and Power BI for data visualization; R with ggplot2; and Docker, REST endpoints and CI/CD pipelines for model deployment and MLOps. The exact stack depends on the course, and each course page lists its tools.",
      },
      {
        question: "What salary can I expect after a data science course in India?",
        answer:
          "Typical ranges in India are ₹5L - ₹12L+ a year for a Data Analyst (0-2 years), ₹8L - ₹25L+ for a Data Scientist (1-3+ years) and ₹10L - ₹30L+ for a Machine Learning Engineer (2-4+ years). Actual offers depend on your experience, portfolio and interview performance.",
      },
      {
        question: "Will I get a certificate after the course?",
        answer:
          "Yes. Each course awards a QR-verified CDPL certificate on completion, and the Machine Learning and Data Science with Python Hero Program includes four certificates.",
      },
      {
        question: "Do you provide placement support for data science and ML roles?",
        answer:
          "Yes. Placement support covers resume and LinkedIn profile building, portfolio guidance, interview preparation and mock interviews, and job openings for Data Scientist, ML Engineer and Data Analyst roles. Outcomes depend on practice, project quality and interview performance.",
      },
      {
        question: "Do you guarantee a job after the course?",
        answer:
          "No. We provide placement support: resume and LinkedIn reviews, mock interviews and job referrals. Results depend on your projects and interviews.",
      },
      {
        question: "Are the classes online or in the classroom?",
        answer:
          "Both. Classes are live and mentor-led, online or in the classroom, with flexible weekday and weekend batches for students and working professionals, and lifetime access to course materials.",
      },
      {
        question: "Is the online data science course the same as the classroom course?",
        answer:
          "Yes. Online learners join the same live sessions as the classroom batch, streamed from our Mira Road centre, with the same syllabus, mentors and projects. Sessions are recorded for revision.",
      },
    ],
  },

  cta: {
    heading: "Ready to Start Your [[Data Revolution]] Career?",
    intro: "Join students who have successfully launched their data science careers.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Book a Free Demo Class", kind: "demo" },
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

  mobileContactBar: true,
};
