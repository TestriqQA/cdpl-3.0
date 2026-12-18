import { type QA } from "@/types/faq";
import { CERTIFICATE_FAQ, COMPUTER_FAQ } from "@/data/courses/cyber-security/pathway";

export const CYBER_SECURITY_MASTER_FAQS: QA[] = [
  {
    question: "How long is the Master Cybersecurity programme?",
    answer:
      "It is 360 guided hours over 14 months. At 6 hours a week that is about 60 teaching weeks, with planned breaks.",
  },
  {
    question: "Can I do it while working or studying?",
    answer:
      "It is planned at 6 hours a week: three 2-hour sessions on weekdays, or two 3-hour sessions on Saturday and Sunday. You also need time to practise on your own.",
  },
  {
    question: "Do I need coding experience?",
    answer:
      "No. You start with security basics, networking, Linux and Windows. Python is taught later, in a 20-hour module in the Master stage.",
  },
  {
    question: "How am I assessed?",
    answer:
      "Practical labs count for 30%, theory 20%, reports 20%, the capstone 20% and professional readiness 10%. You need at least 70% overall, at least 60% in practical labs and a completed capstone.",
  },
  {
    question: "Do I get placement support?",
    answer:
      "Career preparation can include resume and LinkedIn guidance, a portfolio, interview practice, mock interviews and information about hiring opportunities. We do not guarantee a job or a salary.",
  },
  COMPUTER_FAQ,
  CERTIFICATE_FAQ,
];
