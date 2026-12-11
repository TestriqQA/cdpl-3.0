import type { CourseLandingPage } from './types';

export const dataScienceAiLandingPage: CourseLandingPage = {
    slug: 'data-science-ai',
    trackName: 'Data Science & AI',
    workshopSlug: 'data-science',
    meta: {
        title: 'Start Your Career in Data Science & AI | CDPL (Cinute Digital)',
        description:
            'Learn SQL, Python, data analysis and machine learning step by step with live mentor classes, recordings, hands-on projects and job placement support.',
    },
    headerCta: 'Get the syllabus',
    hero: {
        heading: { lead: 'Start your career', main: 'Data Science and AI', tail: 'one step at a time' },
        subheading: [
            'Learn how to read, clean and analyse data to solve real business problems. You get live classes with a mentor, class recordings, hands-on projects, a guaranteed internship and help finding a job.',
        ],
        bullets: [
            ['Starts from the basics'],
            ['Excel and SQL to Python and ML'],
            ['Missed a class? Rewatch or rejoin'],
        ],
        trustStrip: [
            'Live classes and recordings',
            'Guaranteed internship',
            'Hands-on projects',
            'Interview and job support',
            'EMI options',
        ],
    },
    form: {
        title: 'Get the free data science and AI syllabus and a career call',
        subtitle: 'Answer a few questions so we can suggest where you should start.',
        trackLabel: 'Which path interests you most?',
        trackOptions: [
            { value: 'complete_ds_ml_ai', label: 'Complete data science, machine learning and AI' },
            { value: 'data_analytics', label: 'Data analytics (SQL, Excel, dashboards and reports)' },
            { value: 'python_ml', label: 'Python and machine learning, basic to advanced' },
            { value: 'not_sure', label: 'Not sure yet, please guide me' },
        ],
        statusOptions: [
            { value: 'student_fresher', label: 'College student or fresher' },
            { value: 'recent_graduate', label: 'Recent graduate looking for a job' },
            { value: 'non_it', label: 'Working in a non-IT, Excel or operations role' },
            { value: 'it_tech', label: 'Working in IT or tech' },
        ],
    },
    audience: {
        heading: 'Who this course is for',
        cards: [
            {
                title: 'Student or fresh graduate?',
                body: 'See how data is used in real companies and build projects you can show recruiters.',
            },
            {
                title: 'Working with Excel or in a back office role?',
                body: 'Go beyond basic spreadsheets to SQL, visual reports, Python and decisions backed by data.',
            },
            {
                title: 'Already working in tech?',
                body: 'Add data analysis, machine learning models and current AI tools to your skills.',
            },
        ],
    },
    curriculum: {
        heading: 'What you will learn',
        modules: [
            {
                title: 'Data analysis with Excel, SQL and Power BI',
                body: ['Clean messy spreadsheets, pull numbers with SQL and build dashboards a manager can read.'],
            },
            {
                title: 'Python for data science',
                body: ['Start from zero, then use pandas and NumPy to sort, summarise and find patterns in large data sets.'],
            },
            {
                title: 'Machine learning',
                body: ['Train models on past data to predict what happens next, like which customers may leave, and measure how often they are right.'],
            },
            {
                title: 'Generative AI and real projects',
                body: ['Work with tools like ChatGPT and Hugging Face, and finish portfolio projects you can explain in an interview.'],
            },
        ],
    },
    tools: {
        heading: 'Tools you will use',
        intro: 'The tools data teams use at work, covered across our data science and AI courses. Your advisor will tell you which ones your batch includes.',
        groups: [
            {
                module: 'Spreadsheets, SQL and dashboards',
                tools: [
                    { name: 'Excel', logo: '/techstack_logos/excel-logo.svg' },
                    { name: 'MySQL', logo: '/techstack_logos/mysql-logo.svg' },
                    { name: 'Power BI', logo: '/techstack_logos/power-bi-logo.svg' },
                    { name: 'Tableau', logo: '/techstack_logos/tableau-logo.svg' },
                ],
            },
            {
                module: 'Python and data analysis',
                tools: [
                    { name: 'Python', logo: '/techstack_logos/python-logo.svg' },
                    { name: 'Jupyter', logo: '/techstack_logos/jupyter-logo.svg' },
                    { name: 'pandas', logo: '/techstack_logos/pandas-logo.svg' },
                    { name: 'NumPy', logo: '/techstack_logos/numpy-logo.svg' },
                    { name: 'SciPy', logo: '/techstack_logos/scipy-logo.svg' },
                    { name: 'R', logo: '/techstack_logos/r-logo.svg' },
                ],
            },
            {
                module: 'Charts and visualisation',
                tools: [
                    { name: 'Matplotlib', logo: '/techstack_logos/matplotlib-logo.svg' },
                    { name: 'Seaborn', logo: '/techstack_logos/seaborn-logo.png' },
                    { name: 'Plotly', logo: '/techstack_logos/plotly-logo.svg' },
                ],
            },
            {
                module: 'Machine learning and deep learning',
                tools: [
                    { name: 'scikit-learn', logo: '/techstack_logos/scikit-learn-logo.svg' },
                    { name: 'TensorFlow', logo: '/techstack_logos/tensorflow-logo.svg' },
                    { name: 'Keras', logo: '/techstack_logos/keras-logo.svg' },
                    { name: 'PyTorch', logo: '/techstack_logos/pytorch-logo.svg' },
                ],
            },
            {
                module: 'Generative AI and NLP',
                tools: [
                    { name: 'Hugging Face', logo: '/techstack_logos/Hugging-logo.png' },
                    { name: 'spaCy', logo: '/techstack_logos/spacy-logo.svg' },
                    { name: 'ChatGPT', logo: '/techstack_logos/OpenAI-logo.png' },
                    { name: 'Gemini', logo: '/techstack_logos/gemini-logo.svg' },
                    { name: 'Claude', logo: '/techstack_logos/anthropic-logo.svg' },
                ],
            },
            {
                module: 'Deploying your work',
                tools: [
                    { name: 'Git', logo: '/techstack_logos/git-logo.svg' },
                    { name: 'Docker', logo: '/techstack_logos/docker-logo.svg' },
                    { name: 'FastAPI', logo: '/techstack_logos/fastapi-logo.webp' },
                    { name: 'AWS', logo: '/techstack_logos/amazonwebservices-logo.svg' },
                ],
            },
        ],
        skillsHeading: 'By the end of the course, you will be able to',
        skills: [
            'Clean messy data and pull what you need with SQL',
            'Build charts, reports and dashboards people can read',
            'Analyse data in Python with pandas and NumPy',
            'Use basic statistics to spot patterns',
            'Build a machine learning model and check how accurate it is',
            'Use AI tools like ChatGPT to speed up your data work',
            'Explain your portfolio projects in an interview',
        ],
    },
    outcomes: {
        heading: 'Projects, an internship and help getting a job',
        items: [
            {
                icon: 'data',
                title: 'Work on real problems',
                body: [
                    'Find out why customers leave, predict sales, spot unusual activity and group customers, with examples from finance, retail and healthcare.',
                ],
            },
            {
                icon: 'internship',
                title: 'Guaranteed internship',
                body: [
                    'Get work experience through an internship, plus help with your resume, mock interviews and placement assistance.',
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
            'A hands-on introduction to data science, followed by a one-on-one career consultation. Participants receive a certificate and 30% off the full course fee.',
        ],
        perks: ['Hands-on data tasks', '1-on-1 career roadmap', 'Workshop certificate', 'Live career check'],
        cta: 'Book your workshop seat',
    },
    faqs: [
        {
            question: 'Do I need to be good at coding to start?',
            answer: ['No. You start with beginner-friendly steps, and mentors guide you as you practise.'],
        },
        {
            question: 'What if I miss a class or get stuck on a topic?',
            answer: ['You can sit in a revised batch, talk to a mentor or rewatch the recording, so you stay on track.'],
        },
        {
            question: 'Do I get an internship and placement support?',
            answer: ['Yes. You get a guaranteed internship, hands-on projects, mock interviews and placement assistance.'],
        },
        {
            question: 'What will I learn?',
            answer: ['Data analysis with Excel, SQL and Power BI, Python for data science, machine learning, and generative AI with real projects.'],
        },
        {
            question: 'Are the classes live or recorded?',
            answer: ['Classes are live with a mentor, and you also get the class recordings.'],
        },
        {
            question: 'Which tools will I use?',
            answer: ['The tools data teams use at work, such as Excel, Power BI, Python, pandas and scikit-learn. Your advisor will tell you which ones your batch includes.'],
        },
        {
            question: 'Can I pay in instalments?',
            answer: ['Ask the career advisor about batch timings and EMI options on your call.'],
        },
        {
            question: 'What happens after I fill in the form?',
            answer: ['We send you the data science and AI syllabus, and a career advisor calls you.'],
        },
    ],
    finalCta: {
        heading: 'Ready to start learning data and AI?',
        button: 'Get the syllabus',
    },
};
