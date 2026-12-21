// Artificial Intelligence category hub (/courses/artificial-intelligence-courses),
// rendered by src/components/category-hub/CategoryHubPage.tsx. Moved from the old
// src/components/AI-Courses/* sections and their data.ts / faqData.ts.
//
// The hub has one course, so the curriculum section shows that course's four
// modules (no learning path, no track tabs). Copy is kept except repeated
// filler and lines copied from other hubs: the "SEO Optimized" eyebrow, the second
// stats row, per-card buttons that only opened the enrol modal, defaults filled
// into every career card ("Mid" / "Medium Demand" / "N/A"), the "20% discount"
// promo, and the second consultation form. Lines copied from the BI and testing
// hubs ("BI professional", "BI Career", "QA careers", the BI FAQ intro) now say AI.

import type { CategoryHubContent } from "@/types/category-hub";
import type { CourseCardIcon } from "@/components/courses/CourseCard";

type RawCourse = {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: string;
  students: string;
  level: string;
  popular: boolean;
  link: string;
  titleAttribute: string;
  icon: CourseCardIcon;
  features: string[];
  syllabusLink?: string;
};

const RAW_COURSES: RawCourse[] = [
    {
        id: 1,
        title: 'Prompt Engineering with Gen AI',
        category: 'Artificial Intelligence',
        description: 'Become an AI Expert in Mumbai. Master the fundamentals of AI, deep learning, NLP, and intelligent automation systems with hands-on projects and industry certifications.',
        duration: '20 Hours',
        students: '',
        level: 'Master',
        popular: true,
        link: '/courses/artificial-intelligence-courses/prompt-engineering-course',
        titleAttribute: 'Prompt Engineering with Generative AI Course',
        icon: 'Brain',
        features: ['AI Foundations & Generative AI', 'Large Language Models & Multimodal AI', 'Prompt Engineering Techniques', 'Responsible AI, Governance & Capstone'],
        syllabusLink: 'https://www.cinutedigital.com/downloads/prompt-engineering-with-gen-ai.pdf',
    },
];

export const aiHub: CategoryHubContent = {
  category: "ai",
  sourceName: "Artificial Intelligence Course Category Page",

  seo: {
    // hubMetadata appends " | CDPL"; the old page passed this same string, so the
    // final <title> stays "Artificial Intelligence Courses in Mumbai | CDPL | CDPL".
    title: "Artificial Intelligence Courses in Mumbai",
    description:
      "Advance your career with CDPL Artificial Intelligence courses — prompt engineering, generative AI, NLP & deep learning with hands-on projects and placement assistance.",
    keywords: ["artificial intelligence course", "AI training", "generative ai course", "deep learning", "NLP training"],
    image: "/og-images/courses-artificial-intelligence-courses-og.webp",
  },

  heroImage: {
    src: "/events/industrial-visit-thakur-college-of-science-commerce/thakur-college-program.jpg",
    alt: "Students in a session around a screen at CDPL",
  },
  hero: {
    breadcrumb: "Artificial Intelligence",
    badges: [
      { icon: "sparkles", text: "India's comprehensive Artificial Intelligence Training Institute" },
      { icon: "users", text: "{studentsPlaced} Students Placed" },
      { icon: "star", text: "{rating} Student Rating" },
      { icon: "award", text: "Industry-Led Expert Mentors" },
    ],
    h1: "Master [[Artificial Intelligence]] & Machine Learning - Build intelligent systems",
    subtitle:
      "Industry-ready AI training with hands-on projects using Python, NumPy, Pandas, scikit-learn, TensorFlow and PyTorch. Learn NLP, computer vision, deep learning, model evaluation, explainability, deployment and MLOps. Build a strong AI portfolio and receive placement support for Data Scientist, ML Engineer and AI Research roles.",
    ctas: [
      { label: "Download Brochure", kind: "brochure", primary: true },
      { label: "Watch CDPL", kind: "video", href: "https://www.youtube.com/watch?v=8kB2wESj1n8" },
    ],
    highlights: [
      "100% Live Interactive Classes",
      "90+ Real-World AI Projects",
      "Industry Certifications (TensorFlow, AWS, GCP)",
      "ML Models & Deployment",
      "Job Support",
      "Flexible Batches",
      "Lifetime Access",
    ],
  },

  why: {
    eyebrow: "Artificial Intelligence",
    heading: "Build & Deploy [[Cutting-Edge AI Systems]]",
    intro:
      "Six skills from our Prompt Engineering with Generative AI course: AI and ML basics, generative AI, large language models, image, video and speech tools, prompting and responsible AI. Every point here comes straight from the course syllabus.",
    // Points are taken from the course syllabus in src/data/courses/ai.
    cards: [
      {
        icon: "brain",
        title: "AI & Machine Learning Foundations",
        description: "Learn what AI is, how it differs from ML and deep learning, and where it is used.",
        points: [
          "AI vs. Machine Learning vs. Deep Learning",
          "Supervised and unsupervised learning",
          "Basics of neural networks",
        ],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
      {
        icon: "zap",
        title: "Generative AI Concepts",
        description: "See how generative AI creates new content and how it differs from traditional AI.",
        points: [
          "Foundational model families (LLMs, LIMs, LAMs)",
          "Fine-tuning and transfer learning",
          "Transformer architecture fundamentals",
        ],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
      {
        icon: "network",
        title: "Large Language Models",
        description: "Understand how LLMs work and how the main models have evolved.",
        points: [
          "Zero-shot and few-shot prompting",
          "Tokenization, embeddings and context windows",
          "Chat and voice assistant use cases",
        ],
        tools: ["ChatGPT", "Claude", "Gemini"],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
      {
        icon: "eye",
        title: "Image, Video & Speech AI Tools",
        description: "Use AI tools that see, draw, speak and generate video.",
        points: [
          "Image processing and feature extraction",
          "Large Image Models for image generation",
          "Text-to-Speech and Speech-to-Text",
        ],
        tools: ["Stable Diffusion"],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
      {
        icon: "cpu",
        title: "Prompt Engineering",
        description: "Write prompts that work across different AI models, with hands-on practice.",
        points: [
          "Prompting foundations",
          "Zero-shot, one-shot and few-shot techniques",
          "Prompt design across different AI models",
        ],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
      {
        icon: "award",
        title: "Responsible AI & Governance",
        description: "Learn to use AI fairly and safely, with rules and checks in place.",
        points: [
          "Ethics and bias in AI models",
          "Regulations and compliance",
          "Human-in-the-loop and monitoring",
        ],
        course: "/courses/artificial-intelligence-courses/prompt-engineering-course",
      },
    ],
    outro: "Ready to accelerate your AI career and build impactful models?",
    ctas: [{ label: "Explore AI Courses", kind: "scroll", href: "courses" }],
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

  // The hub has one course, so the learning path is that course's four
  // stages (Modules 1–10) and the section links to the course page once.
  path: {
    eyebrow: "Learning Path",
    heading: "[[Prompt Engineering]] Course Syllabus",
    intro: "Prompt Engineering with Generative AI: Modules 1–10, from AI foundations to a certified capstone.",
    stages: [
      {
        title: "AI Foundations & Generative AI Introduction",
        description:
          "Modules 1–4: AI evolution, the AI ecosystem and machine learning foundations, and the core principles of Generative AI.",
        topics: ["Introduction to AI", "AI Ecosystem", "Machine Learning Foundations", "Generative AI Concepts"],
        courses: [],
      },
      {
        title: "Large Language Models & Multimodal AI",
        description:
          "Modules 5–7: how large language models work, computer vision with LLMs, and hands-on image, speech and video generation tools.",
        topics: ["Large Language Models", "Computer Vision & LLMs", "Image Generation", "Speech & Video AI"],
        courses: [],
      },
      {
        title: "Mastering Prompt Engineering Techniques",
        description:
          "Module 8: prompt design, contextual structuring and real-world prompt optimisation, up to agents that call tools.",
        topics: ["Chain-of-Thought", "Few-Shot / Zero-Shot", "ReAct", "Tree-of-Thoughts", "Structured Outputs", "Function Calling"],
        courses: [],
      },
      {
        title: "Responsible AI, Governance & Capstone",
        description:
          "Modules 9–10: ethics, bias mitigation and prompt security, then an end-to-end generative AI capstone and certification.",
        topics: ["Responsible AI", "Bias Mitigation", "Prompt Security", "Capstone Project", "Certification"],
        courses: [],
      },
    ],
    ctas: [{ label: "See the full Prompt Engineering syllabus", kind: "link", href: "/courses/artificial-intelligence-courses/prompt-engineering-course" }],
  },

  testimonials: {
    eyebrow: "AI Student Success Stories",
    heading: "Real Results From [[Real Artificial Intelligence Professionals]]",
    intro:
      "Join AI practitioners who advanced their careers with our practical, industry-driven Artificial Intelligence & Machine Learning training. Learn MLOps, deep learning, large language models, and real-world deployment — designed to get you hired at top AI teams.",
  },

  // Titles, tags and scenarios come from the projects section of the course page in src/data/courses/ai.
  showcase: {
    eyebrow: "Capstone Projects",
    heading: "Hands-On [[Projects]]",
    intro:
      "Three projects from our Prompt Engineering course, with what you build, the techniques you use and the work you keep to show in interviews.",
    items: [
      {
        title: "Customer Support Copilot",
        meta: "Customer support · Prompt engineering project",
        description: "Build a retrieval-augmented assistant that cites sources and follows policy reliably.",
        deliverables: [
          "Answers with RAG citations",
          "Policy guardrails and fallback prompts",
          "Checks on the assistant's answers",
        ],
        tools: ["Retrieval", "Eval Harness", "Moderator Layer"],
        image: {
          src: "/images/projects/support-copilot.webp",
          alt: "Headset beside a laptop",
        },
      },
      {
        title: "AI Content Generator",
        meta: "Content · Prompt engineering project",
        description: "Generate long-form articles with sectioning, tone control and fact-checking cues.",
        deliverables: [
          "Chain-of-Thought prompt templates",
          "Style and tone controls",
          "Steps to reduce hallucinations",
        ],
        tools: ["Prompt Patterns", "LLM Eval"],
        image: {
          src: "/images/projects/ai-content.webp",
          alt: "Laptop, notebook and coffee on a desk",
        },
      },
      {
        title: "Image Generation Tool",
        meta: "Image generation · Prompt engineering project",
        description: "Prompt a text-to-image model with style presets, seeds and safety filters.",
        deliverables: [
          "A dictionary of style prompts",
          "Negative prompts",
          "Seeds that reproduce the same result",
        ],
        tools: ["Text-to-Image", "Safety Guardrails", "Preset Library"],
        image: {
          src: "/images/projects/image-generation.webp",
          alt: "Abstract computer-generated artwork",
        },
      },
    ],
  },

  career: {
    eyebrow: "Career Opportunities",
    heading: "Launch Your [[AI Career]]",
    intro:
      "Explore the high-growth career paths available to our AI graduates, with roles in Machine Learning, Deep Learning, and Data Science.",
    paths: [
      {
        role: "AI Engineer",
        trending: true,
        description: "Design, develop, and deploy AI models and systems.",
        salaryRange: "₹8L - ₹25L+",
        skills: ["Python", "Deep Learning", "Cloud Platforms"],
        opportunities: ["Tech Startups", "R&D Labs", "Fintech"],
      },
      {
        role: "Machine Learning Scientist",
        trending: true,
        description: "Research and develop new ML algorithms and models.",
        salaryRange: "₹12L - ₹35L+",
        skills: ["Statistics", "Algorithm Design", "TensorFlow/PyTorch"],
        opportunities: ["Academic Research", "Big Tech", "Healthcare"],
      },
      {
        role: "Data Scientist",
        description: "Analyze complex data to extract insights and drive business decisions.",
        salaryRange: "₹7L - ₹20L+",
        skills: ["Data Analysis", "SQL", "Visualization"],
        opportunities: ["Consulting", "E-commerce", "Banking"],
      },
    ],
    outro: "**Ready to Launch Your AI Career?** Get personalized career guidance and placement support.",
    ctas: [
      { label: "Talk to Career Counselor", kind: "careerSession" },
      { label: "Download Career Guide", kind: "brochure" },
      { label: "View Job Openings", kind: "link", href: "/jobs/live-jobs" },
    ],
  },

  // The page and its FAQPage schema already used the same eight questions.
  faq: {
    intro:
      "Everything you need to know about our Artificial Intelligence course, career opportunities, certifications, and how we help you succeed in the AI industry.",
    items: [
      {
        question: "What is Artificial Intelligence and why should I learn it?",
        answer:
          "Artificial Intelligence (AI) is the science of building machines and systems that can think, learn, and make decisions like humans. Learning AI opens doors to high-paying careers in Machine Learning, Deep Learning, NLP, Computer Vision, and Generative AI. As companies increasingly adopt automation and AI-driven solutions, the demand for AI engineers has grown by over 40% globally, making it one of the most future-proof careers.",
      },
      {
        question: "Do I need programming experience to start learning AI?",
        answer:
          "You do not need advanced programming knowledge! Basic Python is recommended, but our AI course starts from fundamentals and gradually moves into Machine Learning, Deep Learning, and Generative AI. Even beginners can follow along with our hands-on approach, guided assignments, and real-world AI projects.",
      },
      {
        question: "How long does it take to complete the Artificial Intelligence course?",
        answer:
          "Our comprehensive AI program takes 16–20 weeks with flexible weekend and weekday batches. Fast-track options (10–12 weeks) are available for working professionals. You will learn Python, ML, Deep Learning, NLP, and Generative AI while completing 8+ industry projects, capstone work, and model deployment.",
      },
      {
        question: "What certifications will I receive after completing the AI course?",
        answer:
          "You will receive an industry-recognized Artificial Intelligence Professional Certificate upon completion. We also prepare you for global certifications such as TensorFlow Developer, AWS Machine Learning Specialty, and Microsoft AI Engineer (AI-102). Study materials, mock tests, and exam guidance are included.",
      },
      {
        question: "What is the average salary for AI professionals in India?",
        answer:
          "Entry-level AI Engineers earn ₹8–14 LPA, Machine Learning Engineers earn ₹10–20 LPA, and experienced Deep Learning or Generative AI experts can earn ₹25–45+ LPA. Top tech companies, startups, and research labs offer even higher packages, especially for candidates skilled in LLMs, MLOps, and cloud deployment.",
      },
      {
        question: "What kind of job support do you provide after course completion?",
        answer:
          "We provide personalized career support including resume building, GitHub/portfolio creation, mock interviews, hackathon preparation, LinkedIn optimization, and direct referrals to our hiring partners. Our AI program has a strong placement record with students joining roles like AI Engineer, ML Engineer, Data Scientist, and Research Analyst.",
      },
      {
        question: "What is the batch size and learning format for the AI course?",
        answer:
          "We keep batch sizes small (maximum 15 learners) to ensure personalized attention from mentors. All sessions are live and interactive. You also get lifetime access to recordings, AI tools, code templates, doubt-solving sessions, interview practice, and our alumni community for ongoing support.",
      },
      {
        question: "What tools and technologies will I master in this AI course?",
        answer:
          "You will gain practical experience with Python, NumPy, Pandas, Scikit-learn, TensorFlow, Keras, PyTorch, OpenCV, NLP (Transformers, BERT, GPT), Generative AI tools, LangChain, LLM apps, cloud platforms (AWS / Azure / GCP), and MLOps tools for model deployment. Everything you learn is directly aligned with current industry demand.",
      },
    ],
  },

  cta: {
    heading: "Ready to Start Your [[AI Career]]?",
    intro: "Join students who have successfully launched their AI careers.",
    actions: [
      { label: "Start Your Journey Now", kind: "enroll" },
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
