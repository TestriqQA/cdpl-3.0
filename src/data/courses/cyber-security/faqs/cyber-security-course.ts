import { type QA } from "@/types/faq";

export const CYBER_SECURITY_FAQS: QA[] = [
  {
    question: "What is the duration of the cyber security course?",
    answer:
      "The course is 360 guided hours over 24 weeks, about 6 months. Plan for around 15 hours a week: 6 hours of theory, 7 hours of labs and 2 hours of assessment or project work.",
  },
  {
    question: "Can I learn cyber security from a non-IT background?",
    answer:
      "Yes. The course needs no coding or security experience. The first four modules, 68 hours in total, cover networking, Linux and Windows. Python is taught from zero in Module 14.",
  },
  {
    question: "Is this an ethical hacking course?",
    answer:
      "No. It is a defensive course focused on SOC work. You get an introduction to tools such as Nmap, Burp Suite and Metasploit in an isolated lab, so you understand how attacks look.",
  },
  {
    question: "What is the difference between SOC analyst L1, L2 and L3?",
    answer:
      "L1 analysts monitor alerts and filter false alarms. L2 analysts investigate real incidents and contain them. L3 analysts hunt for hidden threats and write detection rules. This course prepares you for L1.",
  },
  {
    question: "Will I learn Splunk and Microsoft Sentinel?",
    answer:
      "Yes. Module 10 gives 24 hours to SIEM. You write Splunk SPL searches, build dashboards and alerts, use KQL in Microsoft Sentinel and investigate a multi-source alert.",
  },
  {
    question: "Does the course prepare me for a certification like SC-200 or Security+?",
    answer:
      "It is not an exam-prep course. It does cover Microsoft Sentinel and KQL, which are also part of Microsoft's [Security Operations Analyst certification (exam SC-200)](https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/). Module 20 includes a session on choosing a certification path.",
  },
  {
    question: "Will AI replace SOC analysts?",
    answer:
      "AI already helps summarise logs and sort alerts, so the job is changing. Someone still has to check the evidence, decide what is real and answer for the action taken. Module 18 teaches you to use AI assistants safely and to check their output for mistakes.",
  },
  {
    question: "Do I get placement after the course?",
    answer:
      "You get placement support: resume and portfolio help, mock interviews and introductions to hiring companies. We do not guarantee a job.",
  },
  {
    question: "Is the certificate verifiable?",
    answer:
      "Yes. It carries a QR code and a certificate ID that employers can check on our [certificate validation page](/cdpl-certificate-validation). It is issued after you score 70% overall, 60% in labs and complete the capstone.",
  },
  {
    question: "Can I attend online from Thane, Vasai or Navi Mumbai?",
    answer:
      "Yes. Classes run live online, so you can join from anywhere and speak to the trainer during the session. You can also visit the Mira Road campus before you decide.",
  },
];
