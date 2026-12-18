"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Mouse } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import { SPACE } from "./parts/Section";
import { TOOL_LOGOS } from "./parts/toolLogos";
import type { CourseCurriculum } from "@/types/course-page";

type Track = CourseCurriculum["modules"][number];

const TOOLS: [string, string][] = [
  ["power bi", "Power BI"],
  ["tableau", "Tableau"],
  ["mysql", "MySQL"],
  ["excel", "Excel"],
  ["python", "Python"],
];

function toolOf(title: string) {
  const t = title.toLowerCase();
  const hit = TOOLS.find(([key]) => t.includes(key));
  return hit ? { name: hit[1], logo: TOOL_LOGOS[hit[0]] } : undefined;
}

// Matches lg:top-36: clears the header and the fixed section nav.
const STICKY_TOP = 144;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Track explorer for a curriculum with `variant: "tracks"`. Every panel stays
 * in the HTML, stacked in one grid cell.
 * Desktop: the explorer pins while the page scrolls through it; scroll
 * position picks the track and fills the progress line.
 * Mobile: swipeable tabs. Panels share the tallest panel's height.
 */
export default function CourseCurriculumTracks({ id, modules }: { id: string; modules: Track[] }) {
  const n = modules.length;
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const [outerHeight, setOuterHeight] = useState<number>();
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrolly = desktop && n > 1;

  const tools = modules.map((m) => toolOf(m.title));
  const labels = modules.map((m, i) => {
    const t = tools[i]?.name;
    return t && tools.filter((x) => x?.name === t).length === 1 ? t : m.title;
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Desktop: the wrapper is the pinned stage plus one scroll step per track.
  useEffect(() => {
    if (!scrolly || !stage.current) {
      setOuterHeight(undefined);
      return;
    }
    const el = stage.current;
    const update = () => setOuterHeight(el.offsetHeight + (n - 1) * Math.round(window.innerHeight * 0.45));
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [scrolly, n]);

  useEffect(() => {
    if (!scrolly) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const o = outer.current;
        const s = stage.current;
        if (!o || !s) return;
        const range = o.offsetHeight - s.offsetHeight;
        if (range <= 0) return;
        const p = clamp((STICKY_TOP - o.getBoundingClientRect().top) / range);
        setProgress(p);
        setActive(Math.min(n - 1, Math.floor(p * n)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [scrolly, n, outerHeight]);

  const select = (i: number, focus = false) => {
    if (scrolly && outer.current && stage.current) {
      const range = outer.current.offsetHeight - stage.current.offsetHeight;
      const p = i === 0 ? 0 : (i + 0.5) / n;
      const y = window.scrollY + outer.current.getBoundingClientRect().top - STICKY_TOP + p * range;
      window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      setActive(i);
      tabs.current[i]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    }
    if (focus) tabs.current[i]?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select((keys[e.key] + n) % n, true);
  };

  // Line reaches a track's marker at the middle of that track's scroll step.
  const fill = scrolly ? clamp((progress * n - 0.5) / (n - 1)) : n > 1 ? active / (n - 1) : 0;

  return (
    <div ref={outer} className={SPACE.body} style={scrolly && outerHeight ? { height: outerHeight } : undefined}>
      <div
        ref={stage}
        className="scroll-mt-36 lg:sticky lg:top-36 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6"
      >
        <div className="lg:col-span-4">
          <div
            role="tablist"
            aria-label="Curriculum tracks"
            onKeyDown={onKey}
            className="relative -mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            <span aria-hidden="true" className="absolute bottom-9 left-[35px] top-9 hidden w-0.5 rounded-full bg-slate-200 lg:block" />
            <span
              aria-hidden="true"
              className={`absolute left-[35px] top-9 hidden w-0.5 rounded-full bg-gradient-to-b from-orange-300 to-brand lg:block ${
                scrolly ? "" : "transition-[height] duration-300 ease-out"
              }`}
              style={{ height: `calc((100% - 4.5rem) * ${fill})` }}
            />
            {modules.map((track, i) => {
              const on = i === active;
              const past = i < active;
              const tool = tools[i];
              return (
                <button
                  key={track.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`${id}-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  className={`group relative flex shrink-0 snap-start items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 ease-out lg:p-4 ${
                    on
                      ? "border-orange-200 bg-white shadow-md lg:translate-x-1.5"
                      : "border-slate-200 bg-white hover:border-orange-200 lg:border-transparent lg:bg-transparent lg:hover:bg-white"
                  }`}
                >
                  <span
                    className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white transition-all duration-200 lg:h-10 lg:w-10 ${
                      on
                        ? "scale-110 shadow-md shadow-orange-200 ring-2 ring-brand"
                        : past
                          ? "ring-2 ring-orange-200"
                          : "ring-1 ring-slate-200 group-hover:ring-orange-200"
                    }`}
                  >
                    {tool?.logo ? (
                      <Image
                        src={tool.logo}
                        alt=""
                        width={22}
                        height={22}
                        className={`h-4 w-4 object-contain transition-all duration-200 lg:h-5 lg:w-5 ${
                          on || past ? "" : "opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0"
                        }`}
                      />
                    ) : (
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                          on ? "bg-brand" : past ? "bg-orange-300" : "bg-slate-300 group-hover:bg-orange-300"
                        }`}
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block max-w-[13rem] truncate text-label text-slate-900 lg:hidden">{labels[i]}</span>
                    <span
                      className={`hidden text-title-sm transition-colors lg:block ${on ? "text-slate-900" : "text-slate-600 group-hover:text-slate-900"}`}
                    >
                      {track.title}
                    </span>
                    {track.submodules && (
                      <span className="mt-0.5 hidden text-caption text-slate-500 lg:block">{track.submodules.length} modules</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {scrolly && (
            <p
              aria-hidden="true"
              className={`mt-5 hidden items-center gap-2 pl-4 text-caption font-semibold uppercase tracking-wider text-slate-400 transition-opacity duration-300 lg:flex ${
                progress > 0.97 ? "opacity-0" : "opacity-100"
              }`}
            >
              <Mouse className="h-4 w-4" />
              Scroll to explore
              <ChevronDown className="h-4 w-4 animate-bounce text-brand" />
            </p>
          )}
        </div>

        <div className="mt-3 grid lg:col-span-8 lg:mt-0">
          {modules.map((track, i) => (
            <TrackPanel
              key={track.title}
              id={id}
              track={track}
              index={i}
              on={i === active}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TrackPanel({
  id,
  track,
  index: i,
  on,
}: {
  id: string;
  track: Track;
  index: number;
  on: boolean;
}) {
  const tool = toolOf(track.title);

  return (
    <section
      role="tabpanel"
      id={`${id}-panel-${i}`}
      aria-labelledby={`${id}-tab-${i}`}
      aria-hidden={!on}
      className={`col-start-1 row-start-1 flex flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-[opacity,transform,visibility] duration-200 ease-out sm:p-7 ${
        on ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-2 opacity-0"
      }`}
    >
      <header className="flex items-center gap-4">
        {tool?.logo && (
          <span
            className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-slate-50 ring-1 ring-slate-100 ${
              on ? "animate-[cdpl-track-pop_0.35s_cubic-bezier(0.34,1.56,0.64,1)_both]" : ""
            }`}
          >
            <Image src={tool.logo} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
          </span>
        )}
        <h3 className="min-w-0 text-title text-slate-900 sm:text-xl">{track.title}</h3>
      </header>

      {track.summary && (
        <p className="mt-4 text-body-sm text-slate-600">
          <Rich text={track.summary} />
        </p>
      )}

      {track.submodules && track.submodules.length > 0 && (
        <ol className="mt-5 grid gap-2 sm:grid-cols-2">
          {track.submodules.map((mod, j) => (
            <li
              key={mod.title}
              style={{ animationDelay: `${40 + j * 20}ms` }}
              className={`flex items-center rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-2.5 transition-colors duration-200 hover:border-orange-200 hover:bg-orange-50/50 ${
                on ? "animate-[cdpl-track-rise_0.28s_cubic-bezier(0.16,1,0.3,1)_both]" : ""
              }`}
            >
              <h4 className="text-label text-slate-900">{mod.title}</h4>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
