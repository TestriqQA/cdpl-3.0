import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/seo-config';
import { CAMPUS_ADDRESS, PHONE_ALT_DISPLAY, PHONE_DISPLAY } from '@/lib/campus-info';

/** Minimal X (formerly Twitter) logo */
function XLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="currentColor" {...props}>
      <path d="M18.146 2.25H21.5l-7.49 8.55 8.79 10.95H16.52l-5.36-6.68-6.13 6.68H2.67l8.02-8.74L2.25 2.25h6.18l4.86 6.03 4.856-6.03Zm-1.054 18.9h1.786L7.988 3.95H6.093l10.999 17.2Z" />
    </svg>
  );
}

type FooterItem = { label: string; href: string };
type Group = FooterItem & { links: FooterItem[] };

const ST = '/courses/software-testing-course';
const DS = '/courses/ds-ml-courses';
const BI = '/courses/bi-courses';
const DM = '/courses/digital-marketing-courses';
const AI = '/courses/artificial-intelligence-courses';
const CS = '/courses/cyber-security-courses';

// One inner array per column. Each heading links to the category page.
const COURSE_COLUMNS: Group[][] = [
  [
    {
      label: 'Software Testing',
      href: ST,
      links: [
        { label: 'Manual Software Testing', href: `${ST}/manual-testing-course` },
        { label: 'Advanced Automation Testing', href: `${ST}/automation-testing-course` },
        { label: 'Manual & Automation Testing', href: `${ST}/advance-manual-automation-testing` },
        { label: 'Advanced Software Testing', href: `${ST}/advance-software-testing` },
        { label: 'API Testing', href: `${ST}/api-testing` },
        { label: 'ETL Testing', href: `${ST}/etl-testing` },
        { label: 'MySQL & DBMS', href: `${ST}/dbms-course` },
        { label: 'Java Programming', href: `${ST}/java-course` },
      ],
    },
  ],
  [
    {
      label: 'Data Science',
      href: DS,
      links: [
        { label: 'Data Science & AI Master Program', href: `${DS}/ai-course` },
        { label: 'Data Science & ML Masterclass', href: `${DS}/data-science-course` },
        { label: 'Machine Learning with Python', href: `${DS}/machine-learning-course` },
        { label: 'ML Algorithms using Python', href: `${DS}/machine-learning-using-python` },
        { label: 'Deep Learning, NLP & Gen AI', href: `${DS}/generative-ai-course` },
        { label: 'ML & Visualization using R', href: `${DS}/data-visualization-in-r-programming` },
        { label: 'Python Programming', href: `${ST}/python-course` },
      ],
    },
  ],
  [
    {
      label: 'Data Analytics & BI',
      href: BI,
      links: [
        { label: 'Data Analytics Hero Program', href: `${BI}/data-analytics` },
        { label: 'Data Analytics with Python', href: `${BI}/data-analytics-python` },
        { label: 'Excel for Data Analytics', href: `${BI}/data-analytics-and-visualization` },
        { label: 'Data Analytics with Tableau', href: `${BI}/data-analytics-with-tableau` },
        { label: 'Data Analytics with Power BI', href: `${BI}/power-bi-course` },
        { label: 'BI & Big Data Engineering', href: `${BI}/masters-in-data-engineering` },
      ],
    },
  ],
  [
    {
      label: 'Digital Marketing',
      href: DM,
      links: [
        { label: 'Digital Marketing & Analytics', href: `${DM}/digital-marketing-course` },
        { label: 'AI for Business Owners', href: `${DM}/ai-in-digital-marketing` },
        { label: 'Digital Marketing AI Bootcamp', href: `${DM}/ai-bootcamp` },
      ],
    },
    {
      label: 'Artificial Intelligence',
      href: AI,
      links: [{ label: 'Prompt Engineering', href: `${AI}/prompt-engineering-course` }],
    },
    {
      label: 'Cyber Security',
      href: CS,
      links: [
        { label: 'Foundation Programme', href: `${CS}/cyber-security-foundation-course` },
        { label: 'Professional Programme', href: `${CS}/cyber-security-professional-course` },
        { label: 'Master Programme', href: `${CS}/cyber-security-master-program` },
      ],
    },
  ],
];

const INSTITUTE: FooterItem[] = [
  { label: 'About CDPL', href: '/about-us' },
  { label: 'Our Team', href: '/our-team' },
  { label: 'Mentors', href: '/mentors' },
  { label: 'Placements', href: '/jobs/placements' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Careers', href: '/jobs/careers' },
  { label: 'Affiliate Program', href: '/cdpl-affiliate-program' },
  { label: 'Contact Us', href: '/contact-us' },
];

const QUICK_LINKS: FooterItem[] = [
  { label: 'Live Jobs', href: '/jobs/live-jobs' },
  { label: 'Job Openings', href: '/jobs/job-openings' },
  { label: 'Services', href: '/services' },
  { label: 'Events', href: '/events' },
  { label: 'Blog', href: '/blog' },
  { label: 'Mock Test', href: '/mock-test' },
  { label: 'ISTQB Registration', href: '/istqb-registration' },
  { label: 'AAA Certification', href: '/aaa-certification' },
  { label: 'ACTD Certification', href: '/actd-certification' },
  { label: 'Validate Certificate', href: '/cdpl-certificate-validation' },
  { label: 'Locations We Serve', href: '/locations-we-serve' },
];

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/cinutedigital', Icon: Facebook },
  { label: 'X (Twitter)', href: 'https://x.com/cinutedigital', Icon: XLogo },
  { label: 'YouTube', href: 'https://www.youtube.com/@cinutedigital', Icon: Youtube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cinute-digital/', Icon: Linkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/cinutedigital/', Icon: Instagram },
];

const BADGES = [
  { src: '/images/msme.png', alt: 'MSME', width: 140, height: 160 },
  { src: '/images/Skill-India-Color.svg', alt: 'Skill India', width: 158, height: 130 },
  { src: '/images/ISO-9001.png', alt: 'ISO 9001 Certified', width: 153, height: 77 },
  { src: '/images/ISO-27001.png', alt: 'ISO 27001 Certified', width: 153, height: 77 },
  { src: '/images/Trustpilot.png', alt: 'Trustpilot', width: 235, height: 57 },
];

const POLICIES: FooterItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookies Policy', href: '/cookies-policy' },
  { label: 'Terms and Conditions', href: '/terms-of-service' },
  { label: 'Cancellation/Refund Policy', href: '/cancellation-refund-policy' },
];

const LINK = 'inline-block py-1 text-sm leading-snug text-blue-100/80 transition-colors hover:text-white';
const TILE = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-white';

/** Column heading: white text over a short orange line. */
function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-base font-bold leading-snug text-white after:mt-2.5 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-brand">
      {children}
    </h2>
  );
}

function LinkList({ links }: { links: FooterItem[] }) {
  return (
    <ul className="mt-4 space-y-1.5">
      {links.map((l) => (
        <li key={l.href}><Link href={l.href} className={LINK}>{l.label}</Link></li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        {/* Brand and socials */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image src="/cdpl-logo.png" alt="Cinute Digital logo" width={56} height={56} />
            <div>
              <p className="text-2xl font-bold tracking-tight">Cinute Digital</p>
              <p className="mt-0.5 text-sm text-blue-100/80">Software Testing, Data Science &amp; AI training</p>
            </div>
          </div>
          <ul className="flex gap-2.5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} title={label} aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-colors hover:border-brand hover:bg-brand">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <address className="mt-8 grid gap-6 rounded-2xl bg-white/[0.07] p-5 not-italic sm:p-6 lg:grid-cols-[1.7fr_1fr_1fr] lg:gap-8">
          <a href={BUSINESS_INFO.maps.place} title="View Head Office Location on Google Maps" className="group flex items-center gap-4">
            <span className={TILE}><MapPin className="h-5 w-5" aria-hidden="true" /></span>
            <span className="text-sm leading-relaxed text-blue-100 transition-colors group-hover:text-white">{CAMPUS_ADDRESS}</span>
          </a>
          <div className="flex items-center gap-4">
            <span className={TILE}><Phone className="h-5 w-5" aria-hidden="true" /></span>
            <span className="text-[15px] font-semibold leading-relaxed">
              <a href={`tel:${BUSINESS_INFO.phoneAlt}`} title="Call CDPL" className="block whitespace-nowrap hover:underline">{PHONE_ALT_DISPLAY}</a>
              <a href={`tel:${BUSINESS_INFO.phone}`} title="Call CDPL" className="block whitespace-nowrap hover:underline">{PHONE_DISPLAY}</a>
            </span>
          </div>
          <a href={`mailto:${BUSINESS_INFO.email}`} className="group flex items-center gap-4">
            <span className={TILE}><Mail className="h-5 w-5" aria-hidden="true" /></span>
            <span className="break-all text-[15px] font-semibold group-hover:underline">{BUSINESS_INFO.email}</span>
          </a>
        </address>

        {/* Courses and institute */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:gap-x-8">
          {COURSE_COLUMNS.map((groups) => (
            <div key={groups[0].label} className="space-y-9">
              {groups.map((g) => (
                <div key={g.label}>
                  <Heading><Link href={g.href} className="transition-colors hover:text-brand">{g.label}</Link></Heading>
                  <LinkList links={g.links} />
                </div>
              ))}
            </div>
          ))}
          <div className="max-lg:col-span-2 max-lg:[&_ul]:grid max-lg:[&_ul]:grid-cols-2 max-lg:[&_ul]:gap-x-6">
            <Heading>Institute</Heading>
            <LinkList links={INSTITUTE} />
          </div>
        </div>

        {/* Quick links */}
        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-1.5 border-t border-white/15 pt-6 lg:justify-between lg:gap-x-4" aria-label="Quick links">
          {QUICK_LINKS.map((l) => (
            <li key={l.href}><Link href={l.href} className={LINK}>{l.label}</Link></li>
          ))}
        </ul>

        {/* Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 rounded-2xl bg-white px-6 py-5 lg:px-8 lg:justify-between">
          {BADGES.map((b) => (
            <Image key={b.src} src={b.src} alt={b.alt} width={b.width} height={b.height} className="h-11 w-auto object-contain" />
          ))}
          <a href="https://www.testriq.com/" title="Powered by TestRiq QA Lab" className="flex items-center gap-2 text-sm font-semibold text-slate-600">
            Powered By
            <Image src="/images/Testriq-Logo-1.webp" alt="Testriq_logo" width={130} height={46} className="h-7 w-auto" />
          </a>
        </div>
      </div>

      {/* Copyright and policies */}
      <div className="bg-[#122e54]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 pr-20 text-xs leading-relaxed text-blue-100/80 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Cinute Digital Private Limited. All Rights Reserved. ISO 9001:2015 (QMS) 27001:2013 (ISMS) Certified Company.</p>
          <ul className="flex shrink-0 flex-wrap gap-x-5 gap-y-1">
            {POLICIES.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
