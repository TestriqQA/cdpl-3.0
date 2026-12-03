import { type QA } from "@/types/faq";
import { SITE_STATS } from "@/lib/site-stats";

export const PYTHON_FAQS: QA[] = [
    {
        question: "Do I need prior coding experience?",
        answer: "No. We start from absolute basics and build up to production-ready Python for web, data, and automation. You’ll get structured practice, review checklists, and starter templates.",
        category: "General",
    },
    {
        question: "Will I get a certificate?",
        answer: "Yes - you’ll receive a globally recognized CDPL certificate with QR validation that recruiters can instantly verify.",
        category: "Certification",
    },
    {
        question: "Is the program live or self-paced?",
        answer: "Live, mentor-led sessions with lifetime access to recordings, code repos, and projects. Perfect for working professionals and students.",
        category: "Schedule",
    },
    {
        question: "Do you provide placement support?",
        answer: "Absolutely. We help with resume crafting, ATS keywords, mock interviews, GitHub portfolio review, and curated job alerts.",
        category: "Career",
    },
    {
        question: "What’s the duration and weekly effort?",
        answer: "The program is 30 hours of live, mentor-led training. At about 6 hours a week, including live classes, labs and project time, that is roughly 5 weeks.",
        category: "Schedule",
    },
    {
        question: "Will I build a portfolio?",
        answer: "Yes - at least 3 deployable projects (web, data, and automation/ML). Each includes a README, demo, and metrics so you can showcase outcomes.",
        category: "Projects",
    },
];

export const PYTHON_REVIEW_DATA = {
    ratingValue: SITE_STATS.rating,
    reviewCount: SITE_STATS.reviewCount,
};
