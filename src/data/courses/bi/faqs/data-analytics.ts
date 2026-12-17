import { type QA } from "@/types/faq";
import { SITE_STATS } from "@/lib/site-stats";

export const DATA_ANALYTICS_FAQS: QA[] = [
    {
        question: "Is prior coding experience required for the data analyst full course?",
        answer: "While basic programming knowledge is helpful, our data analyst full course in Mumbai starts from the fundamentals of Python and SQL. We guide you through everything from scratch.",
        category: "Prerequisites",
    },
    {
        question: "What makes the 'Data Analytics Hero Program' different?",
        answer: "Unlike basic certifications, our advanced data analytics training includes 90+ hours of training, Power BI mastery, and interviews with top MNCs in Mumbai and Thane.",
        category: "Program Details",
    },
    {
        question: "What salary package can I expect as a data analyst?",
        answer: "Graduates of our data analytics training in Mumbai/Thane typically secure packages between ₹7 LPA to ₹15 LPA, depending on their performance and prior experience.",
        category: "Career",
    },
    {
        question: "Do you provide business intelligence and dashboarding training?",
        answer: "Yes, this is a comprehensive business intelligence course. We cover everything from data modeling in SQL to creating interactive dashboards in Power BI and Tableau.",
        category: "Curriculum",
    },
    {
        question: "Which tools will I learn in this data analytics course?",
        answer: "You master the exact 5-tool stack: MySQL for database design and analytical SQL, Microsoft Excel with Power Query, Power BI (DAX and data modeling), Tableau, and Python libraries (Pandas, NumPy, Matplotlib, and Seaborn).",
        category: "Curriculum",
    },
    {
        question: "How many certificates will I receive from the Data Analytics Hero Program?",
        answer: "You earn five core tool certificates (MySQL, Advanced Excel, Power BI, Tableau, and Python libraries) along with the AAA Global Certification, which is QR-verifiable.",
        category: "Program Details",
    },
    {
        question: "Does the Data Analytics Hero Program include an internship?",
        answer: "Yes. The Hero Program includes a 3-month paid internship along with job assistance: resume and LinkedIn revamp, mock interviews, SQL drills, and placement referrals.",
        category: "Career",
    },
];

export const DATA_ANALYTICS_REVIEW_DATA = {
    ratingValue: SITE_STATS.rating,
    reviewCount: SITE_STATS.reviewCount,
};
