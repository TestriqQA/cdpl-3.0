import type { CourseContent } from "@/types/course-page";
import { CYBER_SECURITY_FAQS } from "@/data/courses/cyber-security/faqs/cyber-security-course";

/**
 * Copy and facts: docs/seo-audit/cycle-4/Developer folder/26 (ticket C4-45).
 * Left out until confirmed, not forgotten: fee, batch date, trainer, 12th-pass
 * entry, laptop needs, recordings, and the split of Modules 1-4.
 */
export const cyberSecurityCourse: CourseContent = {
  slug: "cyber-security-course",
  courseName: "Cyber Security & SOC Analyst Course",
  sourceName: "Cyber Security Course Page",

  navLabels: {
    "program-stats": "Key Numbers",
    "why-master-program": "SOC Analyst Role",
    career: "Careers",
    "who-should-enroll": "Who Can Join",
  },

  seo: {
    title: "Cyber Security & SOC Analyst Course, Mira Road Mumbai | CDPL",
    description:
      "360-hour cyber security course in Mira Road, Mumbai: SOC, SIEM, Splunk, Sentinel, cloud and Python labs. Classroom or live online. No coding needed.",
    keywords: [
      "cyber security course in mumbai",
      "cyber security course in mira road",
      "soc analyst course in mumbai",
      "cyber security course in borivali",
      "cyber security course in vasai",
      "cyber security course for beginners",
      "cyber security course for non it background",
      "siem course",
      "splunk course for beginners",
    ],
    image: "/og-images/courses-og.webp",
  },

  schema: {
    name: "Cybersecurity Analyst & SOC Professional Programme",
    description:
      "A 360-hour cyber security course at Cinute Digital (CDPL) in Mira Road, Mumbai. It runs for 24 weeks, in the classroom or live online, and prepares beginners for entry-level security jobs such as SOC Analyst (L1), with 20 modules covering networking, Linux, Windows, SIEM, incident response, cloud security and Python.",
    duration: "PT360H",
    program: {
      programType: "Professional Programme",
      timeToComplete: "P24W",
      occupationalCategory: "Information Security Analyst",
    },
    prerequisites: ["No coding or security experience required"],
    learningOutcomes: [
      "Triage SIEM alerts",
      "Write Splunk SPL and KQL queries",
      "Run and report vulnerability scans",
      "Respond to security incidents",
      "Automate log analysis with Python",
      "Review AWS and Azure access settings",
    ],
    howTo: {
      name: "How to enrol in the CDPL cyber security course",
      description: "The steps to join the Cybersecurity Analyst & SOC Professional Programme.",
      steps: [
        { name: "Read the syllabus", text: "Go through the 20 modules and the hours for each one on this page." },
        { name: "Talk to a counsellor", text: "Ask about the next batch date, the fee and the weekly workload." },
        { name: "Choose how you attend", text: "Pick the Mira Road classroom or the live online class." },
        { name: "Start with the basics", text: "Begin with networking, Linux and Windows before moving on to SOC work." },
      ],
    },
  },

  hero: {
    breadcrumb: "Cyber Security & SOC Analyst Course",
    badges: [
      { icon: "clock", text: "360-Hour Program" },
      { icon: "globe2", text: "Live Online & Classroom" },
      { icon: "graduationCap", text: "Beginner Friendly" },
      { icon: "briefcase", text: "Placement Support" },
    ],
    h1: "Cyber Security Course in Mumbai: [[Become a SOC Analyst]]",
    subtitle:
      "Learn to watch, investigate and report cyber attacks the way a Security Operations Centre (SOC) does. **360 guided hours over 24 weeks**, in our Mira Road classroom or live online.",
    description:
      "The **Cybersecurity Analyst & SOC Professional Programme** at Cinute Digital (CDPL) is a 360-hour cyber security course in Mira Road, Mumbai. It runs for 24 weeks, in the classroom or live online. It prepares beginners for entry-level security jobs such as **SOC Analyst (L1)**, with 20 modules covering networking, Linux, Windows, SIEM, incident response, cloud security and Python.",
    ctas: [
      { label: "Enroll Now", kind: "enroll", ariaLabel: "Enroll now in the Cyber Security & SOC Analyst Course" },
      { label: "Download Syllabus", kind: "syllabus" },
      { label: "View Curriculum", kind: "scroll", href: "curriculum" },
    ],
    highlights: [
      "No coding or security background needed",
      "Supervised labs every week",
      "CDPL certificate with a QR code employers can check",
      "Opposite Mira Road station (East), under 5 minutes' walk",
    ],
    featuresTitle: "Key facts about the course",
    features: [
      { icon: "clock", title: "24 Weeks", description: "360 hours, about 15 hours a week" },
      { icon: "terminal", title: "Main Tools", description: "Splunk, Microsoft Sentinel, Wireshark, Nmap, Burp Suite, Python" },
      { icon: "fileText", title: "You Finish With", description: "A vulnerability report, a SIEM investigation and a SOC incident report" },
      { icon: "calendar", title: "Next Batch", description: "Ask us for the next batch date" },
    ],
  },

  stats: {
    heading: "The Course [[in Numbers]]",
    intro: "Every hour below comes from the programme syllabus, so you can see where your **24 weeks** go.",
    items: [
      { value: "360 hours", label: "Guided Learning", note: "Theory, supervised labs and projects" },
      { value: "20 modules", label: "Networking Basics to SOC Capstone" },
      { value: "24 weeks", label: "Program Duration", note: "About 15 hours a week" },
      { value: "62 hours", label: "Integrated Labs & Capstone", note: "Module 19" },
      { value: "24 hours", label: "SIEM with Splunk & Sentinel", note: "Module 10" },
      { value: "3 projects", label: "For Your Portfolio" },
    ],
  },

  why: {
    heading: "What Does a [[SOC Analyst]] Do?",
    intro:
      "A **SOC analyst** works in a Security Operations Centre, the team that watches a company's systems for signs of attack. This is the work at the first level (L1).",
    cards: [
      { icon: "monitor", title: "Monitor Alerts", description: "Watch alerts in a SIEM tool such as **Splunk** or **Microsoft Sentinel**." },
      { icon: "search", title: "Find the Real Ones", description: "Work out which alerts are real and which are false alarms." },
      { icon: "fileText", title: "Collect the Evidence", description: "Pull together logs, network traffic and user activity." },
      { icon: "send", title: "Report and Escalate", description: "Write up the ticket and pass serious cases to a senior analyst." },
      {
        icon: "database",
        title: "Work in a SIEM",
        description:
          "**SIEM** stands for Security Information and Event Management. It collects logs from every system in one place, so analysts can search them.",
      },
      {
        icon: "clock",
        title: "Cover the Clock",
        description: "Many SOCs run day and night. That means shifts, so ask about shift timings in any SOC interview.",
      },
    ],
    extras: [
      {
        kind: "list",
        title: "Why learn this in Mumbai?",
        items: [
          "Mumbai is home to the stock exchanges, and **SEBI's cyber resilience framework** requires the firms it regulates to have security monitoring through a SOC, whether their own, a shared one or an outside provider. The only stated exception is client-based stock brokers with fewer than 100 clients. ([SEBI circular, 20 Aug 2024](https://www.sebi.gov.in/legal/circulars/aug-2024/cybersecurity-and-cyber-resilience-framework-cscrf-for-sebi-regulated-entities-res-_85964.html))",
          "**CERT-In**, India's cyber response agency, requires listed types of cyber incident to be reported **within 6 hours** of being noticed, and system logs to be kept for **180 days**. ([CERT-In directions, 28 Apr 2022](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf))",
        ],
      },
    ],
    outro:
      "**Spotting incidents**, **reading logs** and **writing clear reports** are the three skills this course spends most of its lab time on.",
  },

  curriculum: {
    heading: "Cyber Security & SOC [[Curriculum]]",
    intro:
      "**20 modules**, from networking basics to a full SOC capstone. Each week has about **6 hours of theory, 7 hours of supervised labs and 2 hours of assessment or project work**.",
    modules: [
      {
        title: "Modules 1–4: IT foundations",
        duration: "68 hours",
        topics: ["Networking and subnetting", "Wireshark", "Linux commands and Bash", "Windows Event Viewer", "Active Directory basics"],
      },
      {
        title: "Module 5: Cyber threats and attack types",
        duration: "20 hours",
        topics: ["Malware and phishing", "Network and web attacks", "CVE and CVSS scoring", "Threat modelling", "MITRE ATT&CK"],
      },
      {
        title: "Module 6: Security tools",
        duration: "16 hours",
        topics: ["Nmap, Wireshark and tcpdump", "Netcat and OpenSSL", "First look at Burp Suite and Metasploit in an isolated lab"],
      },
      {
        title: "Module 7: Cryptography and data security",
        duration: "10 hours",
        topics: ["Encryption and hashing", "Digital certificates and HTTPS", "Data classification"],
      },
      {
        title: "Module 8: Risk management and governance",
        duration: "10 hours",
        topics: ["Risk registers", "ISO/IEC 27001 and 27002", "Business continuity", "India's DPDP Act"],
      },
      {
        title: "Module 9: SOC fundamentals",
        duration: "14 hours",
        topics: ["L1, L2 and L3 roles", "Alert triage and playbooks", "SLAs and shift handover"],
      },
      {
        title: "Module 10: SIEM with Splunk and Microsoft Sentinel",
        duration: "24 hours",
        topics: ["Log parsing", "SPL searches, dashboards and alerts", "KQL in Microsoft Sentinel", "Detection rules", "Tuning noisy alerts"],
      },
      {
        title: "Module 11: Network security and intrusion detection",
        duration: "18 hours",
        topics: ["Firewalls, IDS and IPS", "Snort or Suricata", "VPN", "Zero Trust"],
      },
      {
        title: "Module 12: Vulnerability assessment",
        duration: "14 hours",
        topics: ["Nessus or OpenVAS scans", "Removing false positives", "Prioritising fixes", "Retesting"],
      },
      {
        title: "Module 13: Incident response and digital forensics",
        duration: "18 hours",
        topics: ["Response steps and containment", "Evidence handling", "Root-cause reports"],
      },
      {
        title: "Module 14: Python for cyber security",
        duration: "20 hours",
        topics: ["Python from zero", "Reading log files", "Finding suspicious logins", "A working log-analysis script"],
      },
      {
        title: "Module 15: Web and API security",
        duration: "20 hours",
        topics: ["OWASP Top 10", "SQL injection and XSS", "JWT and OAuth basics", "Burp Suite"],
      },
      {
        title: "Module 16: Cloud security",
        duration: "18 hours",
        topics: ["AWS IAM and VPC", "AWS CloudTrail and GuardDuty", "Azure Entra ID", "Microsoft Defender for Cloud"],
      },
      {
        title: "Module 17: Identity and access management",
        duration: "10 hours",
        topics: ["MFA and single sign-on", "RBAC and least privilege", "Access reviews"],
      },
      {
        title: "Module 18: AI in cyber security",
        duration: "8 hours",
        topics: ["Using AI to summarise logs", "Prompt injection", "OWASP Top 10 for LLMs", "Checking AI output"],
      },
      {
        title: "Module 19: Integrated labs and capstone",
        duration: "62 hours",
        topics: ["Nine labs", "A Python mini-project", "A full simulated SOC incident"],
      },
      {
        title: "Module 20: Career preparation",
        duration: "10 hours",
        topics: ["Resume", "GitHub portfolio", "Mock technical interview"],
      },
    ],
    moduleNote:
      "All security testing is done only on CDPL's own or deliberately vulnerable lab systems. Scanning or attacking any public system is not allowed.",
    ctas: [
      { label: "Book a Free Demo", kind: "demo" },
      { label: "Download Syllabus", kind: "syllabus" },
    ],
  },

  tools: {
    heading: "[[Tools]] You'll Use",
    intro: "Work across **SIEM**, network, vulnerability, cloud and scripting tools, in the labs and the capstone.",
    items: [
      { name: "Splunk (SPL)", logo: "/techstack_logos/splunk-logo.svg", category: "SIEM" },
      { name: "Microsoft Sentinel (KQL)", logo: "/techstack_logos/microsoft-sentinel-logo.svg", category: "SIEM" },
      { name: "Elastic Security (overview)", logo: "/techstack_logos/elastic-logo.svg", category: "SIEM" },
      { name: "Wireshark", logo: "/techstack_logos/wireshark-logo.svg", category: "Network" },
      { name: "tcpdump", icon: "terminal", category: "Network" },
      { name: "Nmap", logo: "/techstack_logos/nmap-logo.png", category: "Network" },
      { name: "Netcat", icon: "link", category: "Network" },
      { name: "Snort or Suricata", logo: "/techstack_logos/snort-logo.svg", category: "Network" },
      { name: "Nessus Essentials or OpenVAS", logo: "/techstack_logos/tenable-logo.svg", category: "Vulnerability and web" },
      { name: "Burp Suite Community", logo: "/techstack_logos/burp-suite-logo.svg", category: "Vulnerability and web" },
      { name: "Postman", logo: "/techstack_logos/postman-logo.svg", category: "Vulnerability and web" },
      { name: "OWASP Juice Shop", logo: "/techstack_logos/owasp-juice-shop-logo.svg", category: "Vulnerability and web" },
      { name: "DVWA", icon: "globe", category: "Vulnerability and web" },
      { name: "Kali Linux", logo: "/techstack_logos/kali-linux-logo.svg", category: "Systems" },
      { name: "Ubuntu", logo: "/techstack_logos/ubuntu-logo.svg", category: "Systems" },
      { name: "Windows Server", logo: "/techstack_logos/windows-logo.svg", category: "Systems" },
      { name: "Active Directory", icon: "users", category: "Systems" },
      { name: "VirtualBox or VMware", logo: "/techstack_logos/virtualbox-logo.svg", category: "Systems" },
      { name: "AWS", logo: "/techstack_logos/aws-logo.png", description: "IAM, CloudTrail, GuardDuty, Security Hub", category: "Cloud" },
      { name: "Azure", logo: "/techstack_logos/azure-logo.svg", description: "Entra ID, Defender for Cloud", category: "Cloud" },
      { name: "Python", logo: "/techstack_logos/python-logo.svg", category: "Code and frameworks" },
      { name: "Bash", logo: "/techstack_logos/bash-logo.svg", category: "Code and frameworks" },
      { name: "PowerShell", logo: "/techstack_logos/powershell-logo.svg", category: "Code and frameworks" },
      { name: "MITRE ATT&CK", logo: "/techstack_logos/mitre-attack-logo.png", category: "Code and frameworks" },
      { name: "CVSS", logo: "/techstack_logos/cvss-logo.svg", category: "Code and frameworks" },
      { name: "ISO/IEC 27001", icon: "clipboardCheck", category: "Code and frameworks" },
    ],
  },

  roadmap: {
    heading: "Your [[Learning Path]], Stage by Stage",
    intro: "Start with the basics, move into SOC work, then put it together in the capstone.",
    steps: [
      { title: "Modules 1–4", duration: "68 hours", description: "Networking, Linux and Windows basics" },
      { title: "Modules 5–13", duration: "144 hours", description: "Threats, tools, SOC, SIEM, intrusion detection, incident response" },
      { title: "Modules 14–18", duration: "76 hours", description: "Python, web and API security, cloud, identity, AI" },
      { title: "Module 19", duration: "62 hours", description: "Integrated labs and the SOC capstone" },
      { title: "Module 20", duration: "10 hours", description: "Resume, portfolio and mock interviews" },
    ],
    extras: [
      {
        kind: "text",
        title: "How you are assessed",
        text: "To earn the certificate you need **70% overall, at least 60% in practical labs, and a completed capstone**.",
      },
    ],
  },

  projects: {
    heading: "Build a [[SOC Portfolio]]",
    intro: "Three pieces of work to **show an employer**, each written up the way a security team would expect.",
    items: [
      {
        icon: "clipboardCheck",
        title: "Vulnerability Assessment and Retest Report",
        description: "Scan a lab system and turn the results into a report a team can act on.",
        features: ["Scan a lab system", "Remove false positives", "Rank the fixes", "Prove they worked"],
        tags: ["Nessus or OpenVAS", "Nmap", "CVSS"],
      },
      {
        icon: "search",
        title: "SIEM Investigation and Python Script",
        description: "Bring logs from different systems together and investigate what happened.",
        features: ["Connect Windows, Linux and network logs", "Search them in Splunk or Sentinel", "Write a script that finds suspicious logins"],
        tags: ["Splunk", "Microsoft Sentinel", "Python"],
      },
      {
        icon: "fileText",
        title: "SOC Incident Report (Capstone)",
        description: "Take one simulated attack from start to finish, then present it.",
        features: ["First alert and triage", "Containment", "Root cause", "Final presentation"],
        tags: ["SIEM", "MITRE ATT&CK"],
      },
    ],
    outro: "You also practise on scenarios from **banking**, **e-commerce**, **healthcare**, **telecom** and **SaaS**.",
  },

  testimonials: {
    heading: "What Learners Say About [[CDPL]]",
    intro: "These Google reviews come from learners on our other courses.",
  },

  career: {
    heading: "[[Careers]] in Cyber Security",
    intro: "The course targets **entry-level (L1)** roles. Higher levels come with experience.",
    rolesTitle: "Jobs You Can Apply For",
    roles: [
      "SOC Analyst (L1)",
      "Junior Cybersecurity Analyst",
      "Vulnerability Assessment Analyst",
      "Incident Response Associate",
      "Information Security / GRC Associate",
      "Network & Cloud Security Operations",
      "Application & API Security Analyst",
    ],
    rolesBadges: ["Resume & LinkedIn Help", "GitHub Portfolio", "Job-Portal Profiles", "Mock Interviews", "Introductions to Hiring Companies"],
    extras: [
      {
        kind: "stats",
        title: "How careers usually grow",
        items: [
          { value: "L1", label: "Monitor and triage alerts", note: "This course" },
          { value: "L2", label: "Investigate and contain incidents" },
          { value: "L3", label: "Hunt threats and write detection rules" },
          { value: "Lead", label: "SOC lead or security architect" },
        ],
      },
    ],
    outro:
      "Our placement support covers everything ticked above. **We do not guarantee a job.** The result depends on your practice, your projects and your interviews.",
    ctas: [{ label: "Talk to a Counsellor", kind: "careerSession" }],
  },

  audience: {
    eyebrow: "Beginner Friendly • Supervised Labs • Portfolio Projects",
    heading: "Who Should [[Join]]?",
    intro:
      "**You do not need a coding or security background.** The course starts with networking and operating systems.",
    items: [
      { icon: "graduationCap", title: "Graduates", description: "B.Sc., BCA, B.E., B.Tech or MCA: lab work and reports your degree may not include." },
      { icon: "users", title: "Non-IT Background", description: "A structured start from the basics, with 1:1 doubt solving." },
      { icon: "headphones", title: "IT Support, Networking or Testing", description: "A route into SOC monitoring and vulnerability work." },
      { icon: "calendar", title: "Working or Studying", description: "Plan for about 15 hours a week. Talk to us about timing before you enrol." },
    ],
    extras: [
      {
        kind: "table",
        title: "Cyber security or ethical hacking: which one is this?",
        columns: ["", "Cyber security / SOC (this course)", "Ethical hacking"],
        rows: [
          ["Main job", "Detect, investigate and respond to attacks", "Find weaknesses by attacking with permission"],
          ["Typical first role", "SOC Analyst L1, Junior Security Analyst", "Junior Penetration Tester"],
          ["Daily tools", "Splunk, Sentinel, Wireshark", "Burp Suite, Metasploit, Nmap"],
          ["In this course", "The main focus: learn how attacks work so you can detect and stop them", "Introduction only, in an isolated lab"],
        ],
      },
    ],
    ctas: [{ label: "Enroll Now", kind: "enroll" }],
  },

  location: {
    heading: "Where Is the Cyber Security Classroom in [[Mira\u00a0Road]]?",
    intro: "Right opposite Mira Road station (East), under 5 minutes' walk. Too far to travel? Join the **live online** class.",
    byTrain:
      "Slow train to Mira Road: Bhayandar and Dahisar about 4 min, Borivali and Naigaon about 10 min, Kandivali about 14 min, Vasai Road about 15 min.",
  },

  faq: {
    intro: "Clear answers about the syllabus, tools, certificate and placement support",
    items: CYBER_SECURITY_FAQS,
  },

  cta: {
    heading: "Start Your [[Cyber Security]] Career",
    intro: "Not sure if it is right for you? Book a free demo, or walk in to the Mira Road campus and ask us anything.",
    actions: [
      { label: "Enroll Now", kind: "enroll" },
      { label: "Book a Free Demo", kind: "demo" },
      { label: "WhatsApp Us", kind: "whatsapp" },
    ],
    highlights: [
      { icon: "clock", title: "360-Hour Program", description: "24 weeks, classroom or live online" },
      { icon: "award", title: "QR-Verified Certificate", description: "Employers can check it online" },
      { icon: "check", title: "Placement Support", description: "Resume, mock interviews, introductions" },
    ],
    footnotes: [{ icon: "mapPin", text: "Mira Road, Maharashtra · Live Online & Classroom" }],
  },
};
