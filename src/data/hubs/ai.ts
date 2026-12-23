// Artificial Intelligence category hub (/courses/artificial-intelligence-courses),
// rendered by src/components/category-hub/CategoryHubPage.tsx. Moved from the old
// src/components/AI-Courses/* sections and their data.ts / faqData.ts.
//
// The hub has one course; all visible copy describes that 20-hour course.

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
        description: 'A 20-hour course on using generative AI tools: how large language models work, prompting techniques, image, speech and video tools, and responsible AI.',
        duration: '20 Hours',
        students: '',
        level: 'Beginner',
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
    // hubMetadata appends " | CDPL".
    title: "Prompt Engineering & Generative AI Course",
    description:
      "Learn prompting, large language models and AI image, speech and video tools in a 20-hour course with three projects. No prior coding needed.",
    keywords: ["prompt engineering course", "generative ai course", "ai course for beginners", "large language models course", "ai tools course"],
    image: "/og-images/courses-artificial-intelligence-courses-og.webp",
  },

  heroImage: {
    src: "/events/industrial-visit-thakur-college-of-science-commerce/thakur-college-program.jpg",
    alt: "Students in a session around a screen at CDPL",
  },
  hero: {
    breadcrumb: "Artificial Intelligence",
    h1: "[[Prompt Engineering]] & Generative AI Course",
    note: {
      text: "Want to build AI models instead? See the",
      link: { label: "Deep Learning, NLP and Generative AI course", href: "/courses/ds-ml-courses/generative-ai-course" },
    },
    subtitle:
      "Learn to use generative AI tools well: how large language models work, prompting techniques such as few-shot and chain-of-thought, image, speech and video tools, and responsible AI. A 20-hour course with three hands-on projects.",
    ctas: [{ label: "Talk to Expert", kind: "expert", primary: true }],
  },

  why: {
    eyebrow: "Artificial Intelligence",
    heading: "What You Will Learn: [[Generative AI Skills]]",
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
    outro: "Want to use AI tools with more confidence in your work?",
    ctas: [
      { label: "See the Course", kind: "scroll", href: "courses" },
      { label: "See the Full Syllabus", kind: "link", href: "/courses/artificial-intelligence-courses/prompt-engineering-course" },
    ],
  },

  courses: {
    eyebrow: "20 Hours, 3 Projects",
    heading: "Our [[Generative AI]] Course",
    intro:
      "One 20-hour course with three hands-on projects and a CDPL certificate.",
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
    eyebrow: "Student Reviews",
    heading: "What Learners Say About [[CDPL]]",
    intro:
      "Google reviews from CDPL learners across our courses.",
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

  // The page and its FAQPage schema already used the same eight questions.
  faq: {
    intro:
      "What to know about the Prompt Engineering with Gen AI course: who it suits, how long it takes, the tools you use and the certificate.",
    items: [
      {
        question: "What is Artificial Intelligence and why should I learn it?",
        answer:
          "Artificial Intelligence (AI) is the science of building machines and systems that can think, learn, and make decisions like humans. Learning to use generative AI tools helps in everyday work such as writing, research, marketing, testing and development.",
      },
      {
        question: "Do I need programming experience to start learning AI?",
        answer:
          "No. The Prompt Engineering with Gen AI course has no prerequisites, and no prior coding is needed. If you later want to build AI models, our Deep Learning, NLP and Generative AI course expects Python and machine learning basics.",
      },
      {
        question: "How long is the Prompt Engineering course?",
        answer:
          "It is 20 hours of guided learning, usually over about 3 to 4 weeks. It ends with a capstone project and a CDPL certificate.",
      },
      {
        question: "What certifications will I receive after completing the AI course?",
        answer:
          "You receive a CDPL certificate when you complete the course. Each certificate has a QR code that employers can check on our certificate validation page.",
      },
      {
        question: "What can I do after this course?",
        answer:
          "You can use AI tools better in your current or planned work, such as content, marketing, testing or development, and show three portfolio projects. Roles such as AI Engineer or Data Scientist need longer training, for example our 255-hour Comprehensive Data Science and AI Master Program.",
      },
      {
        question: "What kind of job support do you provide after course completion?",
        answer:
          "We help with your resume, LinkedIn profile, portfolio and mock interviews.",
      },
      {
        question: "What is the batch size and learning format for the AI course?",
        answer:
          "Batches have up to 25 students. Classes are live and mentor-led, and mentors answer doubts during working hours.",
      },
      {
        question: "What AI tools will I use?",
        answer:
          "ChatGPT, Claude, Gemini, Midjourney, DALL·E and Stable Diffusion, with prompting techniques such as few-shot, chain-of-thought, ReAct and structured outputs.",
      },
    ],
  },

  cta: {
    heading: "Ready to [[Start Learning AI]]?",
    intro: "Not sure this course is right for you? Talk to us before you enrol.",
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
