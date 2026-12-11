import {
    BriefcaseBusiness,
    ChartColumnIncreasing,
    Check,
    MonitorSmartphone,
    Plus,
    WalletCards,
    type LucideIcon,
} from 'lucide-react';
import type { CourseLandingPage, OutcomeIcon } from '@/data/landing-pages';
import type { Review } from '@/lib/reviews';
import ReviewsMarquee from '@/components/sections/ReviewMarque';
import LandingHeader from './LandingHeader';
import LandingFooter from './LandingFooter';
import CourseLeadForm from './CourseLeadForm';
import LandingViewTracker from './LandingViewTracker';
import RichTextLine from './RichTextLine';
import InView from './InView';
import ToolsSection from './ToolsSection';
import styles from './landing.module.css';

const FORM_ANCHOR = '#hero-form';

const OUTCOME_ICONS: Record<OutcomeIcon, LucideIcon> = {
    apps: MonitorSmartphone,
    data: ChartColumnIncreasing,
    internship: BriefcaseBusiness,
    instalments: WalletCards,
};

const BUTTON_BASE =
    'inline-flex items-center justify-center rounded-xl px-7 py-4 text-base font-bold transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
const BUTTON_LIGHT = `${BUTTON_BASE} border-2 border-white bg-white text-[#193d6d] hover:border-brand hover:bg-brand hover:text-slate-900 focus-visible:ring-white focus-visible:ring-offset-[#193d6d]`;

const cssVar = (name: string, value: string | number) => ({ [`--${name}`]: value }) as React.CSSProperties;

export default function CourseLandingPageView({ page, reviews }: { page: CourseLandingPage; reviews: Review[] }) {
    const workshopPath = `/workshop/${page.workshopSlug}`;
    const postRegistrationHref = `${workshopPath}?track=${page.workshopSlug}&source=post_registration`;
    const stops = page.curriculum.modules;

    return (
        <div className={`${styles.root} min-h-screen bg-white`}>
            <LandingViewTracker contentName={page.trackName} pageType="course_landing_page" />
            <LandingHeader ctaLabel={page.headerCta} ctaHref={FORM_ANCHOR} />

            <section data-hero className="relative overflow-hidden bg-white">
                <div className="relative mx-auto max-w-5xl px-4 pb-6 pt-[3.75rem] sm:px-6 sm:pb-8 sm:pt-16">
                    <h1 className={`${styles.display} ${styles.slide} text-center text-[#193d6d]`}>
                        <span className="inline-block rounded-full bg-[#fff5e8] px-4 py-1.5 text-sm font-semibold text-slate-800 ring-1 ring-brand/40 sm:text-base">
                            {page.hero.heading.lead}
                        </span>{' '}
                        <span className="mt-2 block text-[2.1rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
                            {page.hero.heading.main}
                        </span>{page.hero.heading.tail && (
                            <>
                                {' '}
                                <span className="mt-2 block text-base font-semibold text-slate-600 sm:text-xl">{page.hero.heading.tail}</span>
                            </>
                        )}
                    </h1>
                    <p
                        className={`${styles.rise} mx-auto mt-3 hidden max-w-[64ch] text-center text-lg leading-relaxed text-slate-600 sm:[@media(min-height:860px)]:block`}
                        style={cssVar('delay', '100ms')}
                    >
                        <RichTextLine text={page.hero.subheading} />
                    </p>

                    <div className={`${styles.rise} relative mx-auto mt-3.5 max-w-2xl sm:mt-5`} style={cssVar('delay', '160ms')}>
                        <div aria-hidden className="pointer-events-none absolute -inset-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgb(25_61_109/0.45),rgb(25_61_109/0.12)_55%,transparent_75%)] blur-2xl" />
                        <CourseLeadForm
                            slug={page.slug}
                            trackName={page.trackName}
                            title={page.form.title}
                            subtitle={page.form.subtitle}
                            trackLabel={page.form.trackLabel}
                            trackOptions={page.form.trackOptions}
                            statusOptions={page.form.statusOptions}
                            workshopHref={postRegistrationHref}
                            workshopHeading={page.workshopBridge.heading}
                            workshopCta={page.workshopBridge.cta}
                            workshopBody={page.workshopBridge.body}
                            workshopPerks={page.workshopBridge.perks}
                        />
                    </div>

                    <ul className="mx-auto mt-5 flex w-fit flex-col items-start gap-y-2 sm:w-auto sm:max-w-4xl sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2.5">
                        {page.hero.bullets.map((bullet, i) => (
                            <li
                                key={i}
                                className={`${styles.rise} flex items-center gap-2 text-sm font-semibold text-slate-900`}
                                style={cssVar('delay', `${260 + i * 90}ms`)}
                            >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#193d6d] text-white">
                                    <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden />
                                </span>
                                <RichTextLine text={bullet} />
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section aria-label="What you get" className="bg-[#193d6d]">
                <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-3 sm:gap-x-8 sm:px-6 sm:py-3.5 lg:justify-between lg:px-8">
                    {page.hero.trustStrip.map((item) => (
                        <li key={item} className="flex items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-white sm:gap-2.5 sm:text-sm">
                            <span className="h-2 w-2 rotate-45 bg-brand" aria-hidden />
                            {item}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <h2 className={`${styles.display} text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`}>{page.audience.heading}</h2>
                <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
                    {page.audience.cards.map((card) => (
                        <div key={card.title}>
                            <h3 className={`${styles.display} text-2xl font-bold leading-tight text-slate-900`}>
                                {card.title}
                            </h3>
                            <p className="mt-3 leading-relaxed text-slate-600">{card.body}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-[#eef3f9]">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={`${styles.display} text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`}>{page.curriculum.heading}</h2>

                    <InView as="ol" className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5" threshold={0.1}>
                        {stops.map((stop, i) => (
                            <li
                                key={stop.title}
                                className={`${styles.moduleBlock} flex flex-col rounded-3xl bg-white p-6 shadow-[0_1px_0_rgb(15_23_42/0.06)] sm:p-7`}
                                style={cssVar('i', i)}
                            >
                                <span
                                    className={`${styles.display} flex h-11 w-11 items-center justify-center rounded-xl bg-[#193d6d] text-lg font-extrabold text-brand`}
                                    aria-hidden
                                >
                                    {i + 1}
                                </span>
                                <h3 className={`${styles.display} mt-5 text-xl font-bold text-slate-900 sm:text-2xl`}>{stop.title}</h3>
                                <p className="mt-2 leading-relaxed text-slate-600">
                                    <RichTextLine text={stop.body} />
                                </p>
                            </li>
                        ))}
                        <li
                            className={`${styles.moduleBlock} flex flex-col gap-4 rounded-3xl bg-[#193d6d] p-6 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6 sm:p-7`}
                            style={cssVar('i', stops.length)}
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-slate-900">
                                <BriefcaseBusiness className="h-6 w-6" strokeWidth={2.2} aria-hidden />
                            </span>
                            <div>
                                <h3 className={`${styles.display} text-xl font-bold text-white sm:text-2xl`}>Internship and job support</h3>
                                <p className="mt-1.5 leading-relaxed text-blue-100/80">Real work experience, resume help and mock interviews.</p>
                            </div>
                        </li>
                    </InView>
                </div>
            </section>

            <ToolsSection tools={page.tools} />

            <section className="border-t border-slate-200 bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={`${styles.display} mx-auto max-w-3xl text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`}>{page.outcomes.heading}</h2>
                    <InView className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
                        {page.outcomes.items.map((item) => {
                            const Icon = OUTCOME_ICONS[item.icon];
                            return (
                                <div key={item.title} className="rounded-3xl bg-[#eef3f9] p-6 sm:p-7">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#193d6d] text-brand">
                                        <Icon className="h-7 w-7" strokeWidth={2.2} aria-hidden />
                                    </span>
                                    <h3 className={`${styles.display} mt-5 text-xl font-bold text-slate-900`}>{item.title}</h3>
                                    <p className="mt-2 leading-relaxed text-slate-600">
                                        <RichTextLine text={item.body} />
                                    </p>
                                </div>
                            );
                        })}
                    </InView>
                </div>
            </section>

            {reviews.length > 0 && (
                <section className="bg-[#f8fafc] py-16 lg:py-24">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <h2 className={`${styles.display} text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`}>What our students say</h2>
                        <p className="mt-2 text-center text-lg text-slate-600">Reviews left by CDPL students on Google.</p>
                    </div>
                    <div className="mt-8">
                        <ReviewsMarquee initialReviews={reviews} />
                    </div>
                </section>
            )}

            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={`${styles.display} text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`}>Questions people ask before joining</h2>
                    <div className="mx-auto mt-10 max-w-3xl space-y-3">
                        {page.faqs.map((faq) => (
                            <details key={faq.question} className="group rounded-xl bg-white px-5 ring-1 ring-slate-900/10 open:ring-2 open:ring-[#193d6d]">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                                    {faq.question}
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-transform group-open:rotate-45 motion-reduce:transition-none">
                                        <Plus className="h-4 w-4" strokeWidth={3} aria-hidden />
                                    </span>
                                </summary>
                                <p className={`${styles.faqAnswer} pb-5 leading-relaxed text-slate-600`}>
                                    <RichTextLine text={faq.answer} />
                                </p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-[#193d6d]">
                <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
                    <div>
                        <h2 className={`${styles.display} text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:whitespace-nowrap lg:text-5xl`}>
                            {page.finalCta.heading}
                        </h2>
                        <p className="mt-3 text-lg text-white/80">A career advisor will call to help you pick the right course.</p>
                    </div>
                    <a href={FORM_ANCHOR} className={`w-full sm:w-auto ${BUTTON_LIGHT}`}>
                        {page.finalCta.button}
                    </a>
                </div>
            </section>

            <LandingFooter />
        </div>
    );
}
