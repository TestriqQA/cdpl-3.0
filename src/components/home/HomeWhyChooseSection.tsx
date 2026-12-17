import React from 'react';
import Image from 'next/image';
import { Award, Clock, Globe, Users } from 'lucide-react';

const REASONS = [
  {
    Icon: Award,
    title: 'Industry Expert Trainers',
    description: 'Learn from professionals with extensive experience at top companies like Google, Microsoft, and Amazon.',
    card: 'bg-navy text-blue-100',
    heading: 'text-white',
    tile: 'bg-white/15 text-white',
  },
  {
    Icon: Users,
    title: 'Small Batch Sizes',
    description: 'Maximum 15-20 students per batch ensuring personalized attention and better learning outcomes.',
    card: 'bg-orange-50 text-slate-600',
    heading: 'text-slate-900',
    tile: 'bg-brand text-white',
  },
  {
    Icon: Clock,
    title: 'Flexible Timings',
    description: 'Choose from weekday, weekend, or fast-track batches that fit your schedule perfectly.',
    card: 'bg-[#eff5fc] text-slate-600',
    heading: 'text-slate-900',
    tile: 'bg-navy text-white',
  },
  {
    Icon: Globe,
    title: 'Online & Offline',
    description: 'Attend classes from anywhere with our live online sessions or join our classroom training.',
    card: 'border border-slate-200 bg-white text-slate-600',
    heading: 'text-slate-900',
    tile: 'bg-[#e1ecfa] text-navy',
  },
];

/** HomeWhyChooseSection - a classroom photo beside four coloured tiles. */
export default function HomeWhyChooseSection() {
  return (
    <section className="bg-white pb-4 pt-14 lg:pt-20" aria-labelledby="why-choose-cdpl-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="why-choose-cdpl-heading" className="mb-8 text-center text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:mb-12">
          Why <span className="text-brand">Choose CDPL</span> for Your Future?
        </h2>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 lg:col-span-5 lg:aspect-auto">
            <Image
              src="/events/corporate-institute-meet-andhra-loyola-institute-of-engineering-and-technology-aliet-nirmala-memorial-foundation-college-of-commerce-science/cdpl-andhra-loyla.jpg"
              alt="A session with college students at the CDPL Mira Road campus"
              fill
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover object-[35%_center]"
            />
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {REASONS.map(({ Icon, title, description, card, heading, tile }) => (
              <li key={title} className={`rounded-3xl p-6 lg:p-7 ${card}`}>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tile}`} aria-hidden="true">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className={`mt-5 text-xl font-bold leading-snug ${heading}`}>{title}</h3>
                <p className="mt-2 leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
