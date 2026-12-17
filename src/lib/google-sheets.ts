import { google } from 'googleapis';
import { Readable } from 'stream';

const SCOPES = [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive.file'
];

const formatPrivateKey = (key: string) => {
    // 1. Remove any surrounding quotes if they somehow got included
    let cleanKey = key.replace(/^"|"$/g, '');

    // 2. Handle escaped newlines (common in .env files)
    if (cleanKey.includes('\\n')) {
        cleanKey = cleanKey.replace(/\\n/g, '\n');
    }

    // 3. Check if it's a one-liner without proper newlines for headers
    // If it has spaces instead of newlines between header/footer and body
    if (!cleanKey.includes('\n') && cleanKey.includes('-----BEGIN PRIVATE KEY-----')) {
        cleanKey = cleanKey
            .replace('-----BEGIN PRIVATE KEY-----', '-----BEGIN PRIVATE KEY-----\n')
            .replace('-----END PRIVATE KEY-----', '\n-----END PRIVATE KEY-----');
    }

    return cleanKey;
};

export async function uploadResumeToDrive(fileBuffer: Buffer, fileName: string, mimeType: string) {
    try {
        const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;
        const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

        if (!clientEmail || !rawPrivateKey) {
            console.warn('Google Credentials missing for Drive upload.');
            return null;
        }

        const privateKey = formatPrivateKey(rawPrivateKey);
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: SCOPES,
        });

        const drive = google.drive({ version: 'v3', auth });

        const fileMetadata: { name: string; parents?: string[] } = {
            name: fileName,
        };

        if (folderId) {
            fileMetadata.parents = [folderId];
        } else {
            console.warn('GOOGLE_DRIVE_FOLDER_ID is not set. Uploading to root folder.');
        }

        const media = {
            mimeType: mimeType,
            body: Readable.from(fileBuffer),
        };

        const file = await drive.files.create({
            requestBody: fileMetadata,
            media: media,
            fields: 'id, webViewLink, webContentLink',
            supportsAllDrives: true,
        });

        const fileId = file.data.id;

        // Make the file publicly readable
        if (fileId) {
            await drive.permissions.create({
                fileId: fileId,
                requestBody: {
                    role: 'reader',
                    type: 'anyone',
                },
                supportsAllDrives: true,
            });
        }

        console.log('File uploaded to Drive:', file.data.webViewLink);
        return file.data.webViewLink;

    } catch (error: any) {
        console.error('Drive upload error:', error.message);
        if (error.code === 404) {
            console.error('Possible cause: Folder ID not found or Service Account does not have access.');
        }
        return null;
    }
}

export async function appendRowToSheet(data: {
    date: string;
    fullName: string;
    email: string;
    phone: string;
    source: string;
    type: string;
    interest?: string;
    message?: string;
    /**
     * Retired: the contact form's "What's your goal?" select was replaced by
     * `timeline` + `currentStatus` (step 2 of the two-step hero form). The
     * column is kept so the thousands of historical rows in column I keep
     * their meaning — reusing it for a different question would leave one
     * column holding two different answers.
     */
    goal?: string;
    /** Contact form step 2: "When are you planning to start your course?" */
    timeline?: string;
    /** Contact form step 2: "What best describes you right now?" */
    currentStatus?: string;
}) {
    try {
        const sheetId = process.env.GOOGLE_SHEET_ID;
        const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;

        if (!sheetId || !clientEmail || !rawPrivateKey) {
            console.warn('Google Sheets credentials missing. Skipping sheet update.');
            return;
        }

        const privateKey = formatPrivateKey(rawPrivateKey);

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: SCOPES,
        });

        const sheets = google.sheets({ version: 'v4', auth });

        const values = [
            [
                data.date,
                data.fullName,
                data.email,
                data.phone,
                data.source,
                data.type,
                data.interest || '',
                data.message || '',
                data.goal || '',
                data.timeline || '',
                data.currentStatus || '',
            ],
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            // A-K. The two new columns are appended after `goal` rather than
            // replacing it, so every existing column keeps its position and
            // historical rows stay readable.
            range: 'Sheet1!A:K',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values,
            },
        });

        console.log('Google Sheet updated successfully.');
    } catch (error: any) {
        console.error('Error updating Google Sheet:', {
            message: error.message,
            stack: error.stack,
            data: { fullName: data.fullName, email: data.email }
        });
        // Don't throw, so we don't block the main response, but we've logged the detail
    }
}

export async function appendJobApplicationToSheet(data: {
    date: string;
    position: string;
    fullName: string;
    email: string;
    phone: string;
    location: string;
    skills: string;
    experienceLevel: string;
    currentCtc: string;
    expectedCtc: string;
    noticePeriod: string;
    resumeLink: string;
    source?: string;
}) {
    try {
        const sheetId = process.env.GOOGLE_SHEET_ID_JOBS || process.env.GOOGLE_SHEET_ID;



        const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
        const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;

        if (!sheetId || !clientEmail || !rawPrivateKey) {
            console.warn('Google Sheets credentials missing for Job Application. Skipping sheet update.');
            return;
        }

        const privateKey = formatPrivateKey(rawPrivateKey);

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
            scopes: SCOPES,
        });

        const sheets = google.sheets({ version: 'v4', auth });

        const values = [
            [
                data.date,
                data.position,
                data.fullName,
                data.email,
                data.phone,
                data.location,
                data.skills,
                data.experienceLevel,
                data.currentCtc,
                data.expectedCtc,
                data.noticePeriod,
                data.resumeLink.startsWith('http') ? `=HYPERLINK("${data.resumeLink}", "View Resume")` : data.resumeLink,
                data.source || ''
            ],
        ];

        await sheets.spreadsheets.values.append({
            spreadsheetId: sheetId,
            range: 'Sheet1!A:M', // columns A-M
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values,
            },
        });

        console.log('Job Application Google Sheet updated successfully.');
    } catch (error) {
        console.error('Error updating Job Application Google Sheet:', error);
    }
}

/** Column order of the "LP Leads" tab (row 1 of that tab should carry these headers). */
export const LP_LEAD_COLUMNS = [
    'submitted_at',
    'page_type',
    'page_slug',
    'full_name',
    'whatsapp_number',
    'email',
    'track_interest',
    'current_status',
    'start_timeline',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'landing_page_url',
    'referrer_url',
    'fbclid',
    '_fbc',
    '_fbp',
    'event_id',
] as const;

export type LpLeadRow = Record<(typeof LP_LEAD_COLUMNS)[number], string>;

function leadsSheetClient() {
    const sheetId = process.env.GOOGLE_SHEET_ID_LP || process.env.GOOGLE_SHEET_ID;
    const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY;
    if (!sheetId || !clientEmail || !rawPrivateKey) return null;
    const auth = new google.auth.GoogleAuth({
        credentials: { client_email: clientEmail, private_key: formatPrivateKey(rawPrivateKey) },
        scopes: SCOPES,
    });
    return { sheetId, sheets: google.sheets({ version: 'v4', auth }) };
}

async function appendRowToTab(tab: string, values: string[], label: string): Promise<boolean> {
    try {
        const client = leadsSheetClient();
        if (!client) {
            console.warn(`Google Sheets credentials missing. Skipping ${label} row.`);
            return false;
        }
        await client.sheets.spreadsheets.values.append({
            spreadsheetId: client.sheetId,
            range: `'${tab}'!A:Z`,
            valueInputOption: 'RAW',
            requestBody: { values: [values] },
        });
        return true;
    } catch (error: any) {
        console.error(`Error appending ${label} to Google Sheet:`, error?.message);
        return false;
    }
}

export function appendLpLeadToSheet(row: LpLeadRow): Promise<boolean> {
    const tab = process.env.GOOGLE_SHEET_LP_TAB || 'LP Leads';
    return appendRowToTab(tab, LP_LEAD_COLUMNS.map((column) => row[column] ?? ''), 'LP lead');
}

/** Column order of the "Workshop Payments" tab (row 1 of that tab should carry these headers). */
export const WORKSHOP_PAYMENT_COLUMNS = [
    'paid_at',
    'status',
    'order_id',
    'payment_id',
    'amount_inr',
    'method',
    'workshop_track',
    'slot_preference',
    'full_name',
    'whatsapp_number',
    'email',
    'page_slug',
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'landing_page_url',
    'details',
] as const;

export type WorkshopPaymentRow = Record<(typeof WORKSHOP_PAYMENT_COLUMNS)[number], string>;

const workshopTab = () => process.env.GOOGLE_SHEET_WORKSHOP_TAB || 'Workshop Payments';

export function appendWorkshopPaymentToSheet(row: Partial<WorkshopPaymentRow>): Promise<boolean> {
    return appendRowToTab(workshopTab(), WORKSHOP_PAYMENT_COLUMNS.map((column) => row[column] ?? ''), 'workshop payment');
}

/**
 * Whether "Workshop Payments" already has a row with this status for this order or payment ID.
 * Razorpay retries webhooks, so this keeps one row (and one email) per event. Returns false when
 * the sheet can't be read: a rare duplicate is better than a lost payment.
 */
export async function workshopPaymentRecorded(status: string, id: string): Promise<boolean> {
    try {
        const client = leadsSheetClient();
        if (!client || !id) return false;
        const res = await client.sheets.spreadsheets.values.get({ spreadsheetId: client.sheetId, range: `'${workshopTab()}'!B:D` });
        return (res.data.values ?? []).some(([rowStatus, orderId, paymentId]) => rowStatus === status && (orderId === id || paymentId === id));
    } catch (error: any) {
        console.error('Error reading Workshop Payments sheet:', error?.message);
        return false;
    }
}
