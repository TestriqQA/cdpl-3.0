/**
 * City-specific job-market text and FAQs, merged into the city page at read time
 * on top of templates/ and overrides/ (see ./index.ts). Only Mumbai has an entry.
 *
 * Only statements that are true and checkable may go in here.
 *
 * What must NOT go in here without real data from CDPL:
 *   - placement counts, salary figures, or hiring-partner claims
 *   - any street address outside Mira Road — that is the ONLY CDPL campus, so
 *     no other city page may imply a local centre or carry LocalBusiness data
 *   - named employers presented as CDPL recruiters
 *
 * `localSalaryInsight` is deliberately left unset everywhere. It renders as an
 * award-style badge, and putting an unsourced salary figure there would
 * recreate exactly the class of non-defensible claim that commit 3bc3f5d
 * stripped out of this codebase. Fill it only from audited placement data.
 */

export type CityLocalContent = {
    /** Renders as the "Local Industry Pulse: <city>" paragraph. */
    jobMarketInsight: string;
    /** Replaces the generic FAQ list, and feeds the page's FAQPage JSON-LD. */
    faqs: { question: string; answer: string }[];
};

/** Weekend/after-hours answer, phrased identically everywhere it is true. */
function batchTimingFaq(city: string) {
    return {
        question: `Are there weekend or evening batches for working professionals in ${city}?`,
        answer:
            `Yes. Alongside weekday batches, CDPL runs weekend and evening cohorts for people already working in ${city}, ` +
            `so you can train without taking leave. Exact timings for the next cohort are confirmed by our counsellors — ` +
            `session recordings mean an occasional missed class does not set you back.`,
    };
}

export const CITY_LOCAL_CONTENT: Record<string, CityLocalContent> = {
    mumbai: {
        jobMarketInsight:
            'Mumbai is India\'s financial capital, and that shapes its tech hiring: banking, insurance and capital-markets firms account for a large share of QA, data and analytics roles here, alongside the media and e-commerce sector. ' +
            'The clusters worth knowing are Bandra Kurla Complex, Powai, SEEPZ and the MIDC belt in Andheri, Airoli and Vashi across the harbour in Navi Mumbai, and Wagle Estate in Thane. ' +
            'Because so much of the work is regulated-industry software, employers here weight testing discipline, documentation and data accuracy more heavily than many other Indian markets. ' +
            // Real placements from src/lib/placement-shared.ts — 25 Mumbai students,
            // every company name verifiable in that file. Deliberately a statement
            // of fact, not a testimonial: no student is quoted, because we hold no
            // quotes from them and inventing words for a named real person is not
            // something a placement claim may do.
            'CDPL learners from Mumbai have gone into QA roles at Tech Mahindra, Accenture, JM Financial, IDfy, Rendered Ideas, Tech Cryptors, Maxwell Energy Systems and QodeNext, among others.',
        faqs: [
            {
                question: 'Where is CDPL\'s campus in Mumbai?',
                answer:
                    'CDPL\'s campus is in Mira Road, on the Western line — reachable from Borivali, Bhayandar, Vasai and Virar without changing trains, and connected to Thane and Navi Mumbai by road. ' +
                    'This is our only classroom location, so Mumbai learners can choose between attending in person and joining the same batch live online.',
            },
            batchTimingFaq('Mumbai'),
            {
                question: 'Which parts of Mumbai do learners usually travel from?',
                answer:
                    'Most learners join from the Western suburbs (Borivali, Kandivali, Malad, Andheri), the Mira-Bhayandar and Vasai-Virar belt, and Thane and Navi Mumbai. ' +
                    'If travel is impractical on a given day, you can attend that session live online instead of missing it — it is the same batch, not a separate track.',
            },
        ],
    },
};

/** Local content for a city slug token, if that city has any. */
export function getCityLocalContent(city: string | undefined): CityLocalContent | undefined {
    if (!city) return undefined;
    return CITY_LOCAL_CONTENT[city.toLowerCase()];
}

/**
 * FAQs for ONE course-in-city page, shown ahead of that page's other FAQs.
 *
 * ⚠️  Keyed by page slug on purpose — do not move these into
 * CITY_LOCAL_CONTENT above. A city's `faqs` are shown on EVERY course page in
 * that city: software testing, data science, digital marketing and the rest in
 * Mumbai all render CITY_LOCAL_CONTENT.mumbai.faqs. These answers are about one
 * specific course — its fee, duration and placement support — so on any other
 * Mumbai page they would be wrong.
 *
 * Merged in by getByInternalSlug in src/app/(city-courses)/[slug]/page.tsx.
 * The same merged list feeds the page's FAQPage JSON-LD, so the visible FAQs
 * and the structured data stay identical.
 */
export const COURSE_CITY_FAQS: Record<string, { question: string; answer: string }[]> = {
    // Supplied by the SEO team, September 2026.
    'software-testing-course-in-mumbai': [
        {
            question: 'What is the fee for the Software Testing Course in Mumbai at CDPL?',
            answer:
                'The fee depends on the programme you choose, is inclusive of GST and is the same for classroom and live online batches. ' +
                'The fee covers manual + automation testing modules, ISTQB exam prep, hands-on projects, and placement support. ' +
                'Batch-wise offers may apply — talk to our counsellors for the current fee and any active discount.',
        },
        {
            question: 'Is the Software Testing Course in Mumbai ISTQB-certified, and how long does it take?',
            answer:
                'The course runs 12 weeks and is ISTQB Certification Ready, meaning the syllabus is mapped to the ISTQB Foundation Level exam. ' +
                'You\'ll also get an industry-recognised CDPL certificate on completion, along with hands-on project work to show employers.',
        },
        {
            question: 'Does CDPL provide placement assistance after the Software Testing Course in Mumbai?',
            answer:
                'Yes. CDPL offers dedicated placement support including resume building, mock interviews, and job referrals. ' +
                'Mumbai alumni have been placed at companies like Tech Mahindra, Accenture, JM Financial, and IDfy.',
        },
    ],
};

/** Page-specific FAQs for a course-in-city slug; empty when it has none. */
export function getCourseCityFaqs(slug: string): { question: string; answer: string }[] {
    return COURSE_CITY_FAQS[slug.toLowerCase()] ?? [];
}
