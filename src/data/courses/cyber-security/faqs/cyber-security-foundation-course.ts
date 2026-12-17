import { type QA } from "@/types/faq";
import { CERTIFICATE_FAQ, COMPUTER_FAQ } from "@/data/courses/cyber-security/pathway";

export const CYBER_SECURITY_FOUNDATION_FAQS: QA[] = [
  {
    question: "How long is the cyber security foundation course?",
    answer: "It is 72 guided hours over 3 months, at 6 hours a week.",
  },
  {
    question: "Can a complete beginner join?",
    answer:
      "Yes. It is made for beginners, college students, fresh graduates and anyone who wants to move into IT. You start with security basics and networking, then Linux and Windows.",
  },
  {
    question: "Can I get a cyber security job after the Foundation programme?",
    answer:
      "The Foundation programme is a first step, not a complete job qualification. For entry-level SOC roles, continue to the [6-month Professional programme](/courses/cyber-security-courses/cyber-security-professional-course) or the [14-month Master programme](/courses/cyber-security-courses/cyber-security-master-program).",
  },
  {
    question: "Are there weekend classes?",
    answer:
      "The programme is planned with two options: three 2-hour sessions on weekdays, or two 3-hour sessions on Saturday and Sunday. Ask us which batch is starting next.",
  },
  {
    question: "Will I learn hacking tools?",
    answer:
      "You use tools such as Nmap and Wireshark, only in an authorised lab. The course is about defending systems, so you learn what these tools show and how to read the results.",
  },
  COMPUTER_FAQ,
  CERTIFICATE_FAQ,
];
