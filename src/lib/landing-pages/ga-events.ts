/** Extra GA4 events, by page slug, sent next to generate_lead and purchase. */
export const LP_LEAD_EVENTS: Record<string, string | undefined> = {
    'data-science-ai': 'lp_ds_lead',
    'software-testing': 'lp_st_lead',
};

export const WORKSHOP_BOOKING_EVENTS: Record<string, string | undefined> = {
    'data-science': 'ws_ds_purchase',
    'software-testing': 'ws_st_purchase',
    'ai-prompt-engineering': 'ws_ai_purchase',
};
