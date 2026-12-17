'use client';

import { useEffect, useRef, useState } from 'react';
import { Video, FileText, Code, Users, Award, Headphones } from 'lucide-react';

const STEPS = [
  {
    icon: Video,
    title: 'Live Interactive Classes',
    description: 'Attend live sessions with industry experts, ask questions in real-time, and collaborate with peers.',
  },
  {
    icon: FileText,
    title: 'Comprehensive Materials',
    description: 'Access to detailed study materials, recorded sessions, and lifetime learning resources.',
  },
  {
    icon: Code,
    title: 'Hands-On Projects',
    description: '90+ real-world projects across different domains to build your portfolio and gain practical experience.',
  },
  {
    icon: Users,
    title: '1:1 Mentorship',
    description: 'Personal guidance from mentors with extensive industry experience at top companies.',
  },
  {
    icon: Award,
    title: 'Industry Certifications',
    description: 'Prepare for globally recognized certifications like ISTQB, AWS, and more with expert guidance.',
  },
  {
    icon: Headphones,
    title: 'Learn at Your Pace',
    description: 'Missed a lecture? Watch the video, join another running batch for that topic, or ask for a doubt session.',
  },
];

/**
 * The six learning steps. As the page scrolls, an orange line draws down the
 * track; each icon lights up when the line reaches it and its card slides in.
 * Before hydration, and for reduced motion, everything shows.
 */
export default function LearningSteps() {
  const list = useRef<HTMLOListElement>(null);
  const tiles = useRef<(HTMLSpanElement | null)[]>([]);
  const [centres, setCentres] = useState<number[]>([]);
  const [pen, setPen] = useState<number | null>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const track = () => {
      const r = el.getBoundingClientRect();
      setPen(Math.min(r.height, Math.max(0, Math.round(window.innerHeight * 0.68 - r.top))));
    };
    const measure = () => {
      const top = el.getBoundingClientRect().top;
      setCentres(tiles.current.map((t) => (t ? t.getBoundingClientRect().top - top + t.offsetHeight / 2 : 0)));
      if (animate) track();
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(track);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    if (animate) window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const start = centres[0] ?? 0;
  const length = (centres[STEPS.length - 1] ?? 0) - start;
  const fill = pen === null ? length : Math.min(length, Math.max(0, pen - start));
  const moving = pen !== null && fill > 0 && fill < length;

  return (
    <ol ref={list} className="relative space-y-4 lg:col-span-7 lg:space-y-5">
      <span aria-hidden="true" className="absolute left-6 w-0.5 -translate-x-1/2 rounded-full bg-slate-200" style={{ top: start, height: length }} />
      <span
        aria-hidden="true"
        className="absolute left-6 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-orange-300 to-brand"
        style={{ top: start, height: fill }}
      />
      <span
        aria-hidden="true"
        className={`absolute left-6 z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_6px_rgba(255,140,0,0.18),0_0_18px_rgba(255,140,0,0.65)] transition-opacity duration-200 ${moving ? 'opacity-100' : 'opacity-0'}`}
        style={{ top: start + fill }}
      />

      {STEPS.map((step, i) => {
        const on = pen === null || pen >= (centres[i] ?? 0) - 4;
        return (
          <li key={step.title} className="relative flex gap-4 sm:gap-5">
            <span
              ref={(el) => {
                tiles.current[i] = el;
              }}
              aria-hidden="true"
              className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl ring-4 ring-white transition-colors duration-300 ${
                on ? 'bg-navy text-white shadow-lg' : 'bg-slate-100 text-slate-400'
              }`}
            >
              {on && pen !== null && <span className="absolute inset-0 rounded-xl bg-brand/40 animate-[ping_0.8s_cubic-bezier(0,0,0.2,1)_1_both]" />}
              <step.icon className={`relative h-6 w-6 transition-transform duration-300 ${on ? 'scale-100' : 'scale-75'}`} />
            </span>
            <div className={`flex-1 transition-all duration-500 ease-out ${on ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-lg">
                <h3 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-gray-600">{step.description}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
