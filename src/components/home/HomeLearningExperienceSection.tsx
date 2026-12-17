// Server Component; only the scroll-animated steps (LearningSteps) are client-side.
import React from 'react';
import LearningSteps from './LearningSteps';

/**
 * HomeLearningExperienceSection - intro on the left (sticky from `lg` up), the six steps on the right.
 */

export default function HomeLearningExperienceSection() {
  return (
    <section
      className="relative overflow-clip bg-white py-14 lg:py-20"
      aria-labelledby="learning-experience-heading"
    >
      {/* Soft colour wash behind the timeline */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-gradient-to-br from-navy/30 to-blue-100 opacity-30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Intro (sticky on desktop) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h2 id="learning-experience-heading" className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              How You&apos;ll <span className="text-brand">Learn</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Our proven methodology combines live training, hands-on projects, and expert mentorship so you can use what you learn from day one.
            </p>
          </div>
        </div>

        <LearningSteps />
      </div>
    </section>
  );
}
