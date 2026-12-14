import type { CategoryHubContent } from "@/types/category-hub";

/** One course, so the hub stays noindex and out of the sitemap until a second one exists (C4-45). */
export const cyberSecurityHub: CategoryHubContent = {
  category: "cyber-security",
  sourceName: "Cyber Security Course Category Page",

  seo: {
    title: "Cyber Security Courses in Mumbai",
    description:
      "Cyber security training at CDPL: a 360-hour SOC analyst course in the Mira Road classroom or live online. See the syllabus, tools and who can join.",
    image: "/og-images/courses-og.webp",
    noindex: true,
  },

  hero: {
    breadcrumb: "Cyber Security",
    h1: "[[Cyber Security]] Courses in Mumbai",
    subtitle:
      "Defensive security training for beginners: how to watch systems, investigate alerts and report incidents, in our Mira Road classroom or live online.",
    ctas: [
      { label: "See the course", kind: "link", href: "/courses/cyber-security-courses/cyber-security-course", primary: true },
      { label: "Book a free demo", kind: "demo" },
    ],
  },

  courses: {
    heading: "Our [[cyber security]] course",
    items: [
      {
        title: "Cyber Security & SOC Analyst Course",
        description: "20 modules from networking and Linux to SIEM, incident response, cloud security and Python.",
        duration: "360 Hours",
        level: "Beginner",
        link: "/courses/cyber-security-courses/cyber-security-course",
        features: ["Splunk and Microsoft Sentinel", "Incident response and forensics", "Full SOC capstone"],
        syllabusLink: "https://www.cinutedigital.com/downloads/cybersecurity-analyst-and-soc-professional-programme.pdf",
        icon: "Shield",
      },
    ],
    viewAll: { label: "View all courses", href: "/courses" },
  },

  faq: {
    items: [
      {
        question: "Can I learn cyber security from a non-IT background?",
        answer:
          "Yes. The course needs no coding or security experience. The first four modules, 68 hours in total, cover networking, Linux and Windows.",
      },
      {
        question: "Is this an ethical hacking course?",
        answer: "No. It is a defensive course focused on the work of a Security Operations Centre (SOC).",
      },
    ],
  },

  cta: {
    heading: "Have a [[question]] first?",
    intro: "Book a free demo, or message us about the next batch.",
    actions: [
      { label: "Book a free demo", kind: "demo", primary: true },
      { label: "WhatsApp us", kind: "whatsapp" },
    ],
  },
};
