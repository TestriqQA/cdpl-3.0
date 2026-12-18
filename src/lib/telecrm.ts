import axios from 'axios';

interface TeleCRMField {
    name?: string;
    email?: string;
    phone: string;
    [key: string]: any;
}

interface TeleCRMPayload {
    fields: TeleCRMField;
    actions: any[];
}

export interface TeleCRMExtraFields {
    lead_type?: string;
    course_interest?: string;
    current_status?: string;
    start_timeline?: string;
    message?: string;
    page_slug?: string;
    landing_page_url?: string;
    referrer_url?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    utm_term?: string;
    workshop_topic?: string;
    payment_status?: 'Checkout started' | 'Paid' | 'Failed';
    payment_amount?: string;
    payment_method?: string;
    payment_id?: string;
    order_id?: string;
    payment_date?: string;
    payment_failure_reason?: string;
}

/** API names from Lead Fields in TeleCRM. They must match exactly, or the value isn't saved. */
const CRM_FIELD_NAMES: Record<keyof TeleCRMExtraFields, string> = {
    lead_type: 'Lead Type',
    course_interest: 'Course Interest',
    current_status: 'Current Status',
    start_timeline: 'Start Timeline',
    message: 'Message',
    page_slug: 'Page Slug',
    landing_page_url: 'Landing page url',
    referrer_url: 'Referrer url',
    utm_source: 'utm source',
    utm_medium: 'utm medium',
    utm_campaign: 'utm campaign',
    utm_content: 'utm content',
    utm_term: 'utm term',
    workshop_topic: 'Workshop Topic',
    payment_status: 'Payment Status',
    payment_amount: 'Payment Amount',
    payment_method: 'Payment Method',
    payment_id: 'Payment Id',
    order_id: 'Order Id',
    payment_date: 'Payment Date',
    payment_failure_reason: 'Payment Failure Reason',
};

/** Blanks are left out so a later form can't wipe what an earlier one saved on the same lead. */
function filledFields(extra: TeleCRMExtraFields = {}): Record<string, string> {
    return Object.fromEntries(
        Object.entries(extra)
            .map(([key, value]) => [
                CRM_FIELD_NAMES[key as keyof TeleCRMExtraFields],
                value == null ? '' : String(value).trim(),
            ])
            .filter(([, value]) => value),
    );
}

export async function pushLeadToTeleCRM(leadData: {
    fullName: string;
    /** Optional: the contact-page form is WhatsApp-first and collects no
     *  email address. See the note on `fields` below. */
    email?: string;
    phone: string;
    source: string;
    extra?: TeleCRMExtraFields;
}) {
    const enterpriseId = process.env.TELECRM_ENTERPRISE_ID;
    const apiToken = process.env.TELECRM_API_TOKEN;

    if (!enterpriseId || !apiToken) {
        console.warn('TeleCRM credentials missing. Skipping lead push.');
        return;
    }

    // Clean phone number: remove any non-digit characters except leading '+'
    const cleanPhone = leadData.phone.replace(/[^\d+]/g, '');

    const baseUrl = process.env.TELECRM_API_URL || 'https://api.telecrm.in';
    const url = `${baseUrl}/enterprise/${enterpriseId}/autoupdatelead`;

    const payload: TeleCRMPayload = {
        fields: {
            ...filledFields(leadData.extra),
            name: leadData.fullName,
            // Omitted rather than sent as '' when absent. TeleCRM types email
            // as optional, and an empty string risks being rejected as an
            // invalid address — which would be silent: the caller fires this
            // without awaiting and only logs failures, so a rejected push
            // drops the lead while the visitor still sees a success state.
            ...(leadData.email ? { email: leadData.email } : {}),
            phone: cleanPhone,
            'Lead Source': leadData.source,
            status: 'Fresh', // Recommended for new leads to show up in the dashboard
        },
        actions: [],
    };

    try {
        console.log('--- TeleCRM Push Started ---');
        console.log('URL:', url);
        console.log('Fields sent:', Object.keys(payload.fields).join(', '));

        const response = await axios.post(url, payload, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${apiToken}`,
            },
        });

        console.log('TeleCRM push successful. Status:', response.status);
        console.log('Response Data:', response.data);
        console.log('--- TeleCRM Push Completed ---');

        return response.data;
    } catch (error: any) {
        console.error('--- TeleCRM Push Failed ---');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('Message:', error.message);
        }
        console.error('---------------------------');
        return null;
    }
}
