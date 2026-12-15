import type { LandingPageFaq, LandingPageOption } from './types';

/** Off: workshop pages return 404 and course pages skip the workshop offer after the form. */
export const WORKSHOPS_LIVE = true;
export const WORKSHOP_PRICE_RUPEES = 299;
export const WORKSHOP_LIST_PRICE_RUPEES = 999;

export interface WorkshopPage {
    slug: string;
    trackName: string;
    meta: { title: string; description: string };
    postRegistrationNote: string;
    hero: { heading: { lead: string; main: string; tail: string }; subheading: string };
    format: { duration: string; schedule: string; mode: string };
    learn: Array<{ title: string; body: string }>;
    takeaways: string[];
    days?: Array<{ title: string; body: string }>;
    kit: Array<{ title: string; body: string }>;
    steps: Array<{ title: string; body: string; points: string[] }>;
    reasons: Array<{ title: string; body: string }>;
    faqs: LandingPageFaq[];
}

export const WORKSHOP_SLOT_OPTIONS: LandingPageOption[] = [
    { value: 'weekday_evening', label: 'Weekday evening' },
    { value: 'weekend', label: 'Weekend' },
    { value: 'next_available', label: 'Next available slot' },
];

const certificateFaq: LandingPageFaq = {
    question: 'Will I get a certificate?',
    answer: ['Yes. You receive a workshop certificate after you complete the workshop.'],
};

const FORMAT = { duration: '1 week', schedule: '15 hours', mode: 'Online or offline' };

const COMMON_TAKEAWAYS = ['Practical, performance-based curriculum', 'Daily tasks and assignments'];
const CLOSING_TAKEAWAYS = ['CDPL certificate', 'Placement assistance'];

const durationFaq: LandingPageFaq = {
    question: 'How long is the workshop?',
    answer: ['One week, 15 hours in total: five days of 3 hours each, with daily tasks.'],
};

const modeFaq: LandingPageFaq = {
    question: 'Is it online or offline?',
    answer: ['Both. You can attend the workshop online or offline.'],
};

const kitFaq: LandingPageFaq = {
    question: 'What do I get in the workshop?',
    answer: ['A workshop and starter kit, a live career check, a 1-on-1 roadmap session and a workshop certificate.'],
};

const priceFaq: LandingPageFaq = {
    question: 'How much does the workshop cost?',
    answer: [`₹${WORKSHOP_PRICE_RUPEES}, a one-time fee. You can pay by UPI, card or net banking through Razorpay.`],
};

const afterPaymentFaq: LandingPageFaq = {
    question: 'What happens after I pay?',
    answer: ['You see your booking confirmation, and our team contacts you on your WhatsApp number or email with the next steps.'],
};

const failedPaymentFaq: LandingPageFaq = {
    question: 'What if my payment does not go through?',
    answer: ['No seat is booked, so you can try again. If money left your account, email contact@cinutedigital.com with your payment ID.'],
};

const switchFaq: LandingPageFaq = {
    question: 'Can I pick another workshop topic?',
    answer: ['Yes. Choose software testing, data science or AI prompt engineering in the booking form.'],
};

const directionStep = (topic: string, check: string, roadmap: string) => ({
    title: 'Get clear direction',
    body: `A live career check and a 1-on-1 roadmap session on ${topic}.`,
    points: [
        check,
        roadmap,
        'How the full programme works: the internship, revised batches, mentor help and class recordings',
    ],
});

const certificateStep = {
    title: 'Get a certificate',
    body: 'Finish the workshop with a certificate.',
    points: ['A workshop certificate when you complete the workshop'],
};

export const softwareTestingWorkshop: WorkshopPage = {
    slug: 'software-testing',
    trackName: 'Software Testing',
    meta: {
        title: 'Software Testing Workshop | Cinute Digital',
        description: 'A hands-on software testing workshop with a career check, a 1-on-1 roadmap and a certificate.',
    },
    postRegistrationNote: 'Your syllabus request is received. Want hands-on testing practice and a 1-on-1 roadmap too?',
    hero: {
        heading: { lead: 'Hands-on workshop', main: 'Software Testing', tail: 'Try it before you decide' },
        subheading:
            'Do real testing tasks, get a career check and a 1-on-1 roadmap, and earn a certificate.',
    },
    format: FORMAT,
    learn: [
        { title: 'Manual testing', body: 'Write test cases and test scenarios, and report bugs clearly.' },
        { title: 'API testing with Postman', body: 'Send API requests, read the responses and understand HTTP status codes.' },
        { title: 'Real-world testing practices', body: 'Learn how testing is done in an actual project environment.' },
    ],
    takeaways: [...COMMON_TAKEAWAYS, 'Tests and mock interviews on completion', ...CLOSING_TAKEAWAYS],
    days: [
        {
            title: 'Manual testing foundations and test scenarios',
            body: 'Software basics, testing concepts, test scenarios and beginner test-case thinking.',
        },
        {
            title: 'Test cases and bug reporting',
            body: 'Writing structured test cases, spotting defects, logging clear bug reports and daily practice tasks.',
        },
        {
            title: 'API testing basics and Postman requests',
            body: 'How APIs work, sending requests in Postman, and inspecting request and response structures.',
        },
        {
            title: 'HTTP status codes and API validation',
            body: 'Reading and validating HTTP status codes and responses, with practical API test scenarios.',
        },
        {
            title: 'Real-world testing practice and evaluation',
            body: 'Manual and API testing in a real project environment, practical assignments and tests, and a review of your next steps.',
        },
    ],
    kit: [
        { title: 'Workshop and starter kit', body: 'Simple test cases, a bug report sheet, beginner SQL and API tasks, and a checklist.' },
        { title: 'Live career check', body: 'See whether testing fits your background and how long it takes to get job-ready.' },
        { title: '1-on-1 roadmap session', body: 'A personal, step-by-step plan for what to learn first.' },
        { title: 'Workshop certificate', body: 'A certificate for completing the workshop.' },
    ],
    steps: [
        {
            title: 'Try real testing tasks',
            body: 'See how testers find bugs and write test steps, using a simple starter kit. No experience needed.',
            points: ['Write test cases and test scenarios', 'Report a bug clearly', 'Send API requests in Postman and read status codes', 'See how testing runs in a real project'],
        },
        directionStep(
            'your next steps in testing',
            'Whether testing fits your background, and how long it takes to get job-ready',
            'A step-by-step plan for what to learn first',
        ),
        certificateStep,
    ],
    reasons: [
        { title: 'See before you decide', body: 'Find out what software testing work feels like before a bigger commitment.' },
        { title: 'Clear next steps', body: 'Leave with a personal study plan, starter practice sheets and a certificate.' },
        { title: 'Pick your topic', body: 'Keep software testing, or switch to data science or AI prompt engineering in the form.' },
    ],
    faqs: [
        durationFaq,
        modeFaq,
        kitFaq,
        { question: 'Do I need any experience?', answer: ['No. You work through simple testing tasks with a starter kit, and no experience is needed.'] },
        certificateFaq,
        priceFaq,
        afterPaymentFaq,
        failedPaymentFaq,
        switchFaq,
    ],
};

export const dataScienceWorkshop: WorkshopPage = {
    slug: 'data-science',
    trackName: 'Data Science',
    meta: {
        title: 'Data Science Workshop | Cinute Digital',
        description: 'A hands-on data science workshop with a career check, a 1-on-1 roadmap and a certificate.',
    },
    postRegistrationNote: 'Your syllabus request is received. Want hands-on data practice and a 1-on-1 roadmap too?',
    hero: {
        heading: { lead: 'Hands-on workshop', main: 'Data Science', tail: 'Try it before you decide' },
        subheading:
            'Work on real data tasks, get a career check and a 1-on-1 roadmap, and earn a certificate.',
    },
    format: FORMAT,
    learn: [
        { title: 'Advanced Excel for business', body: 'Data cleaning, XLOOKUP, pivot tables and summary reports.' },
        { title: 'SQL for data extraction', body: 'Database queries, filtering, aggregations, conditions and joins.' },
        { title: 'Power BI and data storytelling', body: 'Interactive dashboards, KPI tracking and business insights.' },
    ],
    takeaways: [...COMMON_TAKEAWAYS, 'A real business dataset analysis project', 'Test and mock interview on completion', ...CLOSING_TAKEAWAYS],
    days: [
        {
            title: 'Analytics basics and data cleaning in Excel',
            body: 'Data types, handling missing values, text to columns, conditional formatting, sorting and filtering.',
        },
        {
            title: 'Business formulas and pivot tables',
            body: 'XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, dynamic pivot tables and slicers for quick reports.',
        },
        { title: 'SQL basics and data extraction', body: 'Relational databases, SELECT, WHERE, ORDER BY, GROUP BY and HAVING.' },
        { title: 'SQL joins and multi-table analysis', body: 'INNER JOIN, LEFT JOIN, combining datasets and writing practical business queries.' },
        {
            title: 'Power BI dashboard and project showcase',
            body: 'Import data into Power BI, build bar, line, card and donut visuals, publish a one-page dashboard, then an assessment.',
        },
    ],
    kit: [
        { title: 'Workshop and starter kit', body: 'A practice data file, simple SQL, cleaning and chart exercises, a project guide and a checklist.' },
        { title: 'Live career check', body: 'See how your current skills fit data analytics or data science and AI.' },
        { title: '1-on-1 roadmap session', body: 'A personal, step-by-step plan for which skills to build first.' },
        { title: 'Workshop certificate', body: 'A certificate for completing the workshop.' },
    ],
    steps: [
        {
            title: 'Try real data tasks',
            body: 'Work with a beginner-friendly sample dataset and simple exercises to see how data analysis works.',
            points: ['Clean and summarise data in Excel', 'Pull data with SQL queries', 'Build a dashboard in Power BI', 'Analyse a real business dataset'],
        },
        directionStep(
            'your background and goals',
            'How your current skills fit data analytics, or data science and AI',
            'A step-by-step plan for which skills to build first',
        ),
        certificateStep,
    ],
    reasons: [
        { title: 'See before you decide', body: 'Try real data tasks before committing to a full course.' },
        { title: 'Clear next steps', body: 'Leave with a personal learning plan, a starter kit and a certificate.' },
        { title: 'Pick your topic', body: 'Keep data science, or switch to software testing or AI prompt engineering in the form.' },
    ],
    faqs: [durationFaq, modeFaq, kitFaq, certificateFaq, priceFaq, afterPaymentFaq, failedPaymentFaq, switchFaq],
};

export const aiPromptEngineeringWorkshop: WorkshopPage = {
    slug: 'ai-prompt-engineering',
    trackName: 'AI Prompt Engineering',
    meta: {
        title: 'AI Prompt Engineering Workshop | Cinute Digital',
        description: 'A hands-on AI prompt engineering workshop with a career check, a 1-on-1 roadmap and a certificate.',
    },
    postRegistrationNote: 'Your syllabus request is received. Want hands-on AI prompting practice and a 1-on-1 roadmap too?',
    hero: {
        heading: { lead: 'Hands-on workshop', main: 'AI Prompt Engineering', tail: 'Try it before you decide' },
        subheading:
            'Practise clear AI prompting, get a career check and a 1-on-1 roadmap, and earn a certificate.',
    },
    format: FORMAT,
    learn: [
        { title: 'Core prompt engineering', body: 'Zero-shot, few-shot, chain-of-thought and role-based prompting.' },
        { title: 'Modern GenAI tools', body: 'Hands-on with ChatGPT, Claude, Perplexity and image and document AI.' },
        { title: 'Workflow and productivity automation', body: 'AI for research, coding help, report writing and automating routine work.' },
    ],
    takeaways: [
        ...COMMON_TAKEAWAYS.slice(0, 1),
        'Your own AI prompt portfolio and custom GPTs',
        'Daily tasks and hands-on AI exercises',
        'AI hack challenge or capstone test on completion',
        'CDPL certificate',
        'Placement and career guidance for AI-ready roles',
    ],
    days: [
        {
            title: 'The GenAI landscape and prompting basics',
            body: 'How LLMs work (tokens, temperature, context window) and the parts of a prompt: role, task, context, constraints and format.',
        },
        {
            title: 'Advanced prompting techniques',
            body: 'Few-shot, chain-of-thought and step-back prompting, avoiding hallucinations, and improving prompts.',
        },
        {
            title: 'Multimodal AI and productivity tools',
            body: 'Perplexity for cited research, Claude for long-form analysis, and image tools such as Midjourney, Canva Magic and DALL-E.',
        },
        {
            title: 'Custom assistants and workflow automation',
            body: 'Custom GPTs and system instructions, document Q&A (RAG made simple), and automating email and report drafts.',
        },
        {
            title: 'AI ethics, capstone challenge and evaluation',
            body: 'Data privacy and AI ethics, a live prompt-a-thon challenge, a final quiz and the certificate showcase.',
        },
    ],
    kit: [
        { title: 'Workshop and starter kit', body: 'Easy prompt templates, step-by-step exercises for study and work tasks, and a prompt sheet.' },
        { title: 'Live career check', body: 'See how AI skills fit your studies, your current job or a career switch.' },
        { title: '1-on-1 roadmap session', body: 'Personal guidance on which AI or tech path suits you next.' },
        { title: 'Workshop certificate', body: 'A certificate for completing the workshop.' },
    ],
    steps: [
        {
            title: 'Practise clear AI prompting',
            body: 'Learn to give AI tools clear instructions so you get useful answers, not generic replies, using a starter prompt kit.',
            points: ['Use zero-shot, few-shot and chain-of-thought prompts', 'Work with ChatGPT, Claude and Perplexity', 'Automate research and report drafts', 'Build a custom GPT and a prompt portfolio'],
        },
        directionStep(
            'using AI in your career',
            'How AI skills fit your studies, your current job or a career switch',
            'Guidance on which AI or tech path suits you next',
        ),
        certificateStep,
    ],
    reasons: [
        { title: 'See before you decide', body: 'Practise AI prompting hands-on before choosing a longer course.' },
        { title: 'Clear next steps', body: 'Leave with a ready-to-use prompt sheet, a personal roadmap and a certificate.' },
        { title: 'Pick your topic', body: 'Keep AI prompt engineering, or switch to software testing or data science in the form.' },
    ],
    faqs: [durationFaq, modeFaq, kitFaq, certificateFaq, priceFaq, afterPaymentFaq, failedPaymentFaq, switchFaq],
};

export const WORKSHOP_PAGES: Record<string, WorkshopPage> = {
    [softwareTestingWorkshop.slug]: softwareTestingWorkshop,
    [dataScienceWorkshop.slug]: dataScienceWorkshop,
    [aiPromptEngineeringWorkshop.slug]: aiPromptEngineeringWorkshop,
};

export const WORKSHOP_TRACK_OPTIONS: LandingPageOption[] = Object.values(WORKSHOP_PAGES).map((w) => ({
    value: w.slug,
    label: w.trackName,
}));

export function getWorkshopPage(slug: string): WorkshopPage | undefined {
    return WORKSHOP_PAGES[slug];
}
