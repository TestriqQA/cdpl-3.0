import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WORKSHOP_PAGES, WORKSHOPS_LIVE, getWorkshopPage } from '@/data/landing-pages';
import WorkshopPageView from '@/components/landing-pages/WorkshopPageView';

export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(WORKSHOP_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const workshop = getWorkshopPage(slug);
    if (!workshop || !WORKSHOPS_LIVE) return {};
    return {
        title: { absolute: workshop.meta.title },
        description: workshop.meta.description,
        alternates: { canonical: `/workshop/${slug}` },
        robots: { index: false, follow: false },
    };
}

export default async function WorkshopRoute({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const workshop = getWorkshopPage(slug);
    if (!workshop || !WORKSHOPS_LIVE) notFound();
    return <WorkshopPageView workshop={workshop} />;
}
