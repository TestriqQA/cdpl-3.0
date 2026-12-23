import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Bug, Brain, ChevronRight, Database, Megaphone, PieChart, ShieldCheck, Sparkles } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES, type CourseCategoryKey, type CourseSlug } from '@/data/courses/registry';

// aiTag only where the course syllabus itself covers AI.
interface CourseGroup {
  category: CourseCategoryKey;
  Icon: React.ComponentType<{ className?: string }>;
  description: string;
  linkText: string;
  tools: { name: string; logo: string }[];
  courses: { slug: CourseSlug; name: string; hours: number; aiTag?: string }[];
}

const GROUPS: CourseGroup[] = [
  {
    category: 'software-testing',
    Icon: Bug,
    description: 'Manual, automation and API testing, from your first test case to full frameworks.',
    linkText: 'All Software Testing courses',
    tools: [
      { name: 'Selenium', logo: 'selenium-logo.svg' },
      { name: 'Java', logo: 'java-logo.svg' },
      { name: 'Postman', logo: 'postman-logo.svg' },
      { name: 'Playwright', logo: 'playwright-logo.webp' },
      { name: 'Jira', logo: 'jira-logo.svg' },
    ],
    courses: [
      { slug: 'manual-testing-course', name: 'Manual Software Testing', hours: 50 },
      { slug: 'automation-testing-course', name: 'Advanced Automation Testing', hours: 85, aiTag: 'AI-Assisted Testing' },
      { slug: 'advance-manual-automation-testing', name: 'Manual & Automation Testing Master Program', hours: 180, aiTag: 'AI-Assisted Testing' },
    ],
  },
  {
    category: 'ds-ml',
    Icon: Database,
    description: 'Python, statistics, machine learning and deep learning with real datasets.',
    linkText: 'All Data Science courses',
    tools: [
      { name: 'Python', logo: 'python-logo.svg' },
      { name: 'Pandas', logo: 'pandas-logo.svg' },
      { name: 'scikit-learn', logo: 'scikit-learn-logo.svg' },
      { name: 'TensorFlow', logo: 'tensorflow-logo.svg' },
      { name: 'Jupyter', logo: 'jupyter-logo.svg' },
    ],
    courses: [
      { slug: 'machine-learning-course', name: 'Machine Learning & Data Science with Python', hours: 95, aiTag: 'AI & ML' },
      { slug: 'generative-ai-course', name: 'Deep Learning, NLP and Generative AI', hours: 55, aiTag: 'Gen AI' },
      { slug: 'data-science-course', name: 'Advanced Data Science & ML Masterclass', hours: 200, aiTag: 'AI & ML' },
    ],
  },
  {
    category: 'bi',
    Icon: PieChart,
    description: 'Excel, SQL, Power BI, Tableau and Python for reporting and analysis.',
    linkText: 'All Data Analytics courses',
    tools: [
      { name: 'Excel', logo: 'excel-logo.svg' },
      { name: 'Power BI', logo: 'power-bi-logo.svg' },
      { name: 'Tableau', logo: 'tableau-logo.svg' },
      { name: 'Python', logo: 'python-logo.svg' },
    ],
    courses: [
      { slug: 'data-analytics', name: 'Advanced Data Analytics Hero Program', hours: 90 },
      { slug: 'power-bi-course', name: 'Data Analytics with Power BI', hours: 20 },
      { slug: 'data-analytics-with-tableau', name: 'Data Analytics with Tableau', hours: 20 },
    ],
  },
  {
    category: 'ai',
    Icon: Brain,
    description: 'Generative AI, large language models and prompt engineering for everyday work.',
    linkText: 'Explore Artificial Intelligence',
    tools: [
      { name: 'ChatGPT', logo: 'OpenAI-logo.png' },
      { name: 'Gemini', logo: 'gemini-logo.svg' },
      { name: 'Claude', logo: 'anthropic-logo.svg' },
      { name: 'Midjourney', logo: 'Midjourney-logo.png' },
    ],
    courses: [{ slug: 'prompt-engineering-course', name: 'Prompt Engineering with Gen AI', hours: 20, aiTag: 'Gen AI Tools' }],
  },
  {
    category: 'cyber-security',
    Icon: ShieldCheck,
    description: 'Networks, Linux, vulnerability scanning, SOC monitoring and incident response.',
    linkText: 'All Cyber Security courses',
    tools: [
      { name: 'Kali Linux', logo: 'kali-linux-logo.svg' },
      { name: 'Wireshark', logo: 'wireshark-logo.svg' },
      { name: 'Burp Suite', logo: 'burp-suite-logo.svg' },
      { name: 'Nmap', logo: 'nmap-logo.png' },
      { name: 'Splunk', logo: 'splunk-logo.svg' },
    ],
    courses: [
      { slug: 'cyber-security-foundation-course', name: 'Cybersecurity Foundation Programme', hours: 72 },
      { slug: 'cyber-security-professional-course', name: 'Cybersecurity Professional Programme', hours: 144 },
      { slug: 'cyber-security-master-program', name: 'Master Cybersecurity Professional Programme', hours: 360, aiTag: 'AI Security' },
    ],
  },
  {
    category: 'digital-marketing',
    Icon: Megaphone,
    description: 'Campaigns, analytics and AI tools for marketers and business owners.',
    linkText: 'All Digital Marketing courses',
    tools: [
      { name: 'Google Ads', logo: 'google-ads-logo.svg' },
      { name: 'Google Analytics', logo: 'google-analytics-logo.svg' },
      { name: 'Semrush', logo: 'semrush-logo.svg' },
      { name: 'Canva', logo: 'canva-logo.svg' },
    ],
    courses: [
      { slug: 'digital-marketing-course', name: 'AI-Driven Digital Marketing & Analytics', hours: 80, aiTag: 'AI-Powered' },
      { slug: 'ai-in-digital-marketing', name: 'Digital Marketing and AI for Business Owners', hours: 50, aiTag: 'AI-Powered' },
      { slug: 'ai-bootcamp', name: 'Digital Marketing with AI Bootcamp', hours: 30, aiTag: 'AI-Powered' },
    ],
  },
];

/** HomeFeaturedCoursesSection - the six course groups, each with its top courses. */
export default function HomeFeaturedCoursesSection() {
  return (
    <section className="bg-navy py-14 lg:py-20" aria-labelledby="featured-courses-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <h2 id="featured-courses-heading" className="text-balance text-3xl font-bold leading-tight text-white sm:text-4xl">
            Explore Our <span className="whitespace-nowrap text-brand">Industry-Ready</span> Courses
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Live online or in our classroom, with weekday and weekend batches.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {GROUPS.map(({ category, Icon, description, linkText, tools, courses }) => {
            const { name, href } = COURSE_CATEGORIES[category];
            return (
              <article
                key={category}
                className="group flex w-full flex-col rounded-2xl bg-white p-6 shadow-lg transition-transform duration-300 hover:-translate-y-1 md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e1ecfa] text-navy transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-bold leading-snug text-slate-900">{name}</h3>
                </div>
                <p className="mt-3 leading-relaxed text-gray-600">{description}</p>

                <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label={`Tools in ${name}`}>
                  {tools.map((tool) => (
                    <li key={tool.name} title={tool.name} className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white">
                      <Image src={`/techstack_logos/${tool.logo}`} alt={tool.name} width={24} height={24} className="h-6 w-6 object-contain" />
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 divide-y divide-slate-100 border-y border-slate-100">
                  {courses.map((course) => (
                    <li key={course.slug}>
                      <Link
                        href={COURSES[course.slug].href}
                        className="group/course flex items-center gap-3 py-3 text-slate-800 transition-colors hover:text-navy"
                      >
                        <span className="min-w-0 flex-1 text-[15px] font-semibold leading-snug">
                          {course.name}
                          {course.aiTag && (
                            <span className="mt-1.5 flex w-fit items-center gap-1 rounded-md bg-orange-100 px-2 py-0.5 text-xs font-semibold text-orange-700">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              {course.aiTag}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 text-sm text-slate-500">{course.hours} hrs</span>
                        <ChevronRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-brand transition-transform duration-200 group-hover/course:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={href}
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-bold text-navy underline-offset-4 hover:underline"
                >
                  {linkText}
                  <ArrowRight className="h-4 w-4 text-brand" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center lg:mt-12">
          <Link
            href="/courses"
            title="View All Courses"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 font-bold text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span>View All Courses</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
