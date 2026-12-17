import { type QA } from "@/types/faq";
import { SITE_STATS } from "@/lib/site-stats";

export const MACHINE_LEARNING_FAQS: QA[] = [
    {
        question: "Is prior programming experience required?",
        answer: "No. We start from Python fundamentals and progressively move into data analysis, visualization, statistics, and ML. Beginners can follow along with mentor support and hands-on labs.",
        category: "General",
    },
    {
        question: "What is the duration of the program?",
        answer: "The program spans ~95 guided hours, typically completed over about 3 months with live sessions, labs, code reviews, and a capstone project.",
        category: "Schedule",
    },
    {
        question: "Will I get job placement assistance?",
        answer: "Yes. You’ll receive resume and LinkedIn polishing, portfolio review, mock interviews, and curated referrals for relevant ML/Data roles.",
        category: "Career",
    },
    {
        question: "What tools and libraries are covered?",
        answer: "Python, Jupyter Notebook, NumPy, Pandas, Matplotlib, Seaborn, Statistics & Probability, and scikit-learn.",
        category: "Curriculum",
    },
    {
        question: "Do I get a certificate?",
        answer: "Yes. You’ll earn 4 QR-verified certificates from Cinute Digital Pvt. Ltd. (Python, Data Visualization, Statistics, and Machine Learning) upon successful completion of assessments and the capstone.",
        category: "Certification",
    },
];

export const MACHINE_LEARNING_REVIEW_DATA = {
    ratingValue: SITE_STATS.rating,
    reviewCount: SITE_STATS.reviewCount,
};
