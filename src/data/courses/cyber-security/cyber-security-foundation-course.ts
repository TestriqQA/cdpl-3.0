import type { CourseContent } from "@/types/course-page";
import { CYBER_SECURITY_FOUNDATION_FAQS } from "@/data/courses/cyber-security/faqs/cyber-security-foundation-course";
import { CAMPUS_LOCATION, LAB_RULE, PATHWAY_TABLE, WEEKLY_SCHEDULE, tools } from "@/data/courses/cyber-security/pathway";

export const cyberSecurityFoundationCourse: CourseContent = {
  slug: "cyber-security-foundation-course",
  courseName: "Cybersecurity Foundation Programme",
  sourceName: "Cybersecurity Foundation Programme Page",

  navLabels: {
    "program-stats": "Key Numbers",
    "why-master-program": "What You Learn",
    career: "Next Steps",
    "who-should-enroll": "Who Can Join",
  },

  seo: {
    title: "Cyber Security Foundation Course, 3 Months, Mumbai | CDPL",
    description:
      "72-hour cyber security foundation course for beginners: networking, Linux, Windows, threats and SOC basics. 6 hours a week at Mira Road or live online.",
    keywords: [
      "cyber security foundation course",
      "cyber security basic course",
      "3 month cyber security course",
      "cyber security course for beginners in mumbai",
      "cyber security weekend classes",
    ],
    image: "/og-images/courses-og.webp",
  },

  schema: {
    name: "Cybersecurity Foundation Programme",
    description:
      "A 72-hour, 3-month cyber security course for beginners at Cinute Digital (CDPL), covering security principles, networking, Linux, Windows, common threats, security tools and an introduction to SOC work.",
    duration: "PT72H",
    program: {
      programType: "Foundation Programme",
      timeToComplete: "P3M",
      occupationalCategory: "Information Security Analyst",
    },
    learningOutcomes: [
      "Explain core cyber security concepts and threats",
      "Understand networking fundamentals and common network services",
      "Work with basic Linux and Windows administration tools and logs",
      "Use introductory security tools in a controlled lab",
      "Explain basic SOC alert handling and escalation",
    ],
    howTo: {
      name: "How to enrol in the Cybersecurity Foundation Programme",
      description: "The steps to join the 3-month Cybersecurity Foundation Programme.",
      steps: [
        { name: "Read the syllabus", text: "Go through the 10 modules and the hours for each one on this page." },
        { name: "Talk to a counsellor", text: "Ask about the next batch, the fee and the computer you need." },
        { name: "Choose how you attend", text: "Pick weekday or weekend sessions, in the classroom or live online." },
      ],
    },
  },

  hero: {
    breadcrumb: "Cybersecurity Foundation Programme",
    badges: [
      { icon: "clock", text: "72 Hours · 3 Months" },
      { icon: "globe2", text: "Live Online & Classroom" },
      { icon: "graduationCap", text: "For Beginners" },
    ],
    h1: "Cyber Security [[Foundation Course]] for Beginners",
    subtitle:
      "Learn the networking, Linux, Windows and security basics that every cyber security job is built on. **72 guided hours over 3 months, 6 hours a week**, at our Mira Road classroom or live online.",
    description:
      "The **Cybersecurity Foundation Programme** is the first stage of CDPL's cyber security pathway. It gives you the groundwork to continue into SOC and security analyst training.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in the Cybersecurity Foundation Programme" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum" },
    ],
    highlights: [
      "Starts from the basics",
      "Guided labs in a safe, isolated setup",
      "Weekday or weekend sessions",
      "First stage of a 3-step pathway",
    ],
    featuresTitle: "Key facts about the programme",
    features: [
      { icon: "clock", title: "3 Months", description: "72 hours, 6 hours a week" },
      { icon: "terminal", title: "Main Tools", description: "Ubuntu Linux, Windows 10/11, Wireshark, Nmap" },
      { icon: "fileText", title: "You Finish With", description: "Your own virtual lab and a security observation report" },
      { icon: "calendar", title: "Next Batch", description: "Ask us for the next batch date" },
    ],
  },

  stats: {
    heading: "The Programme [[in Numbers]]",
    items: [
      { value: "72 hours", label: "Guided Learning", note: "Trainer demos, guided labs and review" },
      { value: "10 modules", label: "Security Basics to SOC Fundamentals" },
      { value: "3 months", label: "Program Duration", note: "6 hours a week" },
      { value: "26 hours", label: "Networking, Linux & Windows" },
      { value: "8 hours", label: "Integrated Practical Labs" },
    ],
  },

  why: {
    heading: "What Will You [[Be Able to Do]]?",
    intro: "Security work makes sense only when you know how normal systems behave. This programme builds that base first.",
    cards: [
      { icon: "shield", title: "Explain the Threats", description: "Describe common attacks, how they start and the basic ways to defend against them." },
      { icon: "network", title: "Understand Networks", description: "Follow how data moves through a network, and what DNS, DHCP, ports and routing do." },
      { icon: "terminal", title: "Use Linux and Windows", description: "Work with basic admin tools, users, permissions and logs on both systems." },
      { icon: "search", title: "Read What Tools Show", description: "Use Nmap and Wireshark in a lab and understand the results." },
      { icon: "monitor", title: "Follow a SOC Alert", description: "Know how a Security Operations Centre (SOC) sorts an alert and passes it on." },
      { icon: "fileText", title: "Write It Down", description: "Record what you observed in a short, clear technical report." },
    ],
  },

  curriculum: {
    heading: "Foundation [[Curriculum]]",
    intro: "**10 modules, 72 hours.** Each one mixes explanation, a trainer demonstration and a guided lab.",
    modules: [
      { title: "Introduction to cyber security", duration: "8 hours", topics: ["Security principles", "Attack surfaces and the threat lifecycle", "Defensive security", "Safe working practices"] },
      { title: "Computer networking", duration: "12 hours", topics: ["TCP/IP and the OSI model", "IPv4, IPv6 and subnetting", "DNS and DHCP", "Routing, switching and common ports"] },
      { title: "Linux administration", duration: "8 hours", topics: ["Installation and the filesystem", "Users and permissions", "Processes, SSH and logs", "Bash basics and hardening"] },
      { title: "Windows administration", duration: "6 hours", topics: ["Users, groups and services", "PowerShell and Event Viewer", "Defender and firewall", "Active Directory concepts"] },
      { title: "Cyber security threats, attacks and vulnerabilities", duration: "10 hours", topics: ["Malware, phishing and credential attacks", "Network and web threats", "CVE, CWE and CVSS", "Threat modelling and MITRE ATT&CK"] },
      { title: "Security tools", duration: "6 hours", topics: ["Nmap, Wireshark and tcpdump", "Netcat and OpenSSL", "Hashing", "First vulnerability scans"] },
      { title: "Cryptography and data security", duration: "4 hours", topics: ["Encryption and hashing", "Digital signatures and certificates", "PKI and TLS"] },
      { title: "SOC fundamentals", duration: "6 hours", topics: ["SOC roles and levels", "Events, alerts and incidents", "Triage and severity", "Playbooks and escalation"] },
      { title: "Integrated practical labs", duration: "8 hours", topics: ["Building a virtual lab", "Endpoint and network setup", "Packet analysis", "Hardening and alert triage"] },
      { title: "Career preparation", duration: "4 hours", topics: ["Security roles explained", "Resume and GitHub portfolio", "Interview practice", "Your learning roadmap"] },
    ],
    moduleNote: LAB_RULE,
    ctas: [
      { label: "Book a Free Demo", kind: "demo" },
      { label: "Download Syllabus", kind: "syllabus" },
    ],
  },

  tools: {
    heading: "[[Tools]] You'll Use",
    intro: "A small set of everyday tools, used in an authorised lab.",
    items: tools("wireshark", "nmap", "ubuntu", "windows", "virtualbox"),
  },

  roadmap: {
    heading: "Where This Fits in the [[Pathway]]",
    intro: "Foundation is stage one. The next two programmes build on it.",
    steps: [
      { title: "Foundation", duration: "3 months", description: "72 hours: networking, Linux, Windows, threats, tools and SOC basics" },
      { title: "Professional", duration: "6 months", description: "144 hours in total, adding SIEM, network defence and incident response" },
      { title: "Master", duration: "14 months", description: "360 hours in total, adding Python, web, cloud and a SOC capstone" },
    ],
    extras: [PATHWAY_TABLE],
  },

  projects: {
    heading: "What You'll [[Practise]]",
    intro: "Four pieces of work you can keep in your portfolio.",
    items: [
      { icon: "server", title: "Your Own Virtual Lab", description: "Set up Linux and Windows machines you can practise on safely.", tags: ["VirtualBox or VMware", "Ubuntu Linux"] },
      { icon: "search", title: "Network Discovery and Packet Check", description: "Find the machines on a lab network and look at the traffic between them.", tags: ["Nmap", "Wireshark"] },
      { icon: "activity", title: "Log Review", description: "Read Windows Event Viewer and Linux logs, and pick out sample events.", tags: ["Windows Event Viewer", "Linux logs"] },
      { icon: "fileText", title: "Security Observation Report", description: "Write a basic report on the threats you found and what they mean." },
    ],
  },

  testimonials: {
    heading: "What Learners Say About [[CDPL]]",
    intro: "These Google reviews come from learners on our other courses.",
  },

  career: {
    heading: "What Comes [[Next]]?",
    intro:
      "Foundation prepares you for further study. **On its own, it is not a complete job qualification**, so treat it as the first step towards these roles.",
    rolesTitle: "Roles the Pathway Leads Towards",
    roles: ["SOC Analyst (L1)", "Junior Cybersecurity Analyst", "IT Security Support"],
    outro:
      "Ready for the next stage? See the [Cybersecurity Professional Programme](/courses/cyber-security-courses/cyber-security-professional-course).",
    ctas: [{ label: "Talk to a Counsellor", kind: "careerSession" }],
  },

  audience: {
    heading: "Who Should [[Join]]?",
    intro: "Start here if you are new to IT or to cyber security.",
    items: [
      { icon: "users", title: "Beginners", description: "You want to understand cyber security before committing to a longer course." },
      { icon: "book", title: "College Students", description: "6 hours a week, on weekdays or weekends." },
      { icon: "graduationCap", title: "Fresh Graduates", description: "Practical lab work to add to your degree." },
      { icon: "briefcase", title: "Moving into IT", description: "A clear first step into networking, systems and security." },
    ],
    extras: [WEEKLY_SCHEDULE],
    ctas: [{ label: "Enroll Now", kind: "enroll" }],
  },

  location: CAMPUS_LOCATION,

  faq: {
    intro: "Clear answers about the schedule, level and what comes next",
    items: CYBER_SECURITY_FOUNDATION_FAQS,
  },

  cta: {
    heading: "Take Your First Step into [[Cyber Security]]",
    intro: "Book a free demo, or walk in to the Mira Road campus and ask us which stage suits you.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Book a Free Demo", kind: "demo" },
      { label: "WhatsApp Us", kind: "whatsapp" },
    ],
    highlights: [
      { icon: "clock", title: "72 Hours, 3 Months", description: "6 hours a week" },
      { icon: "calendar", title: "Weekday or Weekend", description: "Subject to batch availability" },
      { icon: "check", title: "Starts from the Basics", description: "Made for beginners" },
    ],
    footnotes: [{ icon: "mapPin", text: "Mira Road, Maharashtra · Live Online & Classroom" }],
  },
};
