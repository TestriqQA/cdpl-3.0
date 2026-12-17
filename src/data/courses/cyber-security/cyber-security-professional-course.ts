import type { CourseContent } from "@/types/course-page";
import { CYBER_SECURITY_PROFESSIONAL_FAQS } from "@/data/courses/cyber-security/faqs/cyber-security-professional-course";
import { CAMPUS_LOCATION, LAB_RULE, PATHWAY_TABLE, WEEKLY_SCHEDULE, tools } from "@/data/courses/cyber-security/pathway";

// The brochure's module table lists the second stage only (72 of the 144
// hours), so the Foundation stage is one card here.
export const cyberSecurityProfessionalCourse: CourseContent = {
  slug: "cyber-security-professional-course",
  courseName: "Cybersecurity Professional Programme",
  sourceName: "Cybersecurity Professional Programme Page",

  navLabels: {
    "program-stats": "Key Numbers",
    "why-master-program": "What You Learn",
    career: "Careers",
    "who-should-enroll": "Who Can Join",
  },

  seo: {
    title: "Cyber Security Professional Course, 6 Months, Mumbai | CDPL",
    description:
      "144-hour cyber security professional course: SOC, SIEM, Splunk, Sentinel, vulnerability checks and incident response. 6 hours a week, classroom or online.",
    keywords: [
      "cyber security professional course",
      "6 month cyber security course",
      "siem training",
      "soc training in mumbai",
      "incident response course",
      "part time cyber security course",
    ],
    image: "/og-images/courses-og.webp",
  },

  schema: {
    name: "Cybersecurity Professional Programme",
    description:
      "A 144-hour, 6-month cyber security programme at Cinute Digital (CDPL). It starts with a 72-hour Foundation stage and adds SOC operations, SIEM, network defence, vulnerability assessment and incident response.",
    duration: "PT144H",
    program: {
      programType: "Professional Programme",
      timeToComplete: "P6M",
      occupationalCategory: "Information Security Analyst",
    },
    learningOutcomes: [
      "Triage alerts and follow SOC escalation steps",
      "Use Splunk SPL and Microsoft Sentinel KQL fundamentals",
      "Interpret network security and IDS/IPS events",
      "Run authorised vulnerability assessments and document fixes",
      "Follow incident response steps and write investigation notes",
    ],
    howTo: {
      name: "How to enrol in the Cybersecurity Professional Programme",
      description: "The steps to join the 6-month Cybersecurity Professional Programme.",
      steps: [
        { name: "Read the syllabus", text: "Go through both stages and the hours for each module on this page." },
        { name: "Talk to a counsellor", text: "Ask about the next batch, the fee and the computer you need." },
        { name: "Choose how you attend", text: "Pick weekday or weekend sessions, in the classroom or live online." },
      ],
    },
  },

  hero: {
    breadcrumb: "Cybersecurity Professional Programme",
    badges: [
      { icon: "clock", text: "144 Hours · 6 Months" },
      { icon: "globe2", text: "Live Online & Classroom" },
      { icon: "shieldCheck", text: "SOC & SIEM Focus" },
      { icon: "briefcase", text: "Placement Support" },
    ],
    h1: "Cyber Security [[Professional Course]]: SOC, SIEM and Incident Response",
    subtitle:
      "Go from the basics to handling alerts: search logs in a SIEM, check for weaknesses and respond to incidents. **144 guided hours over 6 months, 6 hours a week**, at our Mira Road classroom or live online.",
    description:
      "The **Cybersecurity Professional Programme** is the second stage of CDPL's cyber security pathway. The 72-hour Foundation stage is included, so you do not need to take it separately.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in the Cybersecurity Professional Programme" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum" },
    ],
    highlights: [
      "Foundation stage included",
      "Splunk and Microsoft Sentinel practice",
      "Weekday or weekend sessions",
      "Reports you can show in interviews",
    ],
    featuresTitle: "Key facts about the programme",
    features: [
      { icon: "clock", title: "6 Months", description: "144 hours, 6 hours a week" },
      { icon: "terminal", title: "Main Tools", description: "Splunk, Microsoft Sentinel, Wireshark, Nmap, Nessus or OpenVAS" },
      { icon: "fileText", title: "You Finish With", description: "Alert triage notes, a vulnerability report and an incident exercise" },
      { icon: "calendar", title: "Next Batch", description: "Ask us for the next batch date" },
    ],
  },

  stats: {
    heading: "The Programme [[in Numbers]]",
    items: [
      { value: "144 hours", label: "Guided Learning", note: "72 Foundation + 72 Professional" },
      { value: "2 stages", label: "Foundation, then Professional" },
      { value: "6 months", label: "Program Duration", note: "6 hours a week" },
      { value: "12 hours", label: "SIEM: Splunk & Sentinel" },
      { value: "5 tasks", label: "Practical Work for Your Portfolio" },
    ],
  },

  why: {
    heading: "What Will You [[Be Able to Do]]?",
    intro: "The second stage is about the daily work of a **Security Operations Centre (SOC)**: seeing an alert, checking it and acting on it.",
    cards: [
      { icon: "monitor", title: "Triage Alerts", description: "Judge how serious an alert is, and when to pass it to a senior analyst." },
      { icon: "database", title: "Search Logs in a SIEM", description: "Use **Splunk SPL** and **Microsoft Sentinel KQL** to find what happened." },
      { icon: "network", title: "Read Network Events", description: "Understand firewall, IDS and IPS alerts and the traffic behind them." },
      { icon: "clipboardCheck", title: "Check for Weaknesses", description: "Run authorised scans, confirm what is real and track the fix." },
      { icon: "zap", title: "Respond to Incidents", description: "Follow the steps to contain an incident and protect the evidence." },
      { icon: "fileText", title: "Write Clear Notes", description: "Record your investigation so another analyst can pick it up." },
    ],
  },

  curriculum: {
    heading: "Professional [[Curriculum]]",
    intro: "**144 hours in two stages.** The first card is the Foundation stage. The rest is the 72-hour Professional stage.",
    modules: [
      { title: "Stage 1: Foundation (months 1–3)", duration: "72 hours", topics: ["Security basics and networking", "Linux and Windows", "Threats, tools and cryptography", "SOC fundamentals and first labs"] },
      { title: "Networking for analysts", duration: "6 hours", topics: ["TCP/IP, IPv4 and IPv6", "Subnetting, DNS and DHCP", "Routing, switching and packet flow"] },
      { title: "Linux administration", duration: "6 hours", topics: ["Users, permissions and processes", "SSH and logs", "Bash and hardening"] },
      { title: "Windows administration", duration: "4 hours", topics: ["PowerShell and Event Viewer", "Defender and firewall", "Active Directory concepts"] },
      { title: "Threats, attacks and vulnerabilities", duration: "4 hours", topics: ["Malware, phishing and credential attacks", "CVE, CWE and CVSS", "Threat modelling and MITRE ATT&CK"] },
      { title: "Security tools", duration: "4 hours", topics: ["Nmap, Wireshark and tcpdump", "Netcat, hashing and OpenSSL", "Vulnerability scanning basics"] },
      { title: "Cryptography and data security", duration: "2 hours", topics: ["Encryption, hashes and salting", "Certificates, PKI and TLS"] },
      { title: "Risk management and governance", duration: "6 hours", topics: ["Assessing and treating risk", "ISO/IEC 27001 and 27002 overview", "Business continuity", "India's DPDP Act overview"] },
      { title: "SOC operations", duration: "4 hours", topics: ["SOC roles and levels", "Triage, severity and playbooks", "Ticket lifecycle and escalation"] },
      { title: "SIEM with Splunk and Microsoft Sentinel", duration: "12 hours", topics: ["Collecting and parsing logs", "Splunk SPL, dashboards and alerts", "Microsoft Sentinel and KQL fundamentals"] },
      { title: "Network security and intrusion detection", duration: "6 hours", topics: ["Firewalls and access rules", "IDS and IPS with Snort or Suricata", "VPN, segmentation and Zero Trust"] },
      { title: "Vulnerability assessment", duration: "4 hours", topics: ["Nessus or OpenVAS scans", "Validating findings", "Prioritising with CVSS", "Retesting and reporting"] },
      { title: "Incident response and digital forensics", duration: "4 hours", topics: ["Incident lifecycle and containment", "Evidence and chain of custody", "Windows and Linux log investigation"] },
      { title: "Web and API security", duration: "4 hours", topics: ["OWASP Top 10", "Injection, XSS, CSRF and SSRF", "API risks and Burp Suite labs"] },
      { title: "Integrated practical labs", duration: "2 hours", topics: ["SIEM and alert triage", "Vulnerability retest"] },
      { title: "Career preparation", duration: "4 hours", topics: ["Resume and GitHub portfolio", "Technical interview practice", "Reporting and ethics"] },
    ],
    moduleNote: LAB_RULE,
    ctas: [
      { label: "Book a Free Demo", kind: "demo" },
      { label: "Download Syllabus", kind: "syllabus" },
    ],
  },

  tools: {
    heading: "[[Tools]] You'll Use",
    intro: "Learning environments for **SIEM**, network and vulnerability work, all in authorised labs.",
    items: tools("splunk", "sentinel", "wireshark", "tcpdump", "nmap", "snort", "nessus", "burp", "eventViewer", "linuxLogs"),
  },

  roadmap: {
    heading: "Your [[Learning Path]], Stage by Stage",
    intro: "The first three months build the base. The next three put it to work.",
    steps: [
      { title: "Months 1–3: Foundation", duration: "72 hours", description: "Networking, Linux, Windows, threats, tools and a first look at SOC work" },
      { title: "Months 4–6: Professional", duration: "72 hours", description: "SOC, SIEM, network defence, vulnerability checks and incident response" },
      { title: "Optional: Master", duration: "216 hours more", description: "Python, web, cloud, identity and AI security, with a full SOC capstone" },
    ],
    extras: [
      PATHWAY_TABLE,
      {
        kind: "list",
        title: "How you are assessed",
        items: [
          "**Knowledge checks:** module quizzes and concept reviews",
          "**Practical work:** checked lab results and investigation steps",
          "**Reports:** SIEM, vulnerability and incident reports",
          "**Project review:** a simulated alert and incident exercise",
        ],
      },
    ],
  },

  projects: {
    heading: "Build Your [[SOC Portfolio]]",
    intro: "Practical work that shows an employer **how you investigate**.",
    items: [
      { icon: "database", title: "Basic SIEM Workflow", description: "Bring sample Windows and Linux logs into a SIEM and search them.", tags: ["Splunk", "Microsoft Sentinel"] },
      { icon: "monitor", title: "Alert Investigation", description: "Investigate a simulated alert, with triage and escalation notes.", tags: ["SIEM"] },
      { icon: "network", title: "Network Evidence Review", description: "Review IDS/IPS alerts and packet captures in an isolated lab.", tags: ["Snort or Suricata", "Wireshark"] },
      { icon: "clipboardCheck", title: "Vulnerability and Retest Report", description: "Scan a lab system, report what needs fixing and check that the fix worked.", tags: ["Nessus or OpenVAS"] },
      { icon: "zap", title: "Incident Response Exercise", description: "Work through a simulated incident from detection to written notes.", tags: ["Incident response"] },
    ],
  },

  testimonials: {
    heading: "What Learners Say About [[CDPL]]",
    intro: "These Google reviews come from learners on our other courses.",
  },

  career: {
    heading: "[[Roles]] You Can Work Towards",
    intro: "The programme points towards **entry-level** security roles. Employers decide on your skills and their own requirements.",
    rolesTitle: "Entry-Level Roles",
    roles: ["SOC Analyst (L1)", "Junior Cybersecurity Analyst", "Security Monitoring Analyst", "Junior Vulnerability Assessment Analyst"],
    rolesBadges: ["Resume Guidance", "LinkedIn Guidance", "Portfolio Documentation", "Interview Practice", "Mock Interviews"],
    outro:
      "Career preparation can include everything ticked above, plus information about hiring opportunities. **We do not guarantee a job or a salary.**",
    ctas: [{ label: "Talk to a Counsellor", kind: "careerSession" }],
  },

  audience: {
    heading: "Who Should [[Join]]?",
    intro: "Choose this if you want a planned route towards a first SOC or security analyst role.",
    items: [
      { icon: "graduationCap", title: "Fresh Graduates", description: "Add practical security work and reports to your degree." },
      { icon: "headphones", title: "IT Support", description: "Move from fixing systems to protecting them." },
      { icon: "network", title: "Network and QA Engineers", description: "Build on what you already know about systems and testing." },
      { icon: "calendar", title: "Working or Studying", description: "6 hours a week, on weekdays or weekends." },
    ],
    extras: [WEEKLY_SCHEDULE],
    ctas: [{ label: "Enroll Now", kind: "enroll" }],
  },

  location: CAMPUS_LOCATION,

  faq: {
    intro: "Clear answers about the two stages, tools and careers",
    items: CYBER_SECURITY_PROFESSIONAL_FAQS,
  },

  cta: {
    heading: "Move into [[SOC Work]]",
    intro: "Book a free demo, or walk in to the Mira Road campus and ask us which stage suits you.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Book a Free Demo", kind: "demo" },
      { label: "WhatsApp Us", kind: "whatsapp" },
    ],
    highlights: [
      { icon: "clock", title: "144 Hours, 6 Months", description: "6 hours a week" },
      { icon: "calendar", title: "Weekday or Weekend", description: "Subject to batch availability" },
      { icon: "check", title: "Placement Support", description: "Resume, portfolio, mock interviews" },
    ],
    footnotes: [{ icon: "mapPin", text: "Mira Road, Maharashtra · Live Online & Classroom" }],
  },
};
