import { NextResponse, after } from 'next/server';
import { sendMail } from '@/lib/mailer';
import { z } from 'zod';
import { getCourseLandingPage, START_TIMELINE_OPTIONS, type LandingPageOption } from '@/data/landing-pages';
import { normalizeIndianMobile } from '@/lib/landing-pages/phone';
import { validateEmail, validateFullName } from '@/lib/form-validation';
import { appendLpLeadToSheet } from '@/lib/google-sheets';
import { pushLeadToTeleCRM } from '@/lib/telecrm';
import { getTemplatedEmail } from '@/lib/email-utils';
import { sendCapiEvent } from '@/lib/landing-pages/meta-capi';

const text = (max: number) => z.string().trim().max(max).optional().default('');

const LeadSchema = z.object({
    slug: z.string().max(60),
    full_name: z.string().trim().min(2).max(60),
    whatsapp_number: z.string().max(20),
    email: z.string().trim().max(100),
    track_interest: z.string().max(60),
    current_status: z.string().max(60),
    start_timeline: z.string().max(60),
    event_id: z.string().min(8).max(80),
    event_source_url: text(2000),
    website: text(200),
    utm_source: text(200),
    utm_medium: text(200),
    utm_campaign: text(200),
    utm_content: text(200),
    utm_term: text(200),
    landing_page_url: text(2000),
    referrer_url: text(2000),
    page_type: text(60),
    fbclid: text(500),
    _fbc: text(600),
    _fbp: text(200),
});

const labelFor = (options: LandingPageOption[], value: string) => options.find((o) => o.value === value)?.label;

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
    }

    const parsed = LeadSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    const data = parsed.data;

    if (data.website) return NextResponse.json({ ok: true });

    const page = getCourseLandingPage(data.slug);
    if (!page) return NextResponse.json({ message: 'Unknown page' }, { status: 400 });

    const phone = normalizeIndianMobile(data.whatsapp_number);
    const track = labelFor(page.form.trackOptions, data.track_interest);
    const status = labelFor(page.form.statusOptions, data.current_status);
    const timeline = labelFor(START_TIMELINE_OPTIONS, data.start_timeline);
    if (!phone || !track || !status || !timeline || validateFullName(data.full_name) || validateEmail(data.email)) {
        return NextResponse.json({ message: 'Invalid form data' }, { status: 400 });
    }

    const source = `Ads LP - ${page.trackName}`;
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const saved = await appendLpLeadToSheet({
        submitted_at: submittedAt,
        page_type: data.page_type || 'course_landing_page',
        page_slug: page.slug,
        full_name: data.full_name,
        whatsapp_number: phone,
        email: data.email,
        track_interest: track,
        current_status: status,
        start_timeline: timeline,
        utm_source: data.utm_source,
        utm_medium: data.utm_medium,
        utm_campaign: data.utm_campaign,
        utm_content: data.utm_content,
        utm_term: data.utm_term,
        landing_page_url: data.landing_page_url,
        referrer_url: data.referrer_url,
        fbclid: data.fbclid,
        _fbc: data._fbc,
        _fbp: data._fbp,
        event_id: data.event_id,
    });

    const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const userAgent = request.headers.get('user-agent') || undefined;

    after(async () => {
        await Promise.allSettled([
            pushLeadToTeleCRM({
                fullName: data.full_name,
                email: data.email,
                phone,
                source,
                extra: {
                    lead_type: 'Ads Landing Page',
                    course_interest: track,
                    current_status: status,
                    start_timeline: timeline,
                    page_slug: page.slug,
                    landing_page_url: data.landing_page_url,
                    referrer_url: data.referrer_url,
                    utm_source: data.utm_source,
                    utm_medium: data.utm_medium,
                    utm_campaign: data.utm_campaign,
                    utm_content: data.utm_content,
                    utm_term: data.utm_term,
                },
            }),
            sendCapiEvent({
                eventName: 'Lead',
                eventId: data.event_id,
                eventSourceUrl: data.event_source_url || data.landing_page_url,
                phone,
                email: data.email,
                fullName: data.full_name,
                fbc: data._fbc,
                fbp: data._fbp,
                clientIp,
                userAgent,
                customData: { content_name: page.trackName, content_category: 'course_landing_page' },
            }),
            notifyAdmin({
                fullName: data.full_name,
                phone,
                email: data.email,
                source,
                interest: track,
                timeline,
                currentStatus: status,
                campaign: [data.utm_source, data.utm_campaign, data.utm_content].filter(Boolean).join(' / '),
                sheetSaved: saved,
            }),
        ]);
    });

    return NextResponse.json({ ok: true });
}

async function notifyAdmin(lead: {
    fullName: string;
    phone: string;
    email: string;
    source: string;
    interest: string;
    timeline: string;
    currentStatus: string;
    campaign: string;
    sheetSaved: boolean;
}) {
    const to = process.env.ADMIN_EMAIL;
    if (!to || !process.env.SMTP_HOST) return;


    const message = [
        lead.campaign ? `Campaign: ${lead.campaign}` : 'Campaign: (no UTM)',
        lead.sheetSaved ? '' : 'NOTE: this lead could not be written to the LP Leads sheet.',
    ]
        .filter(Boolean)
        .join('\n');

    const html = await getTemplatedEmail('admin-notification.html', {
        fullName: lead.fullName,
        email: lead.email,
        phone: lead.phone,
        source: lead.source,
        type: 'Ads Landing Page Lead',
        interest: lead.interest,
        timeline: lead.timeline,
        currentStatus: lead.currentStatus,
        message,
        year: String(new Date().getFullYear()),
    });

    await sendMail({
        from: process.env.SMTP_FROM_EMAIL,
        to,
        cc: process.env.CC_EMAIL || undefined,
        subject: `[ADS LP LEAD] ${lead.fullName} - ${lead.source}`,
        html,
    });
}
