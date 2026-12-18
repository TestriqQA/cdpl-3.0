'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Headset, MessagesSquare } from 'lucide-react';

const EnquireModal = dynamic(() => import('@/components/layout/EnquireModal'), { ssr: false });

/** HomeDemoStrip - slim navy band with the Talk to Expert button. */
export default function HomeDemoStrip() {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-navy py-8" aria-label="Talk to Expert">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
        <p className="flex items-center gap-4 text-xl font-bold text-white sm:text-2xl">
          <MessagesSquare className="hidden h-9 w-9 shrink-0 text-brand sm:block" aria-hidden="true" />
          <span>
            <span className="text-brand">Not sure</span> which course fits you?
          </span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Headset className="h-5 w-5" aria-hidden="true" />
          Talk to Expert
        </button>
      </div>
      {open && <EnquireModal isOpen onClose={() => setOpen(false)} source="Book Free Demo - Homepage Button" title="Talk to Expert" description="Fill the form below and our team will contact you." />}
    </section>
  );
}
