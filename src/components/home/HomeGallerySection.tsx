'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PHOTOS = [
  { src: "/events/industrial-visit-viva-institute-of-technology/viva-program.jpg", title: "VIVA Institute of Technology visit", place: "Mira Road" },
  { src: "/events/corporate-institute-meet-andhra-loyola-institute-of-engineering-and-technology-aliet-nirmala-memorial-foundation-college-of-commerce-science/cdpl-andhra-loyla.jpg", title: "Corporate and institute meet", place: "Mira Road" },
  { src: "/events/engineering-day-guiding-the-next-generation-of-engineers-with-insights-into-the-it-world/engineering-day-guide.jpg", title: "Engineering Day session", place: "Malad West" },
  { src: "/events/placement-drive-at-cinute-digital-pvt-ltd-for-tech-mahindra-and-transunion-cibil/Tech-Mahindra-and-TransUnion-CIBIL-scaled.jpg", title: "Tech Mahindra and TransUnion CIBIL drive", place: "Mira Road" },
  { src: "/events/exploring-career-opportunities-as-a-software-test-engineer-a-roadmap-for-success/exploring-career-opportunities-roadmap.jpg", title: "Software testing career session", place: "Malad West" },
  { src: "/events/industrial-visit-by-viva-institute-of-technology-virar/Industrial-Visit-by-VIVA-Institute-of-Technology-scaled.jpg", title: "VIVA Institute students at CDPL", place: "Mira Road" },
  { src: "/events/the-application-of-power-bi-at-vidyavardhinis-college-of-engineering-and-technology/the-application-of-power-bi-at-vidyavardhinis.jpg", title: "Power BI session at Vidyavardhini's College", place: "Vasai West" },
  { src: "/events/industrial-visit-sdsm-college-palghar/sdsm-IV.jpg", title: "SDSM College visit", place: "Mira Road" },
  { src: "/events/placement-drive-at-msg-sgkm-college-of-arts-science-and-commerce/placement-drive-at-msg-sgkm-college.jpg", title: "Placement drive at MSG-SGKM College", place: "Ghatkopar" },
];

const ARROW =
  'grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-navy/20 bg-white text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white';

/** HomeGallerySection - photo carousel: swipe, arrows, and a slow auto-advance. */
export default function HomeGallerySection() {
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + 20;
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + dir * step;
    if (dir === 1 && el.scrollLeft >= max - 8) left = 0;
    if (dir === -1 && el.scrollLeft <= 8) left = max;
    el.scrollTo({ left, behavior: 'smooth' });
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden) move(1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const hold = () => {
    paused.current = true;
  };
  const release = () => {
    paused.current = false;
  };

  return (
    <section
      className="bg-white py-14 lg:py-20"
      aria-labelledby="home-gallery-heading"
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={release}
      onTouchStart={hold}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4 lg:mb-10">
          <h2 id="home-gallery-heading" className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Campus &amp; <span className="text-brand">Events</span>
          </h2>
          <div className="flex shrink-0 gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={ARROW}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next photo" className={ARROW}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PHOTOS.map((p) => (
            <li key={p.src} className="relative aspect-[4/3] w-[86%] shrink-0 snap-start overflow-hidden rounded-2xl bg-slate-100 sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
              <Image
                src={p.src}
                alt={`${p.title}, ${p.place}`}
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-navy/90 px-5 py-3">
                <p className="truncate font-semibold text-white">{p.title}</p>
                <p className="text-sm text-blue-100">{p.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
