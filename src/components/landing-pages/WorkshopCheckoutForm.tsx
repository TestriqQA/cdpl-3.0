'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, LockKeyhole } from 'lucide-react';
import styles from './landing.module.css';
import {
    FORM_COPY,
    WORKSHOP_LIST_PRICE_RUPEES,
    WORKSHOP_PAGES,
    WORKSHOP_PRICE_RUPEES,
    WORKSHOP_TRACK_OPTIONS,
    type LandingPageOption,
} from '@/data/landing-pages';
import { normalizeIndianMobile, toIndianMobileDigits } from '@/lib/landing-pages/phone';
import { validateEmail, validateFullName } from '@/lib/form-validation';
import { suggestEmail } from '@/lib/landing-pages/email-suggest';
import { inAppPlatform, isInAppBrowser, openInBrowserHref, type InAppPlatform } from '@/lib/landing-pages/in-app-browser';
import {
    captureAttribution,
    newEventId,
    readPendingPayment,
    readPrefill,
    readGaIds,
    refreshMetaCookies,
    SUPPORT_EMAIL,
    saveBooking,
    savePendingPayment,
    savePrefill,
    trackPixel,
    type Attribution,
} from '@/lib/landing-pages/attribution';

type FieldName = 'full_name' | 'whatsapp_number' | 'email';
type Errors = Partial<Record<FieldName | 'form', string>>;

interface RazorpayResponse {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
}

interface RazorpayInstance {
    open: () => void;
    on: (event: 'payment.failed', handler: (response: { error?: { code?: string; reason?: string; step?: string } }) => void) => void;
}

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;
const getRazorpay = () => (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay;

const CHECKOUT_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';

function loadCheckoutScript(): Promise<boolean> {
    if (getRazorpay()) return Promise.resolve(true);
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = CHECKOUT_SCRIPT;
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

const PENDING_POLL_MS = 5000;
const PENDING_POLL_FOR_MS = 5 * 60 * 1000;
const STATUS_TIMEOUT_MS = 8000;
const BOOKED_RETRY_MS = 10000;
const MAX_AUTO_REDIRECTS = 2;

let bookedPath: string | null = null;
let activeCheck: AbortController | null = null;

/** Browsers can drop a navigation started in the background, so this may run again until the booked page opens. */
function openBookedPage() {
    if (!bookedPath) return;
    if (readPendingPayment()) window.location.assign(bookedPath);
    else bookedPath = null;
}

/** Purchase tracking happens on the booked page, so redirect and in-page flows report it the same way. */
function finishBooking(bookedTrack: string, paymentId: string | null | undefined) {
    if (bookedPath) return;
    const query = new URLSearchParams({ ...(paymentId ? { payment_id: paymentId } : {}), price: String(WORKSHOP_PRICE_RUPEES) });
    bookedPath = `/workshop/${bookedTrack}/booked?${query}`;
    const prefill = readPrefill();
    saveBooking({
        track: bookedTrack,
        fullName: prefill?.full_name || '',
        whatsapp: prefill?.whatsapp_number || '',
        email: prefill?.email || '',
        paymentId: paymentId || undefined,
    });
    const pending = readPendingPayment();
    if (pending) savePendingPayment({ ...pending, redirects: (pending.redirects ?? 0) + 1 });
    window.location.assign(bookedPath);
    window.setTimeout(openBookedPage, BOOKED_RETRY_MS);
}

/** 'poll' waits its turn; 'return' and 'manual' replace a check that may have frozen in the background. */
async function checkPendingPayment(source: 'poll' | 'return' | 'manual'): Promise<'paid' | 'unpaid' | 'none'> {
    if (bookedPath && source === 'manual') openBookedPage();
    if (bookedPath) return 'paid';
    const pending = readPendingPayment();
    if (!pending) return 'none';
    if (source === 'poll' && activeCheck) return 'none';
    if (source !== 'manual' && (pending.redirects ?? 0) >= MAX_AUTO_REDIRECTS) return 'none';

    activeCheck?.abort();
    const check = new AbortController();
    activeCheck = check;
    const timeout = window.setTimeout(() => check.abort(), STATUS_TIMEOUT_MS);
    const body: { paid?: boolean; track?: string; paymentId?: string | null } | null = await fetch('/api/workshop/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: pending.orderId }),
        signal: check.signal,
    })
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);
    window.clearTimeout(timeout);
    if (activeCheck === check) activeCheck = null;
    if (!body?.paid || !body.track) return 'unpaid';
    finishBooking(body.track, body.paymentId);
    return 'paid';
}

type CheckoutStep = 'details' | 'checkout' | 'checkout-closed' | 'payment-failed' | 'payment-error';

const INPUT =
    'w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand focus:outline-none';

export default function WorkshopCheckoutForm({ pageSlug }: { pageSlug: string }) {
    const [track, setTrack] = useState(pageSlug);
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [emailBlurred, setEmailBlurred] = useState(false);
    const emailSuggestion = emailBlurred ? suggestEmail(email) : null;
    const [honeypot, setHoneypot] = useState('');
    const [errors, setErrors] = useState<Errors>({});
    const [submitting, setSubmitting] = useState(false);
    const attribution = useRef<Attribution | null>(null);
    const step = useRef<CheckoutStep | null>(null);
    const [awaitingPayment, setAwaitingPayment] = useState(false);
    const [checkingPayment, setCheckingPayment] = useState(false);
    const [inApp, setInApp] = useState<InAppPlatform | null>(null);
    const [linkCopied, setLinkCopied] = useState(false);

    useEffect(() => {
        if (isInAppBrowser()) setInApp(inAppPlatform());
        if (readPendingPayment()) setAwaitingPayment(true);
        let returnedAt = Date.now();
        const onReturn = () => {
            if (document.visibilityState !== 'visible' || Date.now() - returnedAt < 1000) return;
            returnedAt = Date.now();
            if (bookedPath) openBookedPage();
            else void checkPendingPayment('return');
        };
        const poll = window.setInterval(() => {
            const pending = readPendingPayment();
            const watchFrom = Math.max(returnedAt, pending?.startedAt ?? 0);
            if (pending && document.visibilityState === 'visible' && Date.now() - watchFrom < PENDING_POLL_FOR_MS) {
                void checkPendingPayment('poll');
            }
        }, PENDING_POLL_MS);
        void checkPendingPayment('return');
        document.addEventListener('visibilitychange', onReturn);
        window.addEventListener('pageshow', onReturn);
        window.addEventListener('focus', onReturn);
        return () => {
            window.clearInterval(poll);
            document.removeEventListener('visibilitychange', onReturn);
            window.removeEventListener('pageshow', onReturn);
            window.removeEventListener('focus', onReturn);
        };
    }, []);

    const browserLink = () => {
        const url = new URL(window.location.href);
        url.searchParams.delete('step');
        return url.toString();
    };

    const copyBrowserLink = async () => {
        try {
            await navigator.clipboard.writeText(browserLink());
            setLinkCopied(true);
        } catch {
            window.prompt('Copy this link and open it in your browser', browserLink());
        }
    };

    const checkPaymentNow = async () => {
        setCheckingPayment(true);
        const result = await checkPendingPayment('manual');
        setCheckingPayment(false);
        if (result === 'unpaid') {
            setErrors({ form: "We haven't received this payment yet. If you just paid, wait a few seconds and check again." });
        }
    };

    const setStep = (next: CheckoutStep) => {
        if (step.current === next) return;
        step.current = next;
        const url = new URL(window.location.href);
        url.searchParams.set('step', next);
        window.history.pushState(null, '', url.toString());
    };

    useEffect(() => {
        attribution.current = captureAttribution('workshop_page');
        const url = new URL(window.location.href);
        if (url.searchParams.get('step') === 'payment-failed') {
            setErrors({ form: 'The payment did not go through. No seat was booked. Please try again.' });
        }
        if (url.searchParams.has('step')) {
            url.searchParams.delete('step');
            window.history.replaceState(null, '', url.toString());
        }
        const prefill = readPrefill();
        if (prefill) {
            setFullName((v) => v || prefill.full_name || '');
            setPhone((v) => v || toIndianMobileDigits(prefill.whatsapp_number || ''));
            setEmail((v) => v || prefill.email || '');
        }
    }, []);

    const trackName = WORKSHOP_TRACK_OPTIONS.find((o) => o.value === track)?.label || '';

    const fail = (message: string, nextStep?: CheckoutStep) => {
        if (nextStep) setStep(nextStep);
        setErrors({ form: message });
        setSubmitting(false);
    };

    const moveOnEnter = (e: React.KeyboardEvent<HTMLFormElement>) => {
        const target = e.target as HTMLElement;
        if (e.key !== 'Enter' || !(target instanceof HTMLInputElement)) return;
        e.preventDefault();
        const fields = [...e.currentTarget.querySelectorAll<HTMLInputElement>('input:not([tabindex="-1"]):not([type="radio"])')];
        const index = fields.indexOf(target);
        const next =
            (index >= 0 ? fields[index + 1] : undefined) ?? e.currentTarget.querySelector<HTMLButtonElement>('button[type="submit"]');
        next?.focus();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const next: Errors = {};
        const nameError = validateFullName(fullName);
        if (nameError) next.full_name = nameError;
        const whatsapp = normalizeIndianMobile(phone);
        if (!whatsapp) next.whatsapp_number = 'Please enter a valid 10-digit WhatsApp number.';
        const emailError = validateEmail(email);
        if (emailError) next.email = emailError;
        setEmailBlurred(true);
        setErrors(next);
        if (Object.keys(next).length > 0 || !whatsapp) return;

        setSubmitting(true);
        // An earlier order may already be paid; never charge twice for it.
        if ((await checkPendingPayment('manual')) === 'paid') return;
        setStep('checkout');
        const checkoutEventId = newEventId('checkout');
        const content = { value: WORKSHOP_PRICE_RUPEES, currency: 'INR', content_name: `${trackName} Workshop` };
        trackPixel('InitiateCheckout', content, checkoutEventId);
        const gaItem = { item_id: track, item_name: `${trackName} Workshop`, price: WORKSHOP_PRICE_RUPEES, quantity: 1 };
        const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
        gtag?.('event', 'begin_checkout', { currency: 'INR', value: WORKSHOP_PRICE_RUPEES, items: [gaItem] });
        const tracking = attribution.current ? refreshMetaCookies(attribution.current) : captureAttribution('workshop_page');

        let order: {
            orderId: string;
            amount: number;
            currency: string;
            keyId: string;
            gaServerPurchase?: boolean;
        };
        try {
            const res = await fetch('/api/workshop/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    page_slug: pageSlug,
                    workshop_track: track,
                    full_name: fullName.trim(),
                    whatsapp_number: whatsapp,
                    email: email.trim(),
                    event_id: checkoutEventId,
                    event_source_url: window.location.href,
                    website: honeypot,
                    ...tracking,
                    ...readGaIds(),
                }),
            });
            const body = await res.json().catch(() => ({}));
            if (!res.ok) return fail(body.message || "We couldn't start the payment. Please try again.");
            order = body;
        } catch {
            return fail("We couldn't reach the server. Check your internet connection and try again.");
        }

        const Razorpay = (await loadCheckoutScript()) ? getRazorpay() : undefined;
        if (!Razorpay) {
            return fail("The payment window didn't load. Check your connection and try again.");
        }

        savePrefill({ full_name: fullName.trim(), whatsapp_number: whatsapp, email: email.trim() });
        savePendingPayment({ orderId: order.orderId, track, startedAt: Date.now(), gaServerPurchase: order.gaServerPurchase });
        setAwaitingPayment(true);

        const checkout = new Razorpay({
            key: order.keyId,
            amount: order.amount,
            currency: order.currency,
            order_id: order.orderId,
            name: 'Cinute Digital',
            description: `${trackName} Workshop`,
            prefill: { name: fullName.trim(), email: email.trim(), contact: whatsapp.slice(3) },
            theme: { color: '#ff8c00' },
            ...(isInAppBrowser() ? { callback_url: `${window.location.origin}/api/workshop/callback?track=${track}`, redirect: true } : {}),
            handler: async (response: RazorpayResponse) => {
                const res = await fetch('/api/workshop/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(response),
                }).catch(() => null);
                if (!res?.ok) {
                    return fail(
                        `We couldn't confirm your payment. If money left your account, email ${SUPPORT_EMAIL} with payment ID ${response.razorpay_payment_id}.`,
                        'payment-error',
                    );
                }
                finishBooking(track, response.razorpay_payment_id);
            },
            modal: {
                ondismiss: async () => {
                    if ((await checkPendingPayment('manual')) === 'paid') return;
                    gtag?.('event', 'checkout_closed', { currency: 'INR', value: WORKSHOP_PRICE_RUPEES, items: [gaItem] });
                    fail('Payment was not completed. Your seat is not booked yet, so you can try again.', 'checkout-closed');
                },
            },
        });
        checkout.on('payment.failed', (response) => {
            gtag?.('event', 'payment_failed', {
                currency: 'INR',
                value: WORKSHOP_PRICE_RUPEES,
                items: [gaItem],
                error_code: response?.error?.code || '',
                error_reason: response?.error?.reason || '',
                error_step: response?.error?.step || '',
            });
            fail('The payment did not go through. No seat was booked. Please try again.', 'payment-failed');
        });
        checkout.open();
    };

    const includes = WORKSHOP_PAGES[track]?.kit.map((item) => item.title) ?? [];

    return (
        <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgb(15_23_42/0.35)] ring-1 ring-slate-200 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="relative overflow-hidden bg-[#193d6d] p-6 text-white sm:p-8">
                <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand/20 blur-3xl" />
                <p className="relative text-sm font-medium text-blue-100/70">Your booking</p>
                <p className={`${styles.display} relative mt-1 text-2xl font-bold leading-tight`}>{trackName} workshop</p>

                <ul className="relative mt-6 space-y-3">
                    {includes.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-[15px] text-blue-50">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-slate-900">
                                <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden />
                            </span>
                            {item}
                        </li>
                    ))}
                </ul>

                <div className="relative mt-8 flex items-end justify-between border-t border-white/10 pt-6">
                    <div>
                        <p className="text-sm text-blue-100/70">Total</p>
                        <p className="text-xs text-blue-100/60">One-time fee</p>
                    </div>
                    <p className="flex items-baseline gap-2.5">
                        <s className="text-xl font-semibold text-blue-100/60 decoration-2">
                            <span className="sr-only">Original price </span>₹{WORKSHOP_LIST_PRICE_RUPEES}
                        </s>
                        <span className={`${styles.display} text-4xl font-extrabold text-white`}>
                            <span className="sr-only">Now </span>₹{WORKSHOP_PRICE_RUPEES}
                        </span>
                    </p>
                </div>

                <div className="relative mt-6 flex flex-wrap gap-2">
                    {['UPI', 'Cards', 'Net banking'].map((method) => (
                        <span key={method} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-50">
                            {method}
                        </span>
                    ))}
                </div>
            </aside>

            <form
                onSubmit={handleSubmit}
                onKeyDown={moveOnEnter}
                onFocus={() => {
                    if (!step.current) setStep('details');
                }}
                noValidate className="p-5 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="ws-name" label={FORM_COPY.nameLabel} error={errors.full_name} className="sm:col-span-2">
                        <input
                            id="ws-name"
                            name="full_name"
                            autoComplete="name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder={FORM_COPY.namePlaceholder}
                            aria-invalid={!!errors.full_name}
                            className={`${INPUT} ${errors.full_name ? 'border-red-400' : 'border-slate-200'}`}
                        />
                    </Field>
                    <Field id="ws-phone" label={FORM_COPY.phoneLabel} error={errors.whatsapp_number}>
                        <div
                            className={`flex overflow-hidden rounded-xl border-2 bg-white focus-within:border-brand ${errors.whatsapp_number ? 'border-red-400' : 'border-slate-200'}`}
                        >
                            <span className="flex items-center border-r-2 border-slate-200 bg-slate-50 px-3.5 font-semibold text-slate-700">
                                +91
                            </span>
                            <input
                                id="ws-phone"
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
                                className="w-full px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                            />
                        </div>
                    </Field>
                    <Field id="ws-email" label={FORM_COPY.emailLabel} error={errors.email}>
                        <input
                            id="ws-email"
                            name="email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setEmailBlurred(false);
                            }}
                            onBlur={() => setEmailBlurred(true)}
                            placeholder={FORM_COPY.emailPlaceholder}
                            aria-invalid={!!errors.email}
                            className={`${INPUT} ${errors.email ? 'border-red-400' : 'border-slate-200'}`}
                        />
                        {emailSuggestion && (
                            <p className="mt-2 text-sm text-slate-600" role="status">
                                Did you mean
                                <span className="mt-0.5 block break-all">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEmail(emailSuggestion);
                                            setEmailBlurred(false);
                                        }}
                                        className="text-left font-semibold text-[#193d6d] underline decoration-brand decoration-2 underline-offset-2 hover:text-brand focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                                    >
                                        {emailSuggestion}
                                    </button>
                                    ?
                                </span>
                            </p>
                        )}
                    </Field>
                </div>

                <Choice name="workshop_track" legend="Workshop topic" options={WORKSHOP_TRACK_OPTIONS} value={track} onChange={setTrack} />

                <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                    <label>
                        Website
                        <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                    </label>
                </div>

                {errors.form && (
                    <p className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                        {errors.form}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-4 text-base font-bold text-slate-900 transition hover:bg-[#ffa133] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {submitting && <Loader2 className="h-5 w-5 animate-spin" aria-hidden />}
                    Pay ₹{WORKSHOP_PRICE_RUPEES} and book my seat
                </button>
                {inApp && (
                    <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700 ring-1 ring-slate-200">
                        <p>
                            <span className="font-semibold text-slate-900">Trouble paying with a UPI app?</span> Payments work best in your
                            phone&apos;s own browser.
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                            {openInBrowserHref(browserLink(), inApp) && (
                                <a
                                    href={openInBrowserHref(browserLink(), inApp) ?? undefined}
                                    className="font-semibold text-[#193d6d] underline decoration-brand decoration-2 underline-offset-2 hover:text-brand"
                                >
                                    {inApp === 'android' ? 'Open in Chrome' : 'Open in Safari'}
                                </a>
                            )}
                            {inApp !== 'android' && (
                                <button
                                    type="button"
                                    onClick={copyBrowserLink}
                                    className="font-semibold text-[#193d6d] underline decoration-brand decoration-2 underline-offset-2 hover:text-brand"
                                >
                                    {linkCopied ? 'Link copied' : 'Copy link'}
                                </button>
                            )}
                        </div>
                    </div>
                )}
                {awaitingPayment && (
                    <div className="mt-4 rounded-xl bg-[#fff5e8] px-4 py-3 text-sm text-slate-700 ring-1 ring-brand/30">
                        <p>
                            <span className="font-semibold text-slate-900">Paid in your UPI app?</span> Come back to this page and we will
                            confirm your booking.
                        </p>
                        <button
                            type="button"
                            onClick={checkPaymentNow}
                            disabled={checkingPayment}
                            className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#193d6d] underline decoration-brand decoration-2 underline-offset-2 hover:text-brand focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-60"
                        >
                            {checkingPayment && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                            Check my payment
                        </button>
                    </div>
                )}
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                    <LockKeyhole className="h-3.5 w-3.5" aria-hidden />
                    Secure payment by Razorpay
                </p>
            </form>
        </div>
    );
}

function Choice({
    name,
    legend,
    options,
    value,
    onChange,
    error,
}: {
    name: string;
    legend: string;
    options: LandingPageOption[];
    value: string;
    onChange: (value: string) => void;
    error?: string;
}) {
    return (
        <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-semibold text-slate-700">{legend}</legend>
            <div className="grid gap-2 sm:grid-cols-3">
                {options.map((option) => {
                    const selected = value === option.value;
                    return (
                        <label
                            key={option.value}
                            className={`flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand has-[:focus-visible]:ring-offset-2 ${
                                selected
                                    ? 'border-brand bg-brand/10 text-slate-900'
                                    : 'border-slate-200 text-slate-700 hover:border-brand/60'
                            }`}
                        >
                            <input
                                type="radio"
                                name={name}
                                value={option.value}
                                checked={selected}
                                onChange={() => onChange(option.value)}
                                className="sr-only"
                            />
                            <span
                                aria-hidden
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                                    selected ? 'border-brand bg-brand text-white' : 'border-slate-300'
                                }`}
                            >
                                {selected && <Check className={`${styles.pop} h-3 w-3`} strokeWidth={3.5} />}
                            </span>
                            {option.label}
                        </label>
                    );
                })}
            </div>
            {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
        </fieldset>
    );
}

function Field({
    id,
    label,
    error,
    className = '',
    children,
}: {
    id: string;
    label: string;
    error?: string;
    className?: string;
    children: React.ReactNode;
}) {
    return (
        <div className={className}>
            <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            {children}
            {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
        </div>
    );
}
