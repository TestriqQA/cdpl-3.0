import type { CourseContent } from "@/types/course-page";
import { CYBER_SECURITY_MASTER_FAQS } from "@/data/courses/cyber-security/faqs/cyber-security-master-program";
import { CAMPUS_LOCATION, LAB_RULE, PATHWAY_TABLE, WEEKLY_SCHEDULE, tools } from "@/data/courses/cyber-security/pathway";

// The brochure's module table lists the third stage only (216 hours), so the
// first two stages are one card each here.
export const cyberSecurityMasterProgram: CourseContent = {
  slug: "cyber-security-master-program",
  courseName: "Master Cybersecurity Professional Programme",
  sourceName: "Master Cybersecurity Professional Programme Page",

  navLabels: {
    "program-stats": "Key Numbers",
    "why-master-program": "What You Learn",
    career: "Careers",
    "who-should-enroll": "Who Can Join",
  },

  seo: {
    title: "Master Cyber Security Program, 14 Months, Mumbai | CDPL",
    description:
      "360-hour master cyber security program over 14 months: SOC, SIEM, Python, web, cloud, IAM and AI security. 6 hours a week, weekday or weekend sessions.",
    keywords: [
      "master program in cyber security",
      "advanced cyber security course",
      "cyber security course for working professionals",
      "weekend cyber security course",
      "cloud security course in mumbai",
      "1 year cyber security course",
    ],
    image: "/og-images/courses-og.webp",
  },

  schema: {
    name: "Master Cybersecurity Professional Programme",
    description:
      "A 360-hour, 14-month cyber security programme at Cinute Digital (CDPL), planned at 6 hours a week. It covers foundations, SOC and SIEM, incident response, Python, web and API security, cloud security, identity management and AI security, ending in a simulated SOC incident capstone.",
    duration: "PT360H",
    program: {
      programType: "Master Professional Programme",
      timeToComplete: "P14M",
      occupationalCategory: "Information Security Analyst",
    },
    learningOutcomes: [
      "Perform SOC monitoring, SIEM searches, alert triage and escalation",
      "Review network security, vulnerability findings and incident evidence",
      "Build Python tools for log analysis",
      "Assess web, API and cloud security in a controlled lab",
      "Apply identity and access management principles",
      "Complete a simulated SOC incident capstone",
    ],
    howTo: {
      name: "How to enrol in the Master Cybersecurity Professional Programme",
      description: "The steps to join the 14-month Master Cybersecurity Professional Programme.",
      steps: [
        { name: "Read the syllabus", text: "Go through the three stages and the hours for each module on this page." },
        { name: "Talk to a counsellor", text: "Ask about the next batch, the fee and the computer you need." },
        { name: "Choose how you attend", text: "Pick weekday or weekend sessions, in the classroom or live online." },
      ],
    },
  },

  hero: {
    breadcrumb: "Master Cybersecurity Programme",
    badges: [
      { icon: "clock", text: "360 Hours · 14 Months" },
      { icon: "calendar", text: "6 Hours a Week" },
      { icon: "globe2", text: "Live Online & Classroom" },
      { icon: "briefcase", text: "Placement Support" },
    ],
    h1: "[[Master Program]] in Cyber Security, Planned Around Your Week",
    subtitle:
      "The complete pathway, from networking basics to cloud security and a full SOC capstone. **360 guided hours over 14 months, at 6 hours a week**, at our Mira Road classroom or live online.",
    description:
      "The **Master Cybersecurity Professional Programme** includes the Foundation and Professional stages, then adds Python, deeper web and API security, cloud, identity management and AI security.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in the Master Cybersecurity Professional Programme" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum" },
    ],
    highlights: [
      "All three stages in one programme",
      "Weekday or weekend sessions",
      "Python taught from the fundamentals",
      "Six pieces of portfolio work",
    ],
    featuresTitle: "Key facts about the programme",
    features: [
      { icon: "clock", title: "14 Months", description: "360 hours, about 60 teaching weeks with planned breaks" },
      { icon: "terminal", title: "Main Tools", description: "Splunk, Microsoft Sentinel, Burp Suite, Python, AWS, Azure" },
      { icon: "fileText", title: "You Finish With", description: "Six portfolio pieces, ending in a SOC incident report" },
      { icon: "calendar", title: "Next Batch", description: "Ask us for the next batch date" },
    ],
  },

  stats: {
    heading: "The Programme [[in Numbers]]",
    items: [
      { value: "360 hours", label: "Guided Learning", note: "72 + 72 + 216 across three stages" },
      { value: "3 stages", label: "Foundation, Professional, Master" },
      { value: "14 months", label: "Program Duration", note: "6 hours a week" },
      { value: "52 hours", label: "Master-Stage Labs & Capstone" },
      { value: "20 hours", label: "Python for Security" },
      { value: "18 hours", label: "Cloud Security" },
    ],
  },

  why: {
    heading: "What Does the [[Master Stage]] Add?",
    intro: "The first two stages prepare you for SOC work. The third widens your skills across the systems a security team has to protect.",
    cards: [
      { icon: "code", title: "Python for Security", description: "Write small tools that read logs and speed up routine checks." },
      { icon: "bug", title: "Web and API Security", description: "Test deliberately vulnerable apps against the **OWASP Top 10**." },
      { icon: "cloud", title: "Cloud Security", description: "Review access, logging and settings in **AWS** and **Microsoft Azure**." },
      { icon: "key", title: "Identity and Access", description: "Apply MFA, single sign-on, least privilege and access reviews." },
      { icon: "brainCircuit", title: "AI Security", description: "Use AI to summarise logs safely, and recognise risks such as prompt injection." },
      { icon: "trophy", title: "A Full SOC Capstone", description: "Handle one simulated incident from the first alert to the final report." },
    ],
  },

  curriculum: {
    heading: "Master [[Curriculum]]",
    intro:
      "**360 hours in three stages.** The first two cards are the earlier stages. The rest is the 216-hour Master stage, which goes deeper into the core subjects and adds new ones.",
    modules: [
      { title: "Stage 1: Foundation (months 1–3)", duration: "72 hours", topics: ["Security basics and networking", "Linux and Windows", "Threats, tools and cryptography", "SOC fundamentals and first labs"] },
      { title: "Stage 2: Professional (months 4–6)", duration: "72 hours", topics: ["SOC operations and SIEM", "Network defence", "Vulnerability assessment", "Incident response"] },
      { title: "Networking", duration: "6 hours", topics: ["TCP/IP, IPv4 and IPv6", "Subnetting, DNS and DHCP", "Routing, switching and packet flow"] },
      { title: "Linux administration", duration: "6 hours", topics: ["Users, permissions and processes", "SSH and logs", "Bash and hardening"] },
      { title: "Windows administration", duration: "6 hours", topics: ["PowerShell and Event Viewer", "Defender and firewall", "Active Directory concepts"] },
      { title: "Threats, attacks and vulnerabilities", duration: "6 hours", topics: ["Network, web and credential attacks", "CVE, CWE and CVSS", "Threat modelling and MITRE ATT&CK"] },
      { title: "Security tools", duration: "6 hours", topics: ["Nmap, Wireshark and tcpdump", "Netcat, hashing and OpenSSL", "Vulnerability scanning basics"] },
      { title: "Cryptography and data security", duration: "4 hours", topics: ["Encryption, hashes and salting", "Certificates, PKI and TLS"] },
      { title: "Risk management and governance", duration: "4 hours", topics: ["Assessing and treating risk", "ISO/IEC 27001 and 27002 overview", "India's DPDP Act overview"] },
      { title: "SOC operations", duration: "4 hours", topics: ["Triage, severity and playbooks", "Ticket lifecycle and escalation"] },
      { title: "SIEM with Splunk and Microsoft Sentinel", duration: "12 hours", topics: ["Collecting and parsing logs", "Splunk SPL, dashboards and alerts", "Microsoft Sentinel and KQL"] },
      { title: "Network security and intrusion detection", duration: "12 hours", topics: ["Firewalls and access rules", "Snort or Suricata", "Packet inspection", "VPN, segmentation and Zero Trust"] },
      { title: "Vulnerability assessment", duration: "10 hours", topics: ["Nessus or OpenVAS scans", "Validating and prioritising findings", "Retesting and reporting"] },
      { title: "Incident response and digital forensics", duration: "14 hours", topics: ["Containment", "Evidence and chain of custody", "Windows and Linux log investigation", "Root-cause analysis"] },
      { title: "Python for cyber security", duration: "20 hours", topics: ["Python fundamentals", "Files, regex, CSV and JSON", "Parsing security logs", "Defensive automation"] },
      { title: "Web and API security", duration: "16 hours", topics: ["Sessions and authentication", "OWASP Top 10", "Injection, XSS, CSRF and SSRF", "API risks and Burp Suite labs"] },
      { title: "Cloud security", duration: "18 hours", topics: ["IaaS, PaaS and SaaS", "Shared responsibility", "AWS and Azure basics", "Access, logging and configuration review"] },
      { title: "Identity and access management", duration: "10 hours", topics: ["MFA, SSO and federation", "RBAC, ABAC and least privilege", "Privileged access and access reviews"] },
      { title: "AI in cyber security", duration: "8 hours", topics: ["AI in SOC work", "Summarising logs safely", "Prompt injection and data leakage", "Checking AI output"] },
      { title: "Integrated labs and capstone", duration: "52 hours", topics: ["Building and hardening a lab network", "SIEM and alert triage", "Web, API and cloud labs", "Full SOC capstone"] },
      { title: "Career preparation", duration: "2 hours", topics: ["Resume and portfolio", "Interview practice", "Learning roadmap"] },
    ],
    moduleNote: LAB_RULE,
    ctas: [
      { label: "Book a Free Demo", kind: "demo" },
      { label: "Download Syllabus", kind: "syllabus" },
    ],
  },

  tools: {
    heading: "[[Tools]] You'll Use",
    intro: "Learning environments for **SIEM**, network, web, cloud and scripting work, all in authorised labs.",
    items: tools(
      "splunk", "sentinel", "wireshark", "tcpdump", "nmap", "snort", "nessus", "burp", "postman",
      "kali", "ubuntu", "windowsServer", "virtualbox", "aws", "azure", "python",
    ),
  },

  roadmap: {
    heading: "Your [[Learning Path]], Stage by Stage",
    intro: "Three stages, each building on the one before.",
    steps: [
      { title: "Stage 1: Foundation", duration: "3 months", description: "72 hours: networking, Linux, Windows, threats, tools and SOC basics" },
      { title: "Stage 2: Professional", duration: "3 months", description: "72 hours: SOC, SIEM, network defence, vulnerability checks, incident response" },
      { title: "Stage 3: Master", duration: "8 months", description: "216 hours: Python, web, cloud, identity, AI, integrated labs and the capstone" },
    ],
    extras: [
      PATHWAY_TABLE,
      {
        kind: "table",
        title: "How you are assessed",
        columns: ["Area", "Weight"],
        rows: [
          ["Practical labs", "30%"],
          ["Theory and knowledge checks", "20%"],
          ["Reports and assignments", "20%"],
          ["SOC capstone", "20%"],
          ["Professional readiness", "10%"],
        ],
      },
    ],
    outro: "To complete the programme you need **70% overall, at least 60% in practical labs, and a completed capstone**.",
  },

  projects: {
    heading: "Build a [[Security Portfolio]]",
    intro: "Six pieces of work that show the **range of what you can do**.",
    items: [
      { icon: "clipboardCheck", title: "Vulnerability and Retest Report", description: "Scan a lab system, rank the fixes and prove they worked.", tags: ["Nessus or OpenVAS", "Nmap"] },
      { icon: "search", title: "Multi-Source SIEM Investigation", description: "Connect Windows, Linux and network logs to explain one event.", tags: ["Splunk", "Microsoft Sentinel"] },
      { icon: "code", title: "Python Log Tool", description: "Build a script that reads logs or adds useful detail to an alert.", tags: ["Python"] },
      { icon: "bug", title: "Web and API Assessment", description: "Assess deliberately vulnerable lab apps and write up what you find.", tags: ["Burp Suite Community"] },
      { icon: "cloud", title: "Cloud Access Review", description: "Check access permissions and settings in a cloud lab.", tags: ["AWS", "Microsoft Azure"] },
      { icon: "fileText", title: "SOC Incident Capstone", description: "Investigate one simulated incident end to end and report it.", tags: ["SIEM"] },
    ],
  },

  testimonials: {
    heading: "What Learners Say About [[CDPL]]",
    intro: "These Google reviews come from learners on our other courses.",
  },

  career: {
    heading: "[[Roles]] You Can Work Towards",
    intro: "The wider syllabus opens more **entry-level** directions. How ready you are depends on the skills you can show.",
    rolesTitle: "Roles to Target",
    roles: [
      "SOC Analyst (L1)",
      "Junior Cybersecurity Analyst",
      "Vulnerability Assessment Analyst",
      "Incident Response Associate",
      "Information Security / GRC Associate",
      "Network & Cloud Security Operations",
      "Application & API Security Analyst",
    ],
    rolesBadges: ["Resume Guidance", "LinkedIn Guidance", "Portfolio Documentation", "Interview Practice", "Mock Interviews"],
    outro:
      "Career preparation can include everything ticked above, plus information about hiring opportunities. **We do not guarantee a job or a salary.**",
    ctas: [{ label: "Talk to a Counsellor", kind: "careerSession" }],
  },

  audience: {
    heading: "Who Should [[Join]]?",
    intro: "Choose this if you want the full syllabus but can only give a few hours a week.",
    items: [
      { icon: "briefcase", title: "Working Professionals", description: "6 hours a week, with a weekend option." },
      { icon: "users", title: "Beginners", description: "You start from the basics and build up over three stages." },
      { icon: "graduationCap", title: "Graduates", description: "A complete pathway with a portfolio at the end." },
      { icon: "server", title: "IT Professionals", description: "Planned upskilling across defensive security." },
    ],
    extras: [WEEKLY_SCHEDULE],
    ctas: [{ label: "Enroll Now", kind: "enroll" }],
  },

  location: CAMPUS_LOCATION,

  faq: {
    intro: "Clear answers about the schedule, stages, assessment and careers",
    items: CYBER_SECURITY_MASTER_FAQS,
  },

  cta: {
    heading: "Start the Full [[Cyber Security]] Pathway",
    intro: "Book a free demo, or walk in to the Mira Road campus and ask us which programme fits your week.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Book a Free Demo", kind: "demo" },
      { label: "WhatsApp Us", kind: "whatsapp" },
    ],
    highlights: [
      { icon: "clock", title: "360 Hours, 14 Months", description: "6 hours a week" },
      { icon: "calendar", title: "Weekday or Weekend", description: "Subject to batch availability" },
      { icon: "check", title: "Placement Support", description: "Resume, portfolio, mock interviews" },
    ],
    footnotes: [{ icon: "mapPin", text: "Mira Road, Maharashtra · Live Online & Classroom" }],
  },
};
