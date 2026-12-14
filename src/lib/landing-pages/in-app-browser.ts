const IN_APP_UA = /FBAN|FBAV|FB_IAB|FBIOS|Instagram/i;

export type InAppPlatform = 'android' | 'ios' | 'other';

/** Instagram or Facebook's built-in browser, where Razorpay's in-page handler is unreliable. */
export function isInAppBrowser(): boolean {
    return typeof navigator !== 'undefined' && IN_APP_UA.test(navigator.userAgent);
}

export function inAppPlatform(): InAppPlatform {
    if (typeof navigator === 'undefined') return 'other';
    if (/Android/i.test(navigator.userAgent)) return 'android';
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) return 'ios';
    return 'other';
}

/** Link that reopens this page in the phone's own browser (Chrome on Android, Safari on iOS 17+). */
export function openInBrowserHref(pageUrl: string, platform: InAppPlatform): string | null {
    const url = new URL(pageUrl);
    url.hash = '';
    const rest = `${url.host}${url.pathname}${url.search}`;
    if (platform === 'android') {
        return `intent://${rest}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url.toString())};end`;
    }
    if (platform === 'ios') return `x-safari-https://${rest}`;
    return null;
}
