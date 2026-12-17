import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { WORKSHOP_PAGES, getWorkshopPage } from '@/data/landing-pages';
import LandingHeader from '@/components/landing-pages/LandingHeader';
import LandingFooter from '@/components/landing-pages/LandingFooter';
import BookingDetails from '@/components/landing-pages/BookingDetails';
import BookedPurchaseTracker from '@/components/landing-pages/BookedPurchaseTracker';
import styles from '@/components/landing-pages/landing.module.css';
import { BOOKED_COOKIE, verifyBookedToken } from '@/lib/landing-pages/razorpay';

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(WORKSHOP_PAGES).map((slug) => ({ slug }));
}

export const metadata: Metadata = {
    title: { absolute: 'Workshop seat booked | Cinute Digital' },
    robots: { index: false, follow: false },
};

export default async function WorkshopBookedRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const workshop = getWorkshopPage(slug);
    if (!workshop) notFound();
    if (!verifyBookedToken((await cookies()).get(BOOKED_COOKIE)?.value)) redirect(`/workshop/${workshop.slug}`);

    return (
        <div className={`${styles.root} flex min-h-screen flex-col bg-white`}>
            <BookedPurchaseTracker slug={workshop.slug} workshopName={`${workshop.trackName} Workshop`} />
            <LandingHeader variant="workshop" />
            <main className="flex flex-1 items-center bg-slate-50 px-4 pb-16 pt-28 sm:px-6">
                <div className="mx-auto w-full max-w-xl rounded-3xl bg-white p-8 text-center ring-1 ring-slate-200 sm:p-10" role="status">
                    <CheckCircle2 className={`${styles.pop} mx-auto h-14 w-14 text-emerald-500`} aria-hidden />
                    <h1 className={`${styles.display} mt-4 text-3xl font-extrabold text-slate-900`}>Your seat is booked</h1>
                    <p className="mt-3 text-lg leading-relaxed text-slate-600">
                        We have received your payment for the {workshop.trackName} workshop.
                    </p>
                    <BookingDetails slug={workshop.slug} workshopName={`${workshop.trackName} workshop`} />
                </div>
            </main>
            <LandingFooter variant="workshop" />
        </div>
    );
}
