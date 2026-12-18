import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/seo-config';

const { address } = BUSINESS_INFO;
const ADDRESS = `${address.streetAddress}, ${address.addressLocality}, ${address.addressRegion} ${address.postalCode}`;
const PHONE_LABEL = BUSINESS_INFO.phone.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2');

export default function LandingFooter({ variant = 'course' }: { variant?: 'course' | 'workshop' }) {
    const workshop = variant === 'workshop';
    const link = workshop ? 'hover:text-white' : 'font-medium underline-offset-4 hover:text-[#193d6d] hover:underline';
    return (
        <footer className={workshop ? 'bg-slate-950 text-slate-400' : 'bg-brand text-slate-900'}>
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 text-sm sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
                <address className="space-y-1.5 not-italic">
                    <p className={workshop ? 'font-semibold text-slate-200' : 'font-semibold'}>
                        © {new Date().getFullYear()} Cinute Digital Private Limited
                    </p>
                    <p className="max-w-xl leading-relaxed">{ADDRESS}</p>
                    <p className="flex flex-wrap gap-x-5 gap-y-1">
                        <a href={`tel:${BUSINESS_INFO.phone}`} className={link}>
                            {PHONE_LABEL}
                        </a>
                        <a href={`mailto:${BUSINESS_INFO.email}`} className={link}>
                            {BUSINESS_INFO.email}
                        </a>
                    </p>
                </address>
                <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
                    <Link href="/privacy-policy" className={link}>
                        Privacy Policy
                    </Link>
                    <Link href="/terms-of-service" className={link}>
                        Terms of Service
                    </Link>
                    <Link href="/cancellation-refund-policy" className={link}>
                        Cancellation & Refund Policy
                    </Link>
                </nav>
            </div>
        </footer>
    );
}
