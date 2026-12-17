import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COURSE_LANDING_PAGES, getCourseLandingPage } from '@/data/landing-pages';
import CourseLandingPageView from '@/components/landing-pages/CourseLandingPageView';
import { getGoogleReviews } from '@/lib/reviews';

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(COURSE_LANDING_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const page = getCourseLandingPage(slug);
    if (!page) return {};
    return {
        title: { absolute: page.meta.title },
        description: page.meta.description,
        alternates: { canonical: `/lp/${slug}` },
        robots: { index: false, follow: false },
    };
}

export default async function CourseLandingRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const page = getCourseLandingPage(slug);
    if (!page) notFound();
    const { reviews } = await getGoogleReviews();
    return <CourseLandingPageView page={page} reviews={reviews} />;
}
