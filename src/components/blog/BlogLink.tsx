import Link from 'next/link'
import type { ReactNode } from 'react'

// BLG-150: external = an absolute http(s) URL on a different host. Links to
// cinutedigital.com (absolute or relative), mailto:, tel: and #anchors stay in
// the same tab.
export function isExternalHref(href: string): boolean {
    if (!/^https?:\/\//i.test(href)) return false
    try {
        return new URL(href).hostname.replace(/^www\./, '') !== 'cinutedigital.com'
    } catch {
        return false
    }
}

/** A link in blog content: body text and table cells share this so they behave the same. */
export function BlogLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <Link
            href={href}
            {...(isExternalHref(href) && { target: '_blank', rel: 'noopener noreferrer' })}
            className="text-indigo-600 hover:text-indigo-800 underline transition-colors"
        >
            {children}
        </Link>
    )
}
