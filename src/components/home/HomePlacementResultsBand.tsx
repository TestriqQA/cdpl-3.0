import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PLACEMENTS } from '@/lib/placement-shared';

// Students shown, in order, with their company's logo file. Keep the count even: the list has two columns.
const LOGOS: Record<string, string> = {
  'Sheetal Singh': 'accenture.png',
  'Kartik Bomble': 'jm_financial.png',
  'Bhagyesh Mahadik': 'tech_mahindra.png',
  'Shrikanth Suri': 'eclerx.png',
  'Tejal More': 'i-xl_technologies.png',
  'Kishore Jha': 'raw_engineering.png',
  'Arun Panicker': 'aryan_technologies_logo.png',
  'Krutika Penkar': 'tech_cryptors.png',
  'Insha Dosani': 'maxwell.png',
  'Jaynam Shah': 'idfy.png',
  'Rucha Pawar': 'reeble.png',
  'Aaditya Bobade': 'punon.png',
  'Faiz Khan': 'rendered_ideas.png',
  'Preksha Mehta': 'tech_mahindra.png',
  'Bhakti Raigawali': 'aryan_technologies_logo.png',
  'Shrey Gupta': 'rendered_ideas.png',
};
const STUDENTS = Object.keys(LOGOS).flatMap((name) => PLACEMENTS.filter((p) => p.name === name));

/** HomePlacementResultsBand - navy intro panel beside a self-scrolling list of placed students. */
export default function HomePlacementResultsBand() {
  return (
    <section aria-labelledby="home-students-heading" className="bg-[#eff5fc] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-sm lg:grid-cols-[22rem_1fr]">
          <div className="flex flex-col justify-center bg-navy p-7 sm:p-10">
            <h2 id="home-students-heading" className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Where Our <span className="text-brand">Students</span> Work
            </h2>
            <p className="mt-4 leading-relaxed text-blue-100">
              Some of our learners and the companies they joined after training with us.
            </p>
            <Link
              href="/jobs/placements"
              className="mt-7 inline-flex items-center gap-2 self-start rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
            >
              View Student Stories <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* The list is drawn twice so the loop has no visible jump; it pauses on hover */}
          <div className="group h-[26rem] overflow-hidden [mask-image:linear-gradient(transparent,#000_10%,#000_90%,transparent)] motion-reduce:overflow-y-auto motion-reduce:[mask-image:none]">
            <div className="animate-[cdpl-scroll-up_45s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[false, true].map((copy) => (
                <ul key={String(copy)} aria-hidden={copy || undefined} className={`grid px-5 sm:px-8 xl:grid-cols-2 xl:gap-x-10 ${copy ? 'motion-reduce:hidden' : ''}`}>
                  {STUDENTS.map((s) => (
                    <li key={s.name} className="flex items-center gap-4 border-b border-slate-200 py-5 lg:py-7">
                      <Image
                        src={s.image}
                        alt={`${s.name}, CDPL student now at ${s.company}`}
                        width={160}
                        height={160}
                        className="h-16 w-16 shrink-0 rounded-full border border-slate-200 bg-white object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold leading-snug text-slate-900">{s.name}</h3>
                        {s.role && <p className="mt-0.5 text-sm text-slate-500">{s.role}</p>}
                      </div>
                      <div className="relative h-9 w-24 shrink-0">
                        <Image src={`/placements/companies/${LOGOS[s.name]}`} alt={s.company} fill sizes="96px" className="object-contain object-right" />
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
