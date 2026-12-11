import type { CourseLandingPage } from './types';

export const softwareTestingLandingPage: CourseLandingPage = {
    slug: 'software-testing',
    trackName: 'Software Testing',
    workshopSlug: 'software-testing',
    meta: {
        title: 'Start Your Career in Software Testing | CDPL (Cinute Digital)',
        description:
            'Learn manual testing, SQL, API testing and automation step by step with live mentor classes, recordings, practice projects and job placement support.',
    },
    headerCta: 'Get the syllabus',
    hero: {
        heading: { lead: 'Start your career', main: 'Software Testing', tail: 'even if you are new to coding' },
        subheading: [
            'Learn how to test apps and websites step by step. You get live classes with a mentor, class recordings, real practice projects, a guaranteed internship, mock interviews and help finding a job.',
        ],
        bullets: [
            ['No coding needed to start'],
            ['Manual, API, SQL and automation'],
            ['Missed a class? Rewatch or rejoin'],
        ],
        trustStrip: [
            'Live classes and recordings',
            'Guaranteed internship',
            'Beginner friendly',
            'Mock interviews and job support',
            'EMI options',
        ],
    },
    form: {
        title: 'Get the free software testing syllabus and a career call',
        subtitle: 'Answer a few questions so we can guide you based on your background.',
        trackLabel: 'What do you want to learn?',
        trackOptions: [
            { value: 'complete_software_testing', label: 'Complete software testing (manual, automation and API)' },
            { value: 'manual_sql_api', label: 'Manual testing, SQL and API testing' },
            { value: 'automation_testing', label: 'Automation testing (Selenium and frameworks)' },
            { value: 'not_sure', label: 'Not sure yet, please guide me' },
        ],
        statusOptions: [
            { value: 'student_fresher', label: 'College student or fresher' },
            { value: 'recent_graduate', label: 'Recent graduate looking for a job' },
            { value: 'non_it', label: 'Working in a non-IT role (sales, support, admin)' },
            { value: 'it_tech', label: 'Working in IT or tech' },
        ],
    },
    audience: {
        heading: 'Who this course is for',
        cards: [
            {
                title: 'Student or fresh graduate?',
                body: 'Build testing skills from scratch and see how real software teams check quality before a launch.',
            },
            {
                title: 'Working in a non-IT job?',
                body: 'Move into tech in a practical way, starting with simple testing steps, bug reports and mentor support.',
            },
            {
                title: 'Already working in support or testing?',
                body: 'Go from basic testing or support work to database checks, API testing and test automation.',
            },
        ],
    },
    curriculum: {
        heading: 'What you will learn',
        modules: [
            {
                title: 'Manual testing',
                body: ['Check an app by hand the way QA teams do. Write test cases, log bugs in Jira and learn the SDLC and STLC.'],
            },
            {
                title: 'SQL for testers',
                body: ['Write simple SQL queries to check that sign-ups, orders and payments are saved correctly in the database.'],
            },
            {
                title: 'API testing',
                body: ['Every tap in an app sends a request to a server. Use Postman to check that the right response comes back.'],
            },
            {
                title: 'Automation testing with Selenium',
                body: ['Write small scripts that click through a website for you, so the same tests run again without doing them by hand.'],
            },
        ],
    },
    tools: {
        heading: 'Tools you will use',
        intro: 'The tools QA teams use at work, covered across our software testing courses. Your advisor will tell you which ones your batch includes.',
        groups: [
            {
                module: 'Test management and bug tracking',
                tools: [
                    { name: 'Jira', logo: '/techstack_logos/jira-logo.svg' },
                    { name: 'Confluence', logo: '/techstack_logos/confluence-logo.svg' },
                    { name: 'TestRail', logo: '/techstack_logos/testrail-logo.svg' },
                    { name: 'Zephyr', logo: '/techstack_logos/zephyr-logo.png' },
                    { name: 'Excel', logo: '/techstack_logos/excel-logo.svg' },
                ],
            },
            {
                module: 'Databases and SQL',
                tools: [
                    { name: 'MySQL', logo: '/techstack_logos/mysql-logo.svg' },
                    { name: 'DBeaver', logo: '/techstack_logos/dbeaver-logo.svg' },
                    { name: 'phpMyAdmin', logo: '/techstack_logos/phpmyadmin-logo.svg' },
                ],
            },
            {
                module: 'API and web testing',
                tools: [
                    { name: 'Postman', logo: '/techstack_logos/postman-logo.svg' },
                    { name: 'REST Assured' },
                    { name: 'Chrome DevTools', logo: '/techstack_logos/chrome-devtools-logo.svg' },
                    { name: 'Fiddler', logo: '/techstack_logos/fiddler-logo.png' },
                    { name: 'Charles Proxy', logo: '/techstack_logos/charles-proxy-logo.svg' },
                    { name: 'OWASP ZAP', logo: '/techstack_logos/owasp-zap-logo.svg' },
                ],
            },
            {
                module: 'Test automation',
                tools: [
                    { name: 'Selenium', logo: '/techstack_logos/selenium-logo.svg' },
                    { name: 'Cypress', logo: '/techstack_logos/cypress-logo.webp' },
                    { name: 'Playwright', logo: '/techstack_logos/playwright-logo.webp' },
                    { name: 'Appium', logo: '/techstack_logos/appium-logo.svg' },
                    { name: 'BrowserStack', logo: '/techstack_logos/browserstack-logo.svg' },
                ],
            },
            {
                module: 'Performance testing',
                tools: [
                    { name: 'JMeter', logo: '/techstack_logos/jmeter-logo.svg' },
                    { name: 'k6', logo: '/techstack_logos/k6-logo.svg' },
                ],
            },
            {
                module: 'CI/CD and version control',
                tools: [
                    { name: 'Jenkins', logo: '/techstack_logos/jenkins-logo.svg' },
                    { name: 'Git', logo: '/techstack_logos/git-logo.svg' },
                    { name: 'GitHub', logo: '/techstack_logos/github-logo.svg' },
                    { name: 'Docker', logo: '/techstack_logos/docker-logo.svg' },
                ],
            },
        ],
        skillsHeading: 'By the end of the course, you will be able to',
        skills: [
            'Write clear test cases and bug reports for a website or app',
            'Check data in a database with SQL queries',
            'Test APIs with Postman and REST Assured',
            'Automate web tests with Selenium, Cypress or Playwright',
            'Run a basic load test with JMeter',
            'Track work in Jira the way Agile teams do',
            'Explain your practice projects in an interview',
        ],
    },
    outcomes: {
        heading: 'Practice, an internship and help getting a job',
        items: [
            {
                icon: 'apps',
                title: 'Practice on real apps',
                body: [
                    'Test the kind of software companies use: shopping carts and payments, banking screens, healthcare apps and business tools.',
                ],
            },
            {
                icon: 'internship',
                title: 'Guaranteed internship',
                body: [
                    'Get work experience through an internship, plus help with your resume and practice interviews, both technical and HR.',
                ],
            },
            {
                icon: 'instalments',
                title: 'Pay in instalments',
                body: ['Ask the career advisor about batch timings and EMI options on your call.'],
            },
        ],
    },
    workshopBridge: {
        heading: 'Join our workshop for hands-on practice and real experience',
        body: [
            'A hands-on introduction to software testing, followed by a one-on-one career consultation. Participants receive a certificate and 30% off the full course fee.',
        ],
        perks: ['Hands-on testing tasks', '1-on-1 career roadmap', 'Workshop certificate', '30% off the course fee if you attend'],
        cta: 'Book your workshop seat',
    },
    faqs: [
        {
            question: 'Do I need to know coding before joining?',
            answer: ['No. You start with simple testing concepts, and mentors guide you step by step.'],
        },
        {
            question: "What if I miss a class or don't understand a topic?",
            answer: ["You can sit in a revised batch, talk to a mentor or rewatch the recording, so you don't get stuck."],
        },
        {
            question: 'Do I get an internship and placement help?',
            answer: ['Yes. The program includes a guaranteed internship, practice projects, mock interviews and placement assistance.'],
        },
        {
            question: 'What will I learn?',
            answer: ['Manual testing, SQL for testers, API testing, and automation testing with Selenium.'],
        },
        {
            question: 'Are the classes live or recorded?',
            answer: ['Classes are live with a mentor, and you also get the class recordings.'],
        },
        {
            question: 'Which tools will I use?',
            answer: ['The tools QA teams use at work, such as Jira, Postman, Selenium and JMeter. Your advisor will tell you which ones your batch includes.'],
        },
        {
            question: 'Can I pay in instalments?',
            answer: ['Ask the career advisor about batch timings and EMI options on your call.'],
        },
        {
            question: 'What happens after I fill in the form?',
            answer: ['We send you the software testing syllabus, and a career advisor calls you.'],
        },
    ],
    finalCta: {
        heading: 'Ready to start in software testing?',
        button: 'Get the syllabus',
    },
};
