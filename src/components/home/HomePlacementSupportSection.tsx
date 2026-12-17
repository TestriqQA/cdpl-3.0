import React from 'react';
import { FileCheck, Users2, Briefcase, TrendingUp } from 'lucide-react';

/** HomePlacementSupportSection - the four kinds of placement help. */

const SERVICES = [
  {
    icon: FileCheck,
    title: 'Resume Building',
    description: 'Get your resume reviewed and optimized by industry experts so your skills are easy to see.',
  },
  {
    icon: Users2,
    title: 'Mock Interviews',
    description: 'Practice with real interview scenarios and get feedback to improve your performance.',
  },
  {
    icon: Briefcase,
    title: 'Job Referrals',
    description: 'Referrals to companies in our hiring partner network when a role fits your profile.',
  },
  {
    icon: TrendingUp,
    title: 'Career Guidance',
    description: 'One-on-one career counseling to help you choose the right path.',
  },
];

export default function HomePlacementSupportSection() {
  return (
    <section className="bg-[#eff5fc] py-14 lg:py-20" aria-labelledby="placement-support-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-12">
          <h2 id="placement-support-heading" className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Support Beyond the <span className="text-brand">Classroom</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            When you are ready to apply, our placement team helps you prepare, from your resume to your interviews.
          </p>
        </div>

        {/* What we do */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:bg-white hover:shadow-lg"
            >
              {/* Icon and title side by side */}
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e1ecfa] text-navy transition-colors duration-300 group-hover:bg-brand group-hover:text-white"
                >
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold leading-snug text-slate-900">{s.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-slate-600">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
