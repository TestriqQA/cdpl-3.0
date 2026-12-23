"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Flag } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import type { CourseRoute } from "@/data/hubs/all-courses";

/**
 * Pick a goal, see the courses to take in order. Every route is in the HTML;
 * on wide screens they share one grid cell, so the board keeps its height.
 * The drawing animation is .cdpl-route in globals.css.
 */
export default function CourseFinder({ routes, help }: { routes: CourseRoute[]; help: ReactNode }) {
  const [active, setActive] = useState(0);
  // Set only once scripts run, so the board is never left blank without them.
  const [waiting, setWaiting] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const tapped = useRef(false);

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setWaiting(!entry.isIntersecting);
        if (entry.isIntersecting) io.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => {
    setActive(i);
    // On phones the board sits under the list: bring its first course into view.
    // Not for arrow keys, which would scroll the focused line away.
    const scroll = tapped.current && !window.matchMedia("(min-width: 1024px)").matches;
    tapped.current = false;
    if (!scroll) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() =>
      board.current
        ?.querySelector("[data-active=true] li")
        ?.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" }),
    );
  };

  const { stops } = routes[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[23rem_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:gap-0">
      <fieldset className="lg:pt-8">
        <legend className="sr-only">Which one sounds like you?</legend>
        <div className="space-y-2">
          {routes.map(({ goal }, i) => (
            <label
              key={goal}
              onPointerDown={() => {
                tapped.current = true;
              }}
              onKeyDown={() => {
                tapped.current = false;
              }}
              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-base font-bold leading-snug transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-navy lg:min-h-16 lg:text-lg ${
                i === active
                  ? "bg-navy text-white lg:rounded-r-none lg:pr-6"
                  : "bg-[#eff5fc] text-navy hover:bg-[#dbe8f8] lg:mr-6"
              }`}
            >
              <input
                type="radio"
                name="course-goal"
                className="sr-only"
                checked={i === active}
                onChange={() => pick(i)}
              />
              <span
                aria-hidden="true"
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200 ${
                  i === active ? "border-brand bg-brand text-navy" : "border-navy/30 bg-white text-transparent"
                }`}
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              {goal}
            </label>
          ))}
        </div>
      </fieldset>

      <p className="sr-only" role="status">
        {`Your route: ${stops.map((s) => s.title).join(", then ")}.`}
      </p>

      <div ref={board} className="grid rounded-3xl bg-navy p-5 text-white sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:p-10">
        {routes.map((route, i) => (
          <Route key={route.goal} route={route} active={i === active} waiting={waiting} />
        ))}
      </div>

      <div className="lg:col-start-1 lg:row-start-2 lg:pb-8 lg:pr-6 lg:pt-6">{help}</div>
    </div>
  );
}

function Route({ route, active, waiting }: { route: CourseRoute; active: boolean; waiting: boolean }) {
  const { stops, stages = [], finish } = route;
  const hours = stops.reduce((sum, s) => sum + s.hours, 0);

  return (
    <div
      data-active={active}
      data-waiting={waiting}
      className={`cdpl-route col-start-1 row-start-1 flex min-w-0 flex-col ${active ? "" : "max-lg:hidden lg:invisible"}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Your route</h3>
        <p className="text-base text-blue-100">
          {stops.length === 1 ? "1 course" : `${stops.length} courses`}, <strong className="text-white">{hours} hours</strong>
        </p>
      </div>

      <div className="relative mt-6 flex grow flex-col">
        <span
          aria-hidden="true"
          className="cdpl-route-line absolute bottom-6 left-[1.125rem] top-6 w-1 rounded-full bg-brand sm:left-[1.375rem]"
        />

        <ol className="space-y-5">
          {stops.map((stop, i) => (
            <li
              key={stop.href}
              style={{ "--step": i } as CSSProperties}
              className="relative scroll-mb-6 scroll-mt-24 pl-14 sm:pl-[4.5rem]"
            >
              <span
                aria-hidden="true"
                className="cdpl-route-dot absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full border-4 border-navy bg-brand text-base font-extrabold text-navy sm:h-12 sm:w-12 sm:text-lg"
              >
                {i + 1}
              </span>
              <div className="cdpl-route-card group relative rounded-2xl bg-white p-5 text-slate-700 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-600">
                      {i === 0 ? "Start here" : "Then"} · {stop.level}
                    </p>
                    <h4 className="mt-1 text-lg font-bold leading-snug text-navy sm:text-xl">
                      <Link
                        href={stop.href}
                        className="underline decoration-brand decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand"
                      >
                        {stop.title}
                      </Link>
                    </h4>
                  </div>
                  <p className="flex shrink-0 items-baseline gap-1.5 leading-none text-navy sm:block sm:text-right">
                    <span className="block text-3xl font-extrabold tracking-tight sm:text-4xl">{stop.hours}</span>
                    <span className="text-sm font-semibold text-slate-600 sm:mt-1 sm:block">hours</span>
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed sm:text-base [&_a]:relative [&_a]:z-10">
                  <Rich text={stop.why} />
                </p>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <ul aria-label="What you learn" className="flex flex-wrap gap-1.5">
                    {stop.learn.map((skill) => (
                      <li key={skill} className="rounded-md bg-[#e1ecfa] px-2.5 py-1 text-sm font-medium text-navy">
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <ArrowRight
                    aria-hidden="true"
                    className="mb-1 hidden h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-x-1 sm:block"
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>

        {stages.length > 0 && (
          <ol aria-label="Inside the course" className="mt-6 space-y-4">
            {stages.map(({ title, text }, i) => (
              <li
                key={title}
                style={{ "--step": stops.length + i } as CSSProperties}
                className="relative pl-14 sm:pl-[4.5rem]"
              >
                <span
                  aria-hidden="true"
                  className="cdpl-route-dot absolute left-2.5 top-0.5 h-5 w-5 rounded-full border-4 border-brand bg-navy sm:left-3.5"
                />
                <div className="cdpl-route-card">
                  <p className="font-bold leading-snug">{title}</p>
                  <p className="text-sm leading-relaxed text-blue-100">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        )}

        <div
          style={{ "--step": stops.length + stages.length } as CSSProperties}
          className="relative mt-auto min-h-12 pl-14 pt-6 sm:pl-[4.5rem]"
        >
          <span
            aria-hidden="true"
            className="cdpl-route-dot absolute bottom-0 left-0 grid h-10 w-10 place-items-center rounded-xl border-4 border-navy bg-white text-navy sm:h-12 sm:w-12"
          >
            <Flag className="h-5 w-5" />
          </span>
          <div className="cdpl-route-card">
            <p className="text-sm font-semibold text-blue-100">{finish.label}</p>
            <p className="mt-1 text-base font-bold leading-snug sm:text-lg [&_a]:text-white">
              <Rich text={finish.text} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
