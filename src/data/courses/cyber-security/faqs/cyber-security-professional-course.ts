import { type QA } from "@/types/faq";
import { CERTIFICATE_FAQ, COMPUTER_FAQ } from "@/data/courses/cyber-security/pathway";

export const CYBER_SECURITY_PROFESSIONAL_FAQS: QA[] = [
  {
    question: "How long is the cyber security professional course?",
    answer:
      "It is 144 guided hours over 6 months, at 6 hours a week. The first 3 months are the 72-hour Foundation stage, and the next 3 months are the 72-hour Professional stage.",
  },
  {
    question: "Do I need to finish the Foundation programme first?",
    answer:
      "No. The Foundation stage is part of this programme, so you cover networking, Linux, Windows and security basics in the first 3 months.",
  },
  {
    question: "Will I learn Splunk and Microsoft Sentinel?",
    answer:
      "Yes, at a fundamentals level. The SIEM module is 12 hours and covers collecting logs, Splunk SPL searches, dashboards, alerts and KQL in Microsoft Sentinel.",
  },
  {
    question: "Which jobs does it prepare me for?",
    answer:
      "It points towards entry-level roles: SOC Analyst (L1), Junior Cybersecurity Analyst, Security Monitoring Analyst and junior Vulnerability Assessment Analyst. Getting a role depends on your skills and the employer's requirements.",
  },
  {
    question: "Does it include Python and cloud security?",
    answer:
      "No. Those are part of the [14-month Master programme](/courses/cyber-security-courses/cyber-security-master-program), which also covers identity, AI security and a larger capstone.",
  },
  {
    question: "Do I get placement support?",
    answer:
      "Career preparation can include resume and LinkedIn guidance, a portfolio, interview practice, mock interviews and information about hiring opportunities. We do not guarantee a job or a salary.",
  },
  COMPUTER_FAQ,
  CERTIFICATE_FAQ,
];
