import {
    Award,
    CalendarDays,
    Check,
    CircleCheckBig,
    ClipboardCheck,
    Clock,
    Eye,
    Gauge,
    ListChecks,
    MonitorSmartphone,
    Plus,
    Presentation,
    Route,
    Shuffle,
    type LucideIcon,
} from 'lucide-react';
import { WORKSHOP_PAGES, WORKSHOP_PRICE_RUPEES, type WorkshopPage } from '@/data/landing-pages';
import LandingHeader from './LandingHeader';
import LandingFooter from './LandingFooter';
import LandingViewTracker from './LandingViewTracker';
import PostRegistrationNote from './PostRegistrationNote';
import WorkshopCheckoutForm from './WorkshopCheckoutForm';
import RichTextLine from './RichTextLine';
import InView from './InView';
import styles from './landing.module.css';

const CHECKOUT_ANCHOR = '#workshop-checkout';
const KIT_ICONS: LucideIcon[] = [ClipboardCheck, Gauge, Route, Award];
const REASON_ICONS: LucideIcon[] = [Eye, ListChecks, Shuffle];

const BUTTON =
    'inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-bold border-2 border-[#193d6d] bg-white text-[#193d6d] transition hover:border-brand hover:bg-brand hover:text-slate-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2';
const H2 = `${styles.display} text-center text-3xl font-extrabold text-[#193d6d] sm:text-4xl`;

const cssVar = (name: string, value: string | number) => ({ [`--${name}`]: value }) as React.CSSProperties;

export default function WorkshopPageView({ workshop }: { workshop: WorkshopPage }) {
    return (
        <div className={`${styles.root} min-h-screen bg-white`}>
            <LandingViewTracker
                contentName={`${workshop.trackName} Workshop`}
                pageType="workshop_page"
                gaItem={{ item_id: workshop.slug, item_name: `${workshop.trackName} Workshop`, price: WORKSHOP_PRICE_RUPEES }}
            />
            <LandingHeader
                ctaLabel="Book your seat"
                ctaHref={CHECKOUT_ANCHOR}
                links={Object.values(WORKSHOP_PAGES)
                    .filter((w) => w.slug !== workshop.slug)
                    .map((w) => ({ label: w.trackName, href: `/workshop/${w.slug}` }))}
            />

            <section data-hero className="relative overflow-hidden bg-white">
                <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-20 sm:px-6 sm:pb-20 sm:pt-24">
                    <PostRegistrationNote text={workshop.postRegistrationNote} />
                    <h1 className={`${styles.display} ${styles.slide} text-center text-[#193d6d]`}>
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#193d6d] px-4 py-2 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgb(25_61_109/0.6)] sm:text-base">
                            <Presentation className="h-4 w-4 text-brand sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden />
                            {workshop.hero.heading.lead}
                        </span>{' '}
                        <span className="mt-4 block text-[2.1rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
                            {workshop.hero.heading.main} Workshop
                        </span>{' '}
                        <span className="mt-2 block text-base font-semibold text-slate-600 sm:text-xl">{workshop.hero.heading.tail}</span>
                    </h1>
                    <p
                        className={`${styles.rise} mx-auto mt-4 max-w-[68ch] text-balance text-center text-lg leading-relaxed text-slate-600`}
                        style={cssVar('delay', '100ms')}
                    >
                        {workshop.hero.subheading}
                    </p>
                    <ul
                        className={`${styles.rise} mt-6 flex flex-wrap justify-center gap-2`}
                        style={cssVar('delay', '130ms')}
                        aria-label="Workshop format"
                    >
                        {[
                            { Icon: CalendarDays, text: workshop.format.duration },
                            { Icon: Clock, text: workshop.format.schedule },
                            { Icon: MonitorSmartphone, text: workshop.format.mode },
                        ].map(({ Icon, text }) => (
                            <li
                                key={text}
                                className="flex items-center gap-2 rounded-full bg-[#193d6d]/[0.06] px-4 py-2 text-sm font-semibold text-[#193d6d] ring-1 ring-[#193d6d]/15"
                            >
                                <Icon className="h-4 w-4 text-brand" strokeWidth={2.2} aria-hidden />
                                {text}
                            </li>
                        ))}
                    </ul>

                    <div className={`${styles.rise} mt-8 flex flex-col items-center`} style={cssVar('delay', '160ms')}>
                        <a href={CHECKOUT_ANCHOR} className={`w-full sm:w-auto sm:px-10 ${BUTTON}`}>
                            Book your seat
                        </a>
                    </div>

                    <div className={`${styles.rise} mt-10`} style={cssVar('delay', '220ms')}>
                        <h2 className={`${styles.display} text-center text-xl font-bold text-[#193d6d] sm:text-2xl`}>What you get</h2>
                        <ul className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                            {workshop.kit.map((item, i) => {
                                const Icon = KIT_ICONS[i % KIT_ICONS.length];
                                return (
                                    <li key={item.title} className="flex items-center gap-3.5 lg:flex-col lg:gap-3 lg:text-center">
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                                            <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                                        </span>
                                        <span>
                                            <span className="block font-semibold leading-snug text-slate-900">{item.title}</span>
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </section>

            <section className="border-t border-slate-200 bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={H2}>What you will learn</h2>
                    <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
                        {workshop.learn.map((topic, i) => (
                            <div key={topic.title} className="rounded-3xl bg-[#193d6d]/[0.04] p-6 ring-1 ring-[#193d6d]/15 sm:p-7">
                                <span className={`${styles.display} text-sm font-bold text-brand`}>Module {i + 1}</span>
                                <h3 className={`${styles.display} mt-2 text-xl font-bold text-slate-900`}>{topic.title}</h3>
                                <p className="mt-2 leading-relaxed text-slate-600">{topic.body}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 rounded-3xl bg-[#193d6d] p-6 text-white sm:p-8">
                        <h3 className={`${styles.display} text-xl font-bold`}>Key takeaways</h3>
                        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                            {workshop.takeaways.map((item) => (
                                <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-blue-50">
                                    <CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={2.4} aria-hidden />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {workshop.days && (
                <section className="bg-[#eef3f9]">
                    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                        <h2 className={H2}>Your week, day by day</h2>
                        <p className="mt-3 text-center text-lg text-slate-600">Five days, 3 hours each.</p>
                        <ol className="mt-10 space-y-3">
                            {workshop.days.map((day, i) => (
                                <li
                                    key={day.title}
                                    className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-[#193d6d]/10 sm:gap-5 sm:p-6"
                                >
                                    <span className="flex w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#193d6d] py-2 text-white">
                                        <span className="text-xs font-semibold text-brand">Day</span>
                                        <span className={`${styles.display} text-2xl font-extrabold leading-none`}>{i + 1}</span>
                                    </span>
                                    <div>
                                        <h3 className={`${styles.display} text-lg font-bold text-slate-900`}>{day.title}</h3>
                                        <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{day.body}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>
            )}

            <section className="border-t border-slate-200 bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={H2}>What happens in the workshop</h2>
                    <InView as="ol" className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5" threshold={0.15}>
                        {workshop.steps.map((step, i) => (
                            <li key={step.title} className={`${styles.moduleBlock} rounded-3xl bg-white p-6 sm:p-7`} style={cssVar('i', i)}>
                                <span
                                    aria-hidden
                                    className={`${styles.display} flex h-11 w-11 items-center justify-center rounded-xl bg-[#193d6d] text-lg font-extrabold text-brand`}
                                >
                                    {i + 1}
                                </span>
                                <h3 className={`${styles.display} mt-5 text-xl font-bold text-slate-900`}>{step.title}</h3>
                                <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
                                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                                    {step.points.map((point) => (
                                        <li key={point} className="flex gap-2.5 text-[15px] leading-snug text-slate-700">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </InView>
                </div>
            </section>

            <section className="bg-[#eef3f9]">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={H2}>Why start with the workshop</h2>
                    <div className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
                        {workshop.reasons.map((reason, i) => {
                            const Icon = REASON_ICONS[i % REASON_ICONS.length];
                            return (
                                <div key={reason.title} className="rounded-3xl bg-white p-6 ring-1 ring-slate-200">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                                        <Icon className="h-6 w-6" strokeWidth={2} aria-hidden />
                                    </span>
                                    <h3 className={`${styles.display} mt-5 text-lg font-bold text-slate-900`}>{reason.title}</h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{reason.body}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="border-t border-slate-200 bg-slate-50">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={H2}>Book your workshop seat</h2>
                    <p className="mt-3 text-center text-lg text-slate-600">Pick your topic, then pay securely online.</p>
                    <div id="workshop-checkout" className="mt-10 scroll-mt-20">
                        <WorkshopCheckoutForm pageSlug={workshop.slug} />
                    </div>
                </div>
            </section>

            <section className="bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 className={H2}>Questions about the workshop</h2>
                    <div className="mx-auto mt-10 max-w-3xl space-y-3">
                        {workshop.faqs.map((faq) => (
                            <details
                                key={faq.question}
                                className="group rounded-xl bg-white px-5 ring-1 ring-slate-900/10 open:ring-2 open:ring-[#193d6d]"
                            >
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

            <LandingFooter />
        </div>
    );
}
