const INDIAN_MOBILE = /^[6-9]\d{9}$/;

/** Strips spaces, hyphens, a +91/91 prefix and leading zeros. */
export function toIndianMobileDigits(input: string): string {
    let digits = (input || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    digits = digits.replace(/^0+/, '');
    return digits;
}

/** Returns `+91XXXXXXXXXX`, or null when the number is not a valid Indian mobile. */
export function normalizeIndianMobile(input: string): string | null {
    const digits = toIndianMobileDigits(input);
    return INDIAN_MOBILE.test(digits) ? `+91${digits}` : null;
}
