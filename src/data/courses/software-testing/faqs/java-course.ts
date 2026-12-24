import { type QA } from "@/types/faq";
import { SITE_STATS } from "@/lib/site-stats";

export const JAVA_FAQS: QA[] = [
    {
        question: "Do I need coding experience?",
        answer: "No, this Java course is beginner-friendly. We start with programming fundamentals, Core Java, and hands-on exercises before moving to Spring Boot and Microservices. You’ll get guided labs and mentor feedback to accelerate learning.",
        category: "General",
    },
    {
        question: "Will I get placement support?",
        answer: "Yes. We provide job assistance: resume building, mock interviews, profile optimization, and referrals where applicable. You’ll graduate with portfolio projects that showcase production-style Java, REST APIs, and Cloud.",
        category: "Career",
    },
    {
        question: "What is the weekly time commitment?",
        answer: "The typical plan is 6–8 hours per week (live sessions + guided self-study). Flexible tracks are available if you need a lighter or faster pace.",
        category: "Schedule",
    },
    {
        question: "Do I get a certificate?",
        answer: "Yes. You’ll earn a shareable Certificate of Completion with verifiable details. It’s designed to help with employer screening and LinkedIn visibility.",
        category: "Certification",
    },
    {
        question: "Which tools and technologies are covered?",
        answer: "You’ll work with Java, IntelliJ IDEA, Spring Boot, JPA/Hibernate, Maven, Git/GitHub, Docker and AWS. We also use Postman for API testing and basic CI/CD flows.",
        category: "Curriculum",
    },
    {
        question: "Is the program industry-relevant and secure by design?",
        answer: "Yes. The curriculum emphasizes clean architecture, security best practices, environment configs, and observability so your apps are ready for real-world deployments.",
        category: "Curriculum",
    },
];

export const JAVA_REVIEW_DATA = {
    ratingValue: SITE_STATS.rating,
    reviewCount: SITE_STATS.reviewCount,
};
