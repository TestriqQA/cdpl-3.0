import type { ContentBlock, CourseLocation, CourseTools } from "@/types/course-page";

// Shared by the three pathway courses (Foundation, Professional, Master).
// Facts come from their brochures in public/downloads.

const L = "/techstack_logos/";

/** Tools by name, so each course lists only the ones its brochure names. */
const TOOLS: Record<string, CourseTools["items"][number]> = {
  splunk: { name: "Splunk (SPL)", logo: `${L}splunk-logo.svg`, category: "SIEM" },
  sentinel: { name: "Microsoft Sentinel (KQL)", logo: `${L}microsoft-sentinel-logo.svg`, category: "SIEM" },
  wireshark: { name: "Wireshark", logo: `${L}wireshark-logo.svg`, category: "Network" },
  tcpdump: { name: "tcpdump", icon: "terminal", category: "Network" },
  nmap: { name: "Nmap", logo: `${L}nmap-logo.png`, category: "Network" },
  snort: { name: "Snort or Suricata", logo: `${L}snort-logo.svg`, category: "Network" },
  nessus: { name: "Nessus Essentials or OpenVAS", logo: `${L}tenable-logo.svg`, category: "Vulnerability and web" },
  burp: { name: "Burp Suite Community", logo: `${L}burp-suite-logo.svg`, category: "Vulnerability and web" },
  postman: { name: "Postman or Insomnia", logo: `${L}postman-logo.svg`, category: "Vulnerability and web" },
  kali: { name: "Kali Linux", logo: `${L}kali-linux-logo.svg`, category: "Systems" },
  ubuntu: { name: "Ubuntu Linux", logo: `${L}ubuntu-logo.svg`, category: "Systems" },
  windows: { name: "Windows 10/11", logo: `${L}windows-logo.svg`, category: "Systems" },
  windowsServer: { name: "Windows and Windows Server", logo: `${L}windows-logo.svg`, category: "Systems" },
  eventViewer: { name: "Windows Event Viewer", logo: `${L}windows-logo.svg`, category: "Systems" },
  linuxLogs: { name: "Linux logs", logo: `${L}linux-logo.svg`, category: "Systems" },
  virtualbox: { name: "VirtualBox or VMware", logo: `${L}virtualbox-logo.svg`, category: "Systems" },
  aws: { name: "AWS", logo: `${L}aws-logo.png`, category: "Cloud and code" },
  azure: { name: "Microsoft Azure", logo: `${L}azure-logo.svg`, category: "Cloud and code" },
  python: { name: "Python", logo: `${L}python-logo.svg`, category: "Cloud and code" },
};

export const tools = (...keys: string[]) => keys.map((k) => TOOLS[k]);

export const LAB_RULE =
  "All security testing is done only on CDPL's own or deliberately vulnerable lab systems. Scanning or attacking any public system is not allowed.";

export const WEEKLY_SCHEDULE: ContentBlock = {
  kind: "table",
  title: "Weekday or weekend: 6 hours a week",
  columns: ["Option", "Sessions", "Example"],
  rows: [
    ["Weekday", "3 sessions of 2 hours", "Monday, Wednesday and Friday"],
    ["Weekend", "2 sessions of 3 hours", "Saturday and Sunday"],
  ],
};

export const PATHWAY_TABLE: ContentBlock = {
  kind: "table",
  title: "How the three programmes fit together",
  columns: ["Programme", "Length", "Total hours", "What it adds"],
  rows: [
    [
      "[Foundation](/courses/cyber-security-courses/cyber-security-foundation-course)",
      "3\u00a0months",
      "72",
      "Networking, Linux, Windows, threats, tools and a first look at SOC work",
    ],
    [
      "[Professional](/courses/cyber-security-courses/cyber-security-professional-course)",
      "6\u00a0months",
      "144",
      "Foundation, plus SIEM, network defence, vulnerability checks and incident response",
    ],
    [
      "[Master](/courses/cyber-security-courses/cyber-security-master-program)",
      "14\u00a0months",
      "360",
      "Both, plus Python, web, cloud, identity and AI security, and the SOC capstone",
    ],
  ],
};

export const CAMPUS_LOCATION: CourseLocation = {
  heading: "Where Are the Classes in [[Mira Road]]?",
  intro: "Right opposite Mira Road station (East), under 5 minutes' walk. Too far to travel? Join the **live online** class.",
  byTrain:
    "Slow train to Mira Road: Bhayandar and Dahisar about 4 min, Borivali and Naigaon about 10 min, Kandivali about 14 min, Vasai Road about 15 min.",
};

export const COMPUTER_FAQ = {
  question: "What computer do I need?",
  answer:
    "A modern 64-bit computer with an SSD, virtualisation support and reliable broadband. 16 GB of RAM is a practical minimum, and 32 GB is better for running several virtual machines.",
};

export const CERTIFICATE_FAQ = {
  question: "Will I get a certificate?",
  answer:
    "Learners who meet the attendance, assessment and completion requirements can receive a CDPL certificate. Your enrolment documents confirm its format and how it can be checked. Outside exams and vouchers, such as CompTIA, Microsoft or Splunk, are not included.",
};
