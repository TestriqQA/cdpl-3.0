import type { LandingPageOption } from './types';

export const START_TIMELINE_OPTIONS: LandingPageOption[] = [
    { value: 'right_away', label: 'Right away (this week or the next batch)' },
    { value: 'within_1_month', label: 'Within a month' },
    { value: 'exploring', label: 'Just exploring for now' },
];

export const FORM_COPY = {
    nameLabel: 'Full name',
    namePlaceholder: 'Your full name',
    phoneLabel: 'WhatsApp number',
    phonePlaceholder: '10-digit number',
    phoneHelper: 'We send the syllabus and class details here.',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    selectPlaceholder: 'Choose one',
    statusLabel: 'Which best describes you right now?',
    timelineLabel: 'When do you plan to start?',
    continueButton: 'Continue',
    submitButton: 'Send me the syllabus',
    backLink: 'Back',
    consent:
        'By submitting, you agree that CDPL can send you syllabus details, batch timings and career guidance on WhatsApp or by phone.',
} as const;
