export type RichText = Array<string | { bold: string }>;

export interface LandingPageOption {
    value: string;
    label: string;
}

export interface LandingPageFaq {
    question: string;
    answer: RichText;
}

export type OutcomeIcon = 'apps' | 'data' | 'internship' | 'instalments';

export interface CourseLandingPage {
    slug: string;
    /** Short name used in CRM source labels and admin emails. */
    trackName: string;
    workshopSlug: string;
    meta: { title: string; description: string };
    headerCta: string;
    hero: {
        heading: { lead: string; main: string; tail?: string };
        subheading: RichText;
        bullets: RichText[];
        trustStrip: string[];
    };
    form: {
        title: string;
        subtitle: string;
        trackLabel: string;
        trackOptions: LandingPageOption[];
        statusOptions: LandingPageOption[];
    };
    audience: {
        heading: string;
        cards: Array<{ title: string; body: string }>;
    };
    curriculum: {
        heading: string;
        modules: Array<{ title: string; body: RichText }>;
    };
    tools: {
        heading: string;
        intro: string;
        groups: Array<{ module: string; tools: Array<{ name: string; logo?: string }> }>;
        skillsHeading: string;
        skills: string[];
    };
    outcomes: {
        heading: string;
        items: Array<{ title: string; body: RichText; icon: OutcomeIcon }>;
    };
    workshopBridge: {
        heading: string;
        body: RichText;
        perks: string[];
        cta: string;
    };
    faqs: LandingPageFaq[];
    finalCta: { heading: string; button: string };
}
