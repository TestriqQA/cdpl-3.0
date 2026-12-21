import type { CategoryHubContent } from "@/types/category-hub";
import { LAB_RULE, WEEKLY_SCHEDULE } from "@/data/courses/cyber-security/pathway";
import { COURSES, type CourseSlug } from "@/data/courses/registry";

const href = (slug: CourseSlug) => COURSES[slug].href;
const pdf = (name: string) => `https://www.cinutedigital.com/downloads/${name}.pdf`;

export const cyberSecurityHub: CategoryHubContent = {
  category: "cyber-security",
  sourceName: "Cyber Security Course Category Page",

  seo: {
    title: "Cyber Security Courses in Mumbai: 3 to 14 Months",
    description:
      "Compare 3 cyber security courses in Mumbai, 72 to 360 hours: foundation, SOC professional and master. Classroom at Mira Road or live online.",
    keywords: [
      "cyber security courses in mumbai",
      "cyber security courses",
      "cyber security course in mumbai",
      "cyber security course in mira road",
      "cyber security training institute in mumbai",
      "cyber security course duration",
    ],
    image: "/og-images/courses-og.webp",
  },

  heroImage: {
    src: "/events/one-day-program-mastering-automation-testing-and-crafting-your-path-to-proficiency/Royal-college-program.jpg",
    alt: "CDPL trainer teaching in a computer lab",
  },
  hero: {
    breadcrumb: "Cyber Security",
    badges: [
      { icon: "clock", text: "72 to 360 Hours" },
      { icon: "globe2", text: "Live Online & Classroom" },
      { icon: "graduationCap", text: "Beginner Friendly" },
    ],
    h1: "[[Cyber Security Courses]] in Mumbai",
    subtitle:
      "CDPL teaches **defensive** cyber security: how to watch systems, investigate alerts and respond to incidents. Choose a **3, 6 or 14-month** programme at 6 hours a week, at our Mira Road classroom or live online.",
    ctas: [
      { label: "Book a Free Demo", kind: "demo", primary: true },
      { label: "Compare the Courses", kind: "scroll", href: "compare" },
    ],
    highlights: [
      "Start without coding experience",
      "Supervised labs in a safe setup",
      "Weekday or weekend options",
      "A clear path from basics to SOC work",
    ],
  },

  courses: {
    heading: "Explore Our [[Cyber Security]] Courses",
    items: [
      {
        title: "Cybersecurity Foundation Programme",
        description: "A 3-month start for beginners: networking, Linux, Windows, common threats, security tools and SOC basics.",
        duration: "72 Hours",
        level: "Beginner",
        link: href("cyber-security-foundation-course"),
        features: ["Networking and Linux basics", "Wireshark and Nmap labs", "First look at SOC work"],
        syllabusLink: pdf("cybersecurity-foundation-programme"),
        icon: "Shield",
      },
      {
        title: "Cybersecurity Professional Programme",
        description: "Six months from the basics to SOC work: SIEM, network defence, vulnerability checks and incident response.",
        duration: "144 Hours",
        level: "Beginner",
        link: href("cyber-security-professional-course"),
        features: ["Foundation stage included", "Splunk and Microsoft Sentinel", "Alert and incident practice"],
        syllabusLink: pdf("cybersecurity-professional-programme"),
        icon: "Shield",
      },
      {
        title: "Master Cybersecurity Professional Programme",
        description: "The full syllabus over 14 months at 6 hours a week, with Python, web, cloud, identity and AI security.",
        duration: "360 Hours",
        level: "Beginner",
        link: href("cyber-security-master-program"),
        features: ["All three stages included", "Python, AWS and Azure", "Full SOC capstone"],
        syllabusLink: pdf("master-cybersecurity-professional-programme"),
        icon: "Shield",
      },
    ],
  },

  afterCourses: [
    {
      id: "compare",
      data: {
        heading: "Which Course [[Suits You]]?",
        intro: "All three take 6 hours a week. They differ in how long they run and how far they go.",
        extras: [
          {
            kind: "table",
            columns: ["Course", "Length", "Each week", "Total hours", "Choose it if"],
            rows: [
              [`[Foundation](${href("cyber-security-foundation-course")})`, "3 months", "6 hours", "72", "You are new and want to start small"],
              [`[Professional](${href("cyber-security-professional-course")})`, "6 months", "6 hours", "144", "You want a route towards a first SOC role"],
              [`[Master](${href("cyber-security-master-program")})`, "14 months", "6 hours", "360", "You want the full syllabus alongside work or college"],
            ],
          },
          WEEKLY_SCHEDULE,
        ],
        outro: "Weekday and weekend options depend on the batches running, so ask us before you enrol.",
        ctas: [{ label: "Help Me Choose", kind: "careerSession", modalTitle: "Find the right cyber security course" }],
      },
    },
  ],

  why: {
    eyebrow: "Cyber Security & SOC Skills",
    heading: "What You Will [[Learn]]",
    intro:
      "Six skills from our Foundation, Professional and Master programmes, from networks and operating systems to SIEM, vulnerability checks and cloud. Every point here comes straight from the course syllabus.",
    // Points are taken from the course syllabi in src/data/courses.
    cards: [
      {
        icon: "network",
        title: "Networking for Security",
        description: "Learn how data moves through a network and read it in a lab.",
        points: ["TCP/IP and the OSI model", "IPv4, IPv6 and subnetting", "DNS, DHCP, routing and common ports"],
        tools: ["Wireshark", "Nmap"],
        course: href("cyber-security-foundation-course"),
      },
      {
        icon: "terminal",
        title: "Linux and Windows Administration",
        description: "Work with users, permissions, logs and built-in security tools on both systems.",
        points: ["Users, permissions, processes and SSH", "PowerShell and Event Viewer", "Defender, firewall and Active Directory concepts"],
        tools: ["Ubuntu Linux", "Windows", "PowerShell", "VirtualBox"],
        course: href("cyber-security-foundation-course"),
      },
      {
        icon: "monitor",
        title: "SIEM and Alert Triage",
        description: "Search logs, build alerts and judge how serious an alert is.",
        points: ["Splunk SPL, dashboards and alerts", "Microsoft Sentinel and KQL fundamentals", "Triage, severity, playbooks and escalation"],
        tools: ["Splunk", "Microsoft Sentinel"],
        course: href("cyber-security-professional-course"),
      },
      {
        icon: "shield",
        title: "Network Defence and Detection",
        description: "Understand firewalls and intrusion alerts and how a network is split up safely.",
        points: ["Firewalls and access rules", "IDS and IPS with Snort or Suricata", "VPN, segmentation and Zero Trust"],
        tools: ["Snort", "Wireshark"],
        course: href("cyber-security-professional-course"),
      },
      {
        icon: "clipboardCheck",
        title: "Vulnerability Assessment",
        description: "Scan a lab system, rank what you find and check that the fix worked.",
        points: ["Nessus or OpenVAS scans", "Validating and prioritising findings", "Retesting and reporting"],
        tools: ["Nessus", "Nmap"],
        course: href("cyber-security-master-program"),
      },
      {
        icon: "cloud",
        title: "Python and Cloud Security",
        description: "Automate log checks in Python and review access and settings in AWS and Azure.",
        points: ["Python fundamentals and parsing security logs", "AWS and Azure basics", "Access, logging and configuration review"],
        tools: ["Python", "AWS", "Azure"],
        course: href("cyber-security-master-program"),
      },
    ],
    ctas: [{ label: "Explore Cyber Security Courses", kind: "scroll", href: "courses" }],
  },

  path: {
    heading: "The [[Learning Path]]",
    intro: "Each stage builds on the one before. The Professional and Master programmes already include the earlier stages.",
    stages: [
      {
        title: "Foundation",
        description: "How networks, Linux and Windows work, what attacks look like and what a SOC does.",
        topics: ["Networking", "Linux", "Windows", "Wireshark", "Nmap", "SOC basics"],
        courses: [{ title: "Foundation Programme", href: href("cyber-security-foundation-course") }],
      },
      {
        title: "Professional",
        description: "The daily work of a security analyst: search logs, check alerts, find weaknesses and respond.",
        topics: ["SIEM", "Splunk", "Microsoft Sentinel", "IDS/IPS", "Vulnerability assessment", "Incident response"],
        courses: [{ title: "Professional Programme", href: href("cyber-security-professional-course") }],
      },
      {
        title: "Master",
        description: "Wider skills across code, web, cloud and identity, finishing with a full simulated SOC incident.",
        topics: ["Python", "Web and API security", "AWS and Azure", "IAM", "AI security", "SOC capstone"],
        courses: [{ title: "Master Programme", href: href("cyber-security-master-program") }],
      },
    ],
    outro: LAB_RULE,
  },

  testimonials: {
    heading: "What Learners Say About [[CDPL]]",
    intro: "These Google reviews come from learners on our other courses.",
  },

  // Projects, tools and levels come from the project sections of the course pages in src/data/courses.
  showcase: {
    eyebrow: "Lab Projects",
    heading: "Hands-On [[Cyber Security Projects]]",
    intro:
      "Three lab projects from our programmes, with what you investigate, the tools you use and the work you keep to show in interviews.",
    items: [
      {
        title: "Network Discovery and Packet Check",
        meta: "Foundation · Network lab",
        description: "Find the machines on a lab network and look at the traffic between them with Nmap and Wireshark.",
        deliverables: ["A list of machines found on the lab network", "A review of the traffic between them", "Notes on what you found"],
        tools: ["Nmap", "Wireshark"],
        image: {
          src: "/images/projects/network-discovery.webp",
          alt: "Network cables plugged into a patch panel",
        },
      },
      {
        title: "Alert Investigation",
        meta: "Professional · SIEM investigation",
        description: "Investigate a simulated alert in a SIEM and write up your triage and escalation notes.",
        deliverables: ["A simulated alert investigated in a SIEM", "Triage notes", "Escalation notes"],
        tools: ["SIEM"],
        image: {
          src: "/images/projects/alert-investigation.webp",
          alt: "Server racks full of network cables",
        },
      },
      {
        title: "Vulnerability and Retest Report",
        meta: "Master · Vulnerability report",
        description: "Scan a lab system, rank the fixes and retest to prove they worked.",
        deliverables: ["Scan results from a lab system", "Findings ranked by priority", "A retest showing the fixes worked"],
        tools: ["Nessus", "Nmap"],
        image: {
          src: "/images/projects/vulnerability-report.webp",
          alt: "Padlock on a computer keyboard",
        },
      },
    ],
  },

  faq: {
    items: [
      {
        question: "Which cyber security course should a beginner choose?",
        answer:
          "All three start from the basics. Choose the 3-month Foundation programme to try the subject first, or a longer one if you already know you want a security role.",
      },
      {
        question: "How long does it take to learn cyber security?",
        answer:
          "Our courses run from 72 hours over 3 months to 360 hours over 14 months, at 6 hours a week. The 6-month programme is the one aimed at first SOC roles.",
      },
      {
        question: "Can I learn cyber security from a non-IT background?",
        answer: "Yes. You do not need coding or security experience to start. Every course begins with security basics, networking, Linux and Windows.",
      },
      {
        question: "Is this an ethical hacking course?",
        answer: "No. These are defensive courses focused on the work of a Security Operations Centre (SOC).",
      },
      {
        question: "Can I study at the weekend?",
        answer:
          "All three programmes are planned with a weekend option: 3 hours on Saturday and 3 hours on Sunday. It depends on the batches running, so ask us first.",
      },
      {
        question: "Do you guarantee a job?",
        answer: "No. We help you prepare with resume guidance, portfolio work and mock interviews, but we do not guarantee a job or a salary.",
      },
    ],
  },

  cta: {
    heading: "Not Sure [[Where to Start]]?",
    intro: "Book a free demo, or message us and we will help you pick the right course.",
    actions: [
      { label: "Book a Free Demo", kind: "demo", primary: true },
      { label: "WhatsApp Us", kind: "whatsapp" },
    ],
  },
};
