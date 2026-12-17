'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Sets data-inview on its wrapper once it scrolls into view. Server HTML has no
 * attribute, so content stays visible if JavaScript never runs.
 */
export default function InView({
    children,
    className,
    as: Tag = 'div',
    threshold = 0.25,
}: {
    children: React.ReactNode;
    className?: string;
    as?: 'div' | 'section' | 'ol';
    threshold?: number;
}) {
    const ref = useRef<HTMLElement>(null);
    const [state, setState] = useState<'false' | 'true' | undefined>(undefined);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
            setState('true');
            return;
        }
        setState('false');
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setState('true');
                    observer.disconnect();
                }
            },
            { threshold },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return (
        <Tag ref={ref as React.Ref<never>} className={className} data-inview={state}>
            {children}
        </Tag>
    );
}
