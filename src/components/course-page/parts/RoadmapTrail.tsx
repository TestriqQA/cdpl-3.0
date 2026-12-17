"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Flag } from "lucide-react";

type Geometry = { top: number; length: number; centres: number[] };

/**
 * Vertical roadmap: steps zig-zag either side of a centre line on desktop and
 * sit right of a left-hand line on phones. As the page scrolls, an orange
 * line draws down the track; each milestone lights up when the line reaches
 * it and its card slides in. Before hydration everything shows.
 */
export default function RoadmapTrail({ steps, className = "" }: { steps: { key: string; card: ReactNode }[]; className?: string }) {
  const list = useRef<HTMLOListElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const [geo, setGeo] = useState<Geometry>({ top: 0, length: 0, centres: [] });
  const [pen, setPen] = useState<number | null>(null);
  const n = steps.length;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const o = list.current;
        if (!o) return;
        const r = o.getBoundingClientRect();
        const centres = nodes.current.map((el) => (el ? el.getBoundingClientRect().top + el.offsetHeight / 2 - r.top : 0));
        setGeo({ top: centres[0] ?? 0, length: (centres[n - 1] ?? 0) - (centres[0] ?? 0), centres });
        setPen(window.innerHeight * 0.62 - r.top);
      });
    };
    update();
    const ro = new ResizeObserver(update);
    if (list.current) ro.observe(list.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [n]);

  const fill = pen === null ? geo.length : Math.min(geo.length, Math.max(0, pen - geo.top));
  const reached = (i: number) => pen === null || pen >= (geo.centres[i] ?? 0) - 4;
  const moving = pen !== null && fill > 0 && fill < geo.length;

  return (
    <ol ref={list} className={`relative mx-auto max-w-5xl ${className}`}>
      <span
        aria-hidden="true"
        className="absolute left-5 w-0.5 -translate-x-1/2 rounded-full bg-slate-200 lg:left-1/2"
        style={{ top: geo.top, height: geo.length }}
      />
      <span
        aria-hidden="true"
        className="absolute left-5 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-orange-300 to-brand lg:left-1/2"
        style={{ top: geo.top, height: fill }}
      />
      <span
        aria-hidden="true"
        className={`absolute left-5 z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_6px_rgba(255,140,0,0.18),0_0_18px_rgba(255,140,0,0.65)] transition-opacity duration-200 lg:left-1/2 ${
          moving ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: geo.top + fill }}
      />

      {steps.map((s, i) => {
        const on = reached(i);
        const last = i === n - 1;
        const right = i % 2 === 1;
        return (
          <li key={s.key} className={`relative pl-14 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pl-0 ${i > 0 ? "mt-8 lg:-mt-6" : ""}`}>
            <span
              ref={(el) => {
                nodes.current[i] = el;
              }}
              aria-hidden="true"
              className={`absolute left-0 top-5 z-10 grid h-10 w-10 place-items-center rounded-full text-sm font-bold transition-all duration-300 ease-out lg:left-1/2 lg:-translate-x-1/2 ${
                on
                  ? last
                    ? "scale-110 bg-slate-900 text-white ring-4 ring-slate-200"
                    : "scale-110 bg-brand text-white ring-4 ring-orange-100"
                  : "bg-white text-slate-400 ring-2 ring-slate-200"
              }`}
            >
              {on && pen !== null && (
                <span className="absolute inset-0 rounded-full bg-brand/40 animate-[ping_0.8s_cubic-bezier(0,0,0.2,1)_1_both]" />
              )}
              {last ? <Flag className="relative h-4 w-4" /> : <span className="relative">{i + 1}</span>}
            </span>
            <div
              className={`transition-all duration-500 ease-out ${right ? "lg:col-start-2" : "lg:col-start-1"} ${
                on ? "translate-x-0 opacity-100" : `opacity-0 translate-x-6 ${right ? "" : "lg:-translate-x-6"}`
              }`}
            >
              {s.card}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
