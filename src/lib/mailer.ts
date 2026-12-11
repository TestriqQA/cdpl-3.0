import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';

export type { SendMailOptions };

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
    if (!transporter) {
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '587', 10),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD,
            },
        });
    }
    return transporter;
}

/** EMAIL_DEV_LOG=true in .env.local logs emails instead of sending them. Ignored outside `next dev`. */
function devLogEnabled(): boolean {
    return process.env.NODE_ENV === 'development' && process.env.EMAIL_DEV_LOG === 'true';
}

const list = (value: SendMailOptions['to']) => (Array.isArray(value) ? value.join(', ') : value ? String(value) : '');

function logInsteadOfSending(options: SendMailOptions): SMTPTransport.SentMessageInfo {
    const text = typeof options.html === 'string' ? options.html : typeof options.text === 'string' ? options.text : '';
    const preview = text
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 400);
    console.log(
        [
            '[email not sent: EMAIL_DEV_LOG]',
            `  from:    ${list(options.from as SendMailOptions['to']) || process.env.SMTP_FROM_EMAIL || ''}`,
            `  to:      ${list(options.to)}`,
            options.cc ? `  cc:      ${list(options.cc)}` : '',
            options.bcc ? `  bcc:     ${list(options.bcc)}` : '',
            options.replyTo ? `  replyTo: ${list(options.replyTo as SendMailOptions['to'])}` : '',
            `  subject: ${options.subject ?? ''}`,
            options.attachments?.length ? `  files:   ${options.attachments.map((a) => a.filename || 'attachment').join(', ')}` : '',
            `  body:    ${preview}${text.length > 400 ? '…' : ''}`,
        ]
            .filter(Boolean)
            .join('\n'),
    );
    return { messageId: `dev-log-${Date.now()}`, envelope: { from: false, to: [] }, accepted: [], rejected: [], pending: [], response: 'logged' };
}

/** Sends through the site's one SMTP connection. Throws on failure, like nodemailer. */
export async function sendMail(options: SendMailOptions): Promise<SMTPTransport.SentMessageInfo> {
    if (devLogEnabled()) return logInsteadOfSending(options);
    return getTransporter().sendMail(options);
}

/** Same as sendMail, but logs and returns false instead of throwing. */
export async function sendEmail(options: SendMailOptions): Promise<boolean> {
    try {
        await sendMail(options);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
}
