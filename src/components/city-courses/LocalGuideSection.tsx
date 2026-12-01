import React from "react";
import Link from "next/link";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import CampusVisitButton from "@/app/mira-road-campus/CampusVisitButton";
import { WHATSAPP } from "@/components/course-page/parts/CtaButtons";
import { BUSINESS_INFO } from "@/lib/seo-config";
import { CAMPUS_ADDRESS, PHONE_DISPLAY, openingHours } from "@/lib/campus-info";
import type { GuideBlock, GuideProgramme, LocalGuide } from "@/data/cities/local-guides";

/** Renders **bold** and [text](/path) inside guide copy. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-slate-900">{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Link key={i} href={link[2]} className="font-semibold text-indigo-700 underline-offset-2 hover:underline">
              {link[1]}
            </Link>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}

const TABLE_WRAP = "mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm";
const TH = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600";
const TD = "px-4 py-3 align-top text-sm text-slate-700";

function ProgrammeTable({ programmes }: { programmes: GuideProgramme[] }) {
  return (
    <div className={TABLE_WRAP}>
      <table className="w-full min-w-[34rem] border-collapse">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className={TH}>Programme</th>
            <th scope="col" className={TH}>Length</th>
            <th scope="col" className={TH}>Best for</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {programmes.map((p) => (
            <tr key={p.url}>
              <td className={TD}>
                <Link href={p.url} className="font-semibold text-indigo-700 underline-offset-2 hover:underline">
                  {p.name}
                </Link>
              </td>
              <td className={`${TD} whitespace-nowrap`}>{p.hours} hours</td>
              <td className={TD}>{p.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const MODE_ROWS: [string, string, string][] = [
  ["Fee", "Same, inclusive of GST", "Same, inclusive of GST"],
  ["Syllabus, hours, certificates", "Same", "Same"],
  ["Batch", "Up to 20 students in the room", "The same batch, joined live"],
  ["Trainer contact", "In the room", "Live, in real time, not recorded videos"],
  ["Travel", "To Mira Road station (E)", "None"],
  ["Best if you…", "live on the Western Line or learn better face to face", "live off the Western Line or work long hours"],
];

function ModesTable() {
  return (
    <div className={TABLE_WRAP}>
      <table className="w-full min-w-[34rem] border-collapse">
        <thead className="bg-slate-50">
          <tr>
            <td className={TH} />
            <th scope="col" className={TH}>Classroom (Mira Road)</th>
            <th scope="col" className={TH}>Live online</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {MODE_ROWS.map(([label, classroom, online]) => (
            <tr key={label}>
              <th scope="row" className={`${TD} text-left font-semibold text-slate-900`}>{label}</th>
              <td className={TD}>{classroom}</td>
              <td className={TD}>{online}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CampusBlock({ map, source }: { map?: boolean; source: string }) {
  return (
    <div className="mt-6 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-2">
      <div className="space-y-4 text-sm text-slate-700">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
          <div>
            <p className="font-semibold text-slate-900">CDPL campus, Mira Road East</p>
            <address className="not-italic">{CAMPUS_ADDRESS}</address>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
          <ul>
            {openingHours().map(({ days, time }) => (
              <li key={days}>
                <span className="font-semibold text-slate-900">{days}:</span> {time}
              </li>
            ))}
          </ul>
        </div>
        <p className="flex gap-3">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
          <a href={`tel:${BUSINESS_INFO.phone}`} className="font-semibold text-indigo-700 hover:underline">
            {PHONE_DISPLAY}
          </a>
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <CampusVisitButton source={source} />
          <a
            href={BUSINESS_INFO.maps.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get directions
          </a>
        </div>
      </div>
      {map && (
        <iframe
          src={BUSINESS_INFO.maps.embed}
          title="Map of the CDPL campus opposite Mira Road station (East)"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-64 w-full rounded-xl border-0 lg:h-full lg:min-h-64"
        />
      )}
    </div>
  );
}

function Block({ block, programmes, source }: { block: GuideBlock; programmes: GuideProgramme[]; source: string }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="mt-4 text-base leading-7 text-slate-700">
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-slate-700 marker:text-indigo-500">
          {block.items.map((item) => (
            <li key={item}>
              <Inline text={item} />
            </li>
          ))}
        </ul>
      );
    case "programmes":
      return <ProgrammeTable programmes={programmes} />;
    case "modes":
      return <ModesTable />;
    case "campus":
      return <CampusBlock map={block.map} source={source} />;
  }
}

function formatReviewed(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function LocalGuideIntro({ guide }: { guide: LocalGuide }) {
  const nav = guide.sections.filter((s) => s.nav);
  return (
    <section aria-labelledby="key-facts" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 shadow-sm">
          <h2 id="key-facts" className="text-lg font-bold text-slate-900">{guide.name}: key facts</h2>
          <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {guide.facts.map((f) => (
              <div key={f.label} className="text-sm">
                <dt className="font-semibold text-slate-900">{f.label}</dt>
                <dd className="text-slate-700">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-slate-500">
            Course details last reviewed on <time dateTime={guide.reviewed}>{formatReviewed(guide.reviewed)}</time>.
          </p>
        </div>

        <nav aria-label="On this page" className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">On this page</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {[...nav.map((s) => ({ id: s.id, label: s.nav as string })), { id: "faq", label: "FAQ" }].map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function LocalGuideBody({
  guide,
  programmes,
  source,
}: {
  guide: LocalGuide;
  programmes: GuideProgramme[];
  source: string;
}) {
  return (
    <div className="bg-white">
      {guide.sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <h2 id={`${section.id}-title`} className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {section.title}
            </h2>
            {section.blocks.map((block, i) => (
              <Block key={i} block={block} programmes={programmes} source={source} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function LocalGuideClosing({ guide, source }: { guide: LocalGuide; source: string }) {
  return (
    <section aria-labelledby="guide-closing" className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-md">
          <h2 id="guide-closing" className="text-2xl font-bold">{guide.closing.title}</h2>
          <p className="mt-2 text-white/90">{guide.closing.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CampusVisitButton source={source} variant="onBrand" />
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              WhatsApp us
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Phone-width bar: call, WhatsApp and campus visit. Sticky, so it stops above the footer. */
export function LocalGuideMobileBar({ source }: { source: string }) {
  const button =
    "inline-flex items-center justify-center gap-1.5 rounded-xl px-2 py-3 text-sm font-semibold transition";
  return (
    <div className="sticky bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a href={`tel:${BUSINESS_INFO.phone}`} className={`${button} border border-slate-300 bg-white text-slate-800`}>
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          Call
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} bg-emerald-600 text-white`}
        >
          <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
          WhatsApp
        </a>
        <CampusVisitButton source={source} label="Visit" />
      </div>
    </div>
  );
}

