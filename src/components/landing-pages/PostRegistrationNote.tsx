'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isPostRegistration } from '@/lib/landing-pages/attribution';

export default function PostRegistrationNote({ text }: { text: string }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(isPostRegistration());
    }, []);

    if (!show) return null;
    return (
        <p className="mx-auto mb-5 flex max-w-2xl items-start gap-2.5 rounded-2xl bg-emerald-50 px-4 py-3 text-left text-sm font-medium text-emerald-900 ring-1 ring-emerald-200 sm:items-center">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 sm:mt-0" aria-hidden />
            {text}
        </p>
    );
}
