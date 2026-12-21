"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ARROW =
  "grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-navy text-white transition disabled:cursor-default disabled:opacity-30 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-200";

/** Arrows and dots for a horizontally scrolling list whose children are the slides. */
export default function CarouselControls({
  trackId,
  labels,
  className = "",
}: {
  trackId: string;
  /** One name per slide, read out for its dot. */
  labels: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const last = labels.length - 1;

  useEffect(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const update = () => {
      const [a, b] = track.children as unknown as HTMLElement[];
      const step = b ? b.offsetLeft - a.offsetLeft : 0;
      if (step > 0) setIndex(Math.min(last, Math.max(0, Math.round(track.scrollLeft / step))));
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    return () => track.removeEventListener("scroll", update);
  }, [trackId, last]);

  const go = (i: number) => {
    const track = document.getElementById(trackId);
    const first = track?.children[0] as HTMLElement | undefined;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !first || !slide) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className={ARROW}
          aria-label="Previous"
          disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center">
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-label={`Go to ${label}`}
              aria-current={i === index || undefined}
              onClick={() => go(i)}
              className="grid h-8 cursor-pointer place-items-center px-1"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-brand" : "w-2 bg-[#bcd3f0]"}`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          className={ARROW}
          aria-label="Next"
          disabled={index === last}
          onClick={() => go(index + 1)}
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {index + 1} / {labels.length}
      </p>
    </div>
  );
}
