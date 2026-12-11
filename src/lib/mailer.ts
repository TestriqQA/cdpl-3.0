import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';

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

/** Sends through the site's one SMTP connection. Throws on failure, like nodemailer. */
export function sendMail(options: SendMailOptions) {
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
