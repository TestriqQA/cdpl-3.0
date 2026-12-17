import type { CourseLandingPage } from './types';
import { softwareTestingLandingPage } from './software-testing';
import { dataScienceAiLandingPage } from './data-science-ai';

export const COURSE_LANDING_PAGES: Record<string, CourseLandingPage> = {
    [softwareTestingLandingPage.slug]: softwareTestingLandingPage,
    [dataScienceAiLandingPage.slug]: dataScienceAiLandingPage,
};

export function getCourseLandingPage(slug: string): CourseLandingPage | undefined {
    return COURSE_LANDING_PAGES[slug];
}

export type { CourseLandingPage, RichText, LandingPageOption, OutcomeIcon } from './types';
export { START_TIMELINE_OPTIONS, FORM_COPY } from './shared';
export {
    WORKSHOP_LIST_PRICE_RUPEES,
    WORKSHOP_PAGES,
    WORKSHOP_PRICE_RUPEES,
    WORKSHOP_SLOT_OPTIONS,
    WORKSHOP_TRACK_OPTIONS,
    WORKSHOPS_LIVE,
    getWorkshopPage,
    type WorkshopPage,
} from './workshops';
