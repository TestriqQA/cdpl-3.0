'use client';

import { useEffect } from 'react';

export default function DevEmailNotice() {
    useEffect(() => {
        console.info('[EMAIL_DEV_LOG] Emails are not sent in local dev. See the server terminal (npm run dev) for the email.');
    }, []);
    return null;
}
