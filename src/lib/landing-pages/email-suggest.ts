const COMMON_DOMAINS = [
    'gmail.com',
    'yahoo.com',
    'yahoo.co.in',
    'yahoo.in',
    'outlook.com',
    'hotmail.com',
    'live.com',
    'icloud.com',
    'rediffmail.com',
    'protonmail.com',
];

const OTHER_VALID = new Set([
    'googlemail.com',
    'mail.com',
    'ymail.com',
    'aol.com',
    'msn.com',
    'me.com',
    'zoho.com',
    'zohomail.in',
    'live.in',
    'outlook.in',
    'hotmail.co.in',
    'rediff.com',
    'gmx.com',
]);

const KNOWN_TYPOS: Record<string, string> = {
    'gmail.co': 'gmail.com',
    'gmail.in': 'gmail.com',
    'gmail.co.in': 'gmail.com',
    'gmail.con': 'gmail.com',
    'gmail.cm': 'gmail.com',
    'gmail.om': 'gmail.com',
    'gamil.com': 'gmail.com',
    'gmai.com': 'gmail.com',
    'gmial.com': 'gmail.com',
    'gnail.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'gmaill.com': 'gmail.com',
    'googlemail.co': 'googlemail.com',
    'yaho.com': 'yahoo.com',
    'yahoo.co': 'yahoo.com',
    'yahooo.com': 'yahoo.com',
    'outlook.co': 'outlook.com',
    'outlok.com': 'outlook.com',
    'hotmail.co': 'hotmail.com',
    'hotmial.com': 'hotmail.com',
    'redifmail.com': 'rediffmail.com',
};

function distance(a: string, b: string): number {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        let prev = row[0];
        row[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const temp = row[j];
            row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = temp;
        }
    }
    return row[b.length];
}

export function suggestEmail(raw: string): string | null {
    const email = raw.trim().toLowerCase();
    const at = email.lastIndexOf('@');
    if (at < 1 || at === email.length - 1) return null;

    const local = raw.trim().slice(0, at);
    const domain = email.slice(at + 1);
    if (COMMON_DOMAINS.includes(domain) || OTHER_VALID.has(domain)) return null;

    if (!domain.includes('.')) {
        const match = COMMON_DOMAINS.find((d) => d.split('.')[0] === domain);
        return match ? `${local}@${match}` : null;
    }

    const known = KNOWN_TYPOS[domain];
    if (known) return `${local}@${known}`;

    let best: string | null = null;
    let bestScore = Infinity;
    for (const candidate of COMMON_DOMAINS) {
        const score = distance(domain, candidate);
        if (score < bestScore) {
            best = candidate;
            bestScore = score;
        }
    }
    return best && bestScore > 0 && bestScore <= 2 ? `${local}@${best}` : null;
}
