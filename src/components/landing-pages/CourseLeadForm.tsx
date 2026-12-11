'use client';

import { useEffect, useRef, useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    Award,
    BadgePercent,
    Check,
    CheckCircle2,
    ClipboardCheck,
    FileText,
    Loader2,
    Route,
    type LucideIcon,
} from 'lucide-react';
import RichTextLine from './RichTextLine';
import styles from './landing.module.css';
import { FORM_COPY, START_TIMELINE_OPTIONS, type LandingPageOption, type RichText } from '@/data/landing-pages';

const WORKSHOP_ICONS: LucideIcon[] = [ClipboardCheck, Route, Award, BadgePercent];
import { normalizeIndianMobile, toIndianMobileDigits } from '@/lib/landing-pages/phone';
import { validateEmail, validateFullName } from '@/lib/form-validation';
import {
    captureAttribution,
    newEventId,
    refreshMetaCookies,
    savePrefill,
    gaEvent,
    markPostRegistration,
    trackPixel,
    type Attribution,
} from '@/lib/landing-pages/attribution';

interface CourseLeadFormProps {
    slug: string;
    trackName: string;
    title: string;
    subtitle: string;
    trackLabel: string;
    trackOptions: LandingPageOption[];
    statusOptions: LandingPageOption[];
    workshopHref: string;
    workshopHeading: string;
    workshopCta: string;
    workshopBody: RichText;
    workshopPerks: string[];
}

type FieldName = 'full_name' | 'whatsapp_number' | 'email';
type Errors = Partial<Record<FieldName | 'form', string>>;
type Screen = 0 | 1 | 2 | 3 | 'done';

const PRIMARY_BUTTON =
    'inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold border-2 border-[#193d6d] bg-white text-[#193d6d] transition hover:border-brand hover:bg-brand hover:text-slate-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-70';

const STEP_BUTTON =
    'inline-flex items-center justify-center gap-1 rounded-lg border-2 py-1.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2';
const NEXT_BUTTON = `${STEP_BUTTON} shrink-0 px-3 border-[#193d6d] bg-white text-[#193d6d] enabled:hover:border-brand enabled:hover:bg-brand enabled:hover:text-slate-900 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40`;

const STEP_LABELS = ['Course', 'Status', 'Start', 'Details'];
const STEP_SLUGS = ['course', 'status', 'start', 'details'];
const DONE_SLUG = 'thank-you';

function stepUrl(screen: Screen) {
    const url = new URL(window.location.href);
    if (screen === 0) url.searchParams.delete('step');
    else url.searchParams.set('step', screen === 'done' ? DONE_SLUG : STEP_SLUGS[screen]);
    return url.toString();
}

export default function CourseLeadForm(props: CourseLeadFormProps) {
    const [screen, setScreen] = useState<Screen>(0);
    const [direction, setDirection] = useState<'forward' | 'back' | null>(null);
    const [answers, setAnswers] = useState({
        track: '',
        status: '',
        timeline: '',
    });
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [errors, setErrors] = useState<Errors>({});
    const [submitting, setSubmitting] = useState(false);
    const attribution = useRef<Attribution | null>(null);
    const topRef = useRef<HTMLDivElement>(null);
    const stepsSeen = useRef(new Set<string>());
    const bodyRef = useRef<HTMLDivElement>(null);
    const [bodyHeight, setBodyHeight] = useState<number | null>(null);
    const screenRef = useRef<Screen>(0);
    const answersRef = useRef(answers);

    useEffect(() => {
        screenRef.current = screen;
        answersRef.current = answers;
    }, [screen, answers]);

    useEffect(() => {
        const el = bodyRef.current;
        if (!el) return;
        const observer = new ResizeObserver(() => setBodyHeight(el.offsetHeight));
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        attribution.current = captureAttribution('course_landing_page');
        if (new URL(window.location.href).searchParams.has('step')) window.history.replaceState(null, '', stepUrl(0));

        const onPop = () => {
            const current = screenRef.current;
            if (current === 'done') {
                window.history.replaceState(null, '', stepUrl('done'));
                return;
            }
            const slug = new URL(window.location.href).searchParams.get('step');
            const target = slug ? STEP_SLUGS.indexOf(slug) : 0;
            const given = answersRef.current;
            const reachable = target >= 0 && [given.track, given.status, given.timeline].slice(0, target).every(Boolean);
            if (!reachable) {
                window.history.replaceState(null, '', stepUrl(current));
                return;
            }
            if (target !== current) go(target as Screen, target < current ? 'back' : 'forward', false);
        };
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const keepInView = () => {
        requestAnimationFrame(() => {
            const el = topRef.current;
            const body = bodyRef.current;
            if (!el || !body) return;
            const top = el.getBoundingClientRect().top;
            if (top < 0 || top + body.offsetHeight > window.innerHeight) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    };

    const go = (next: Screen, dir: 'forward' | 'back', pushUrl = true) => {
        setDirection(dir);
        setScreen(next);
        keepInView();
        if (pushUrl) window.history.pushState(null, '', stepUrl(next));
    };

    const questions: Array<{
        key: keyof typeof answers;
        label: string;
        options: LandingPageOption[];
    }> = [
        { key: 'track', label: props.trackLabel, options: props.trackOptions },
        {
            key: 'status',
            label: FORM_COPY.statusLabel,
            options: props.statusOptions,
        },
        {
            key: 'timeline',
            label: FORM_COPY.timelineLabel,
            options: START_TIMELINE_OPTIONS,
        },
    ];

    const canReach = (step: number) => questions.slice(0, step).every((q) => answers[q.key]);

    const pick = (key: keyof typeof answers, value: string, index: number) => {
        const formName = `lp_${props.slug}`;
        if (stepsSeen.current.size === 0) gaEvent('lp_form_start', { form_name: formName });
        if (!stepsSeen.current.has(key)) {
            stepsSeen.current.add(key);
            gaEvent('lp_form_step', { form_name: formName, step_number: index + 1, step_name: key, answer: value });
        }
        setAnswers((prev) => ({ ...prev, [key]: value }));
    };

    const id = (field: FieldName) => `${props.slug}-${field}`;
    const inputClass = (field: FieldName) =>
        `w-full rounded-xl border-2 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand focus:outline-none ${errors[field] ? 'border-red-400' : 'border-slate-200'}`;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const next: Errors = {};
        const nameError = validateFullName(fullName);
        if (nameError) next.full_name = nameError;
        const whatsapp = normalizeIndianMobile(phone);
        if (!whatsapp) next.whatsapp_number = 'Please enter a valid 10-digit WhatsApp number.';
        const emailError = validateEmail(email);
        if (emailError) next.email = emailError;
        setErrors(next);
        if (Object.keys(next).length > 0 || !whatsapp) return;

        setSubmitting(true);
        const eventId = newEventId('lead');
        const tracking = attribution.current ? refreshMetaCookies(attribution.current) : captureAttribution('course_landing_page');

        try {
            const res = await fetch('/api/lp-lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slug: props.slug,
                    full_name: fullName.trim(),
                    whatsapp_number: whatsapp,
                    email: email.trim(),
                    track_interest: answers.track,
                    current_status: answers.status,
                    start_timeline: answers.timeline,
                    event_id: eventId,
                    event_source_url: window.location.href,
                    website: honeypot,
                    ...tracking,
                }),
            });
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);

            trackPixel(
                'Lead',
                {
                    content_name: props.trackName,
                    content_category: 'course_landing_page',
                },
                eventId,
            );
            const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
            gtag?.('event', 'generate_lead', { form_name: `lp_${props.slug}` });

            savePrefill({
                full_name: fullName.trim(),
                whatsapp_number: whatsapp,
                email: email.trim(),
            });
            markPostRegistration();
            go('done', 'forward');
        } catch {
            setErrors({
                form: "Your details didn't send. Check your internet connection and try again.",
            });
        } finally {
            setSubmitting(false);
        }
    };

    const motion = direction === 'forward' ? styles.screenForward : direction === 'back' ? styles.screenBack : '';

    return (
        <div
            ref={topRef}
            id="hero-form"
            className="scroll-mt-20 overflow-hidden relative rounded-3xl bg-white shadow-[0_0_0_6px_rgb(25_61_109/0.1),0_30px_80px_-16px_rgb(25_61_109/0.5),0_10px_30px_-12px_rgb(15_23_42/0.25)] ring-2 ring-[#193d6d]/50"
        >
            {screen !== 'done' && (
                <div className="border-b border-[#193d6d]/15 bg-[#eef3f9] px-4 py-2.5 sm:px-6 sm:py-3">
                    <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#193d6d] text-brand">
                            <FileText className="h-4.5 w-4.5" strokeWidth={2.2} aria-hidden />
                        </span>
                        <div>
                            <p className="font-bold leading-snug text-slate-900 sm:text-lg">{props.title}</p>
                            <p className="text-xs text-slate-600 sm:text-sm">{props.subtitle}</p>
                        </div>
                    </div>
                </div>
            )}
            <div
                className="overflow-hidden transition-[height] duration-300 ease-out motion-reduce:transition-none"
                style={bodyHeight === null ? undefined : { height: bodyHeight }}
            >
                <div ref={bodyRef} className="px-4 py-3.5 sm:px-6 sm:py-5">
                    {questions.map((q, i) => (
                        <Slot key={q.key} active={screen === i} motion={motion}>
                            <QuestionScreen
                                active={screen === i}
                                name={`${props.slug}-${q.key}`}
                                label={q.label}
                                options={q.options}
                                value={answers[q.key]}
                                onPick={(value) => pick(q.key, value, i)}
                            />
                        </Slot>
                    ))}
                    <Slot active={screen === 3} motion={motion}>
                        <form onSubmit={handleSubmit} noValidate>
                            <h2 className={`${styles.display} text-xl font-bold leading-tight text-[#193d6d] sm:text-2xl`}>
                                Where should we send the syllabus?
                            </h2>
                            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                                <Field id={id('full_name')} label={FORM_COPY.nameLabel} error={errors.full_name} className="sm:col-span-2">
                                    <input
                                        id={id('full_name')}
                                        name="full_name"
                                        type="text"
                                        autoComplete="name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder={FORM_COPY.namePlaceholder}
                                        aria-invalid={!!errors.full_name}
                                        aria-describedby={errors.full_name ? `${id('full_name')}-error` : undefined}
                                        className={inputClass('full_name')}
                                    />
                                </Field>

                                <Field
                                    id={id('whatsapp_number')}
                                    label={FORM_COPY.phoneLabel}
                                    error={errors.whatsapp_number}
                                    helper={FORM_COPY.phoneHelper}
                                >
                                    <div
                                        className={`flex overflow-hidden rounded-xl border-2 bg-white focus-within:border-brand ${errors.whatsapp_number ? 'border-red-400' : 'border-slate-200'}`}
                                    >
                                        <span className="flex items-center border-r-2 border-slate-200 bg-slate-50 px-3.5 text-base font-semibold text-slate-700">
                                            +91
                                        </span>
                                        <input
                                            id={id('whatsapp_number')}
                                            name="whatsapp_number"
                                            type="tel"
                                            inputMode="numeric"
                                            autoComplete="tel-national"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            onBlur={() => {
                                                const digits = toIndianMobileDigits(phone);
                                                if (digits.length === 10) setPhone(digits);
                                            }}
                                            placeholder={FORM_COPY.phonePlaceholder}
                                            aria-invalid={!!errors.whatsapp_number}
                                            aria-describedby={`${id('whatsapp_number')}-error`}
                                            className="w-full px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                                        />
                                    </div>
                                </Field>

                                <Field id={id('email')} label={FORM_COPY.emailLabel} error={errors.email}>
                                    <input
                                        id={id('email')}
                                        name="email"
                                        type="email"
                                        inputMode="email"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder={FORM_COPY.emailPlaceholder}
                                        aria-invalid={!!errors.email}
                                        aria-describedby={errors.email ? `${id('email')}-error` : undefined}
                                        className={inputClass('email')}
                                    />
                                </Field>
                                <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                                    <label>
                                        Website
                                        <input
                                            tabIndex={-1}
                                            autoComplete="off"
                                            value={honeypot}
                                            onChange={(e) => setHoneypot(e.target.value)}
                                        />
                                    </label>
                                </div>
                                {errors.form && (
                                    <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2" role="alert">
                                        {errors.form}
                                    </p>
                                )}
                                <button type="submit" disabled={submitting} className={`mt-1 sm:col-span-2 ${PRIMARY_BUTTON}`}>
                                    {submitting && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
                                    {FORM_COPY.submitButton}
                                </button>
                                <p className="text-center text-xs leading-relaxed text-slate-500 sm:col-span-2">{FORM_COPY.consent}</p>
                            </div>
                        </form>
                    </Slot>
                    <Slot active={screen === 'done'} motion={motion}>
                        <div role="status">
                            <p className="flex items-start gap-2.5 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900 ring-1 ring-emerald-200">
                                <CheckCircle2 className={`${styles.pop} mt-px h-5 w-5 shrink-0 text-emerald-600`} aria-hidden />
                                Request received. We'll send the {props.trackName} syllabus, and a career advisor will call you.
                            </p>
                            <h2 className={`${styles.display} mt-5 text-xl font-bold leading-tight text-[#193d6d] sm:text-2xl`}>
                                {props.workshopHeading}
                            </h2>
                            <p className="mt-2 leading-relaxed text-slate-600">
                                <RichTextLine text={props.workshopBody} />
                            </p>
                            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                {props.workshopPerks.map((perk, i) => {
                                    const Icon = WORKSHOP_ICONS[i % WORKSHOP_ICONS.length];
                                    return (
                                        <li key={perk} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                                                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                                            </span>
                                            {perk}
                                        </li>
                                    );
                                })}
                            </ul>
                            <a href={props.workshopHref} className={`mt-5 ${PRIMARY_BUTTON}`}>
                                {props.workshopCta}
                            </a>
                        </div>
                    </Slot>
                </div>
            </div>
            {screen !== 'done' && (
                <div className="flex items-center gap-2 border-t border-[#193d6d]/15 bg-[#eef3f9] px-3 py-2 sm:px-5 sm:py-2.5">
                    <button
                        type="button"
                        onClick={() => {
                            setErrors({});
                            go(((screen as number) - 1) as Screen, 'back');
                        }}
                        aria-label={FORM_COPY.backLink}
                        title={FORM_COPY.backLink}
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#193d6d] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${screen === 0 ? 'invisible' : ''}`}
                    >
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                    </button>
                    <ol className="flex flex-1 items-center" aria-label="Form steps">
                        {STEP_LABELS.map((label, i) => {
                            const current = screen === i;
                            const answered = i < questions.length && !!answers[questions[i].key];
                            const open = canReach(i);
                            return (
                                <li key={label} className="flex flex-1 items-center last:flex-none">
                                    <button
                                        type="button"
                                        disabled={current || !open}
                                        aria-current={current ? 'step' : undefined}
                                        aria-label={`Step ${i + 1}: ${label}`}
                                        title={label}
                                        onClick={() => {
                                            setErrors({});
                                            go(i as Screen, i < (screen as number) ? 'back' : 'forward');
                                        }}
                                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 disabled:cursor-default ${
                                            current
                                                ? 'border-[#193d6d] bg-[#193d6d] text-white'
                                                : answered
                                                  ? 'border-brand bg-brand text-white enabled:hover:border-[#193d6d] enabled:hover:bg-[#193d6d]'
                                                  : open
                                                    ? 'border-[#193d6d]/40 bg-white text-[#193d6d] enabled:hover:border-brand'
                                                    : 'border-[#193d6d]/20 bg-white text-[#193d6d]/45'
                                        }`}
                                    >
                                        {answered && !current ? <Check className="h-3 w-3" strokeWidth={3.5} aria-hidden /> : i + 1}
                                    </button>
                                    {i < STEP_LABELS.length - 1 && (
                                        <span aria-hidden className={`mx-1.5 h-0.5 flex-1 rounded-full ${answered ? 'bg-brand' : 'bg-[#193d6d]/15'}`} />
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                    {typeof screen === 'number' && screen < questions.length && (
                        <button
                            type="button"
                            onClick={() => go(((screen as number) + 1) as Screen, 'forward')}
                            disabled={!answers[questions[screen].key]}
                            className={NEXT_BUTTON}
                        >
                            Next<span className="sr-only">: {STEP_LABELS[screen + 1]}</span>
                            <ArrowRight className="h-4 w-4" aria-hidden />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

function QuestionScreen({
    active,
    name,
    label,
    options,
    value,
    onPick,
}: {
    active: boolean;
    name: string;
    label: string;
    options: LandingPageOption[];
    value: string;
    onPick: (value: string) => void;
}) {
    return (
        <fieldset>
            <legend className="sr-only">{label}</legend>
            <h2 aria-hidden className={`${styles.display} text-xl font-bold leading-tight text-[#193d6d] sm:text-2xl`}>
                {label}
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {options.map((option, i) => {
                    const selected = value === option.value;
                    return (
                        <label
                            key={option.value}
                            className={`${active ? styles.option : ''} group relative flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-2 text-left transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-white ${
                                selected ? 'border-brand bg-brand/10' : 'border-slate-200 bg-white hover:border-brand/60 hover:bg-slate-50'
                            }`}
                            style={{ '--i': i } as React.CSSProperties}
                        >
                            <input
                                type="radio"
                                name={name}
                                value={option.value}
                                checked={selected}
                                onChange={() => onPick(option.value)}
                                className="sr-only"
                            />
                            <span className="flex-1 font-medium leading-snug text-slate-800">{option.label}</span>
                            <span
                                aria-hidden
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                                    selected ? 'border-brand bg-brand text-white' : 'border-slate-300 bg-white group-hover:border-brand/60'
                                }`}
                            >
                                {selected && <Check className={`${styles.pop} h-3 w-3`} strokeWidth={3.5} />}
                            </span>
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}

function Slot({ active, motion, children }: { active: boolean; motion: string; children: React.ReactNode }) {
    return active ? <div className={motion}>{children}</div> : null;
}

function Field({
    id,
    label,
    error,
    helper,
    className = '',
    children,
}: {
    id: string;
    label: string;
    error?: string;
    helper?: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-0.5 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            {children}
            {(error || helper) && (
                <p id={`${id}-error`} className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-slate-500'}`}>
                    {error || helper}
                </p>
            )}
        </div>
    );
}
