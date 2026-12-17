import React from 'react';
import { Building2, Code, GraduationCap, MapPin, Star } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';
import { SiteStat } from '@/components/stats/SiteStatsProvider';
import { STAT_TEXT } from '@/lib/site-stats';

// Placed / rating / review figures come from the central site stats.
const STATS = [
  { Icon: Star, value: <SiteStat k="rating" />, label: <>from <SiteStat k="reviews" /> Reviews</> },
  { Icon: GraduationCap, value: <CountUp value={STAT_TEXT.studentsPlaced} />, label: 'Learners Placed' },
  { Icon: Code, value: <CountUp value="90+" />, label: 'Real-World Projects' },
  { Icon: Building2, value: <CountUp value="50+" />, label: 'Hiring Partners' },
  { Icon: MapPin, value: <CountUp value="50+" />, label: 'Cities Covered' },
];

/** HomeStatsSection - the homepage's numbers in one navy band. */
export default function HomeStatsSection() {
  return (
    <section className="bg-navy py-8 lg:py-10" aria-label="CDPL in numbers">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-7 px-4 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:gap-x-0 lg:divide-x lg:divide-white/15 lg:px-8">
        {STATS.map(({ Icon, value, label }, i) => (
          <li key={i} className="text-center first:col-span-2 sm:first:col-span-1">
            <Icon className="mx-auto h-6 w-6 text-brand" aria-hidden="true" />
            <p className="mt-2 text-3xl font-extrabold leading-none tracking-tight text-white tabular-nums lg:text-4xl">{value}</p>
            <p className="mt-2 text-sm text-blue-100">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
