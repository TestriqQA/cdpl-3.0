"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";

type Tab = { key: string; label: string; count: number; icon: ReactNode; panel: ReactNode };

const onHashChange = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/**
 * Subject tabs for the All Courses page. Every panel is in the HTML; the open
 * one is kept in the URL hash, so Back from a course page returns to it.
 */
export default function CourseTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const hash = useSyncExternalStore(onHashChange, () => window.location.hash.slice(1), () => "");
  const [picked, setPicked] = useState<string>();
  const wanted = picked ?? hash;
  const active = tabs.some((t) => t.key === wanted) ? wanted : tabs[0].key;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const open = (key: string) => {
    setPicked(key);
    window.history.replaceState(null, "", `#${key}`);
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = (next + tabs.length) % tabs.length;
    open(tabs[to].key);
    buttons.current[to]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label={label} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {tabs.map(({ key, label: name, count, icon }, i) => {
          const selected = key === active;
          return (
            <button
              key={key}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${key}`}
              aria-selected={selected}
              aria-controls={`panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => open(key)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`flex flex-col items-start gap-3 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                selected ? "border-white bg-white text-navy" : "border-white/20 bg-white/5 text-white hover:bg-white/15"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid h-10 w-10 place-items-center rounded-xl text-white transition-colors ${selected ? "bg-brand" : "bg-white/15"}`}
              >
                {icon}
              </span>
              <span>
                <span className="block text-sm font-bold leading-snug sm:text-base">{name}</span>
                <span className={`mt-0.5 block text-sm ${selected ? "text-slate-600" : "text-blue-100"}`}>
                  {count} {count === 1 ? "course" : "courses"}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {tabs.map(({ key, panel }) => (
        <div key={key} role="tabpanel" id={`panel-${key}`} aria-labelledby={`tab-${key}`} hidden={key !== active} className="mt-8">
          {panel}
        </div>
      ))}
    </>
  );
}
