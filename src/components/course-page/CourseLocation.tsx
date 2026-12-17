import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Navigation, TrainFront, type LucideIcon } from "lucide-react";
import { Rich } from "@/components/ui/Rich";
import { CAMPUS_ADDRESS, openingHours } from "@/lib/campus-info";
import { BUSINESS_INFO } from "@/lib/seo-config";
import { buttonClass } from "./parts/CtaButtons";
import { CARD, CourseSection, IconTile, SPACE, SectionHeader } from "./parts/Section";
import { tileColour } from "./parts/icons";
import type { CourseLocation as Location } from "@/types/course-page";
import type { SectionProps } from "./types";

/** Mira Road campus address beside its map. Address, hours and map come from BUSINESS_INFO. */
export default function CourseLocation({ id, tone, data }: SectionProps<Location>) {
  const open = openingHours().filter((h) => h.time !== "Closed");
  const rows: { Icon: LucideIcon; title: string; body: ReactNode }[] = [
    { Icon: MapPin, title: "Address", body: <address className="not-italic">{CAMPUS_ADDRESS}</address> },
    { Icon: Clock, title: "Opening hours", body: open.map((h) => <p key={h.days}>{h.days}: {h.time}</p>) },
    { Icon: TrainFront, title: "By train", body: <p><Rich text={data.byTrain} /></p> },
  ];

  return (
    <CourseSection id={id} tone={tone}>
      <SectionHeader id={id} eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} />
      <div className={`${SPACE.body} ${CARD} grid overflow-hidden lg:grid-cols-2`}>
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <ul className="space-y-6">
            {rows.map(({ Icon, title, body }, i) => (
              <li key={title} className="flex items-start gap-4">
                <IconTile className={tileColour(i)}>
                  <Icon className="h-5 w-5" />
                </IconTile>
                <div>
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <div className="mt-1 text-[15px] leading-relaxed text-slate-600">{body}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={BUSINESS_INFO.maps.directions} target="_blank" rel="noopener noreferrer" className={buttonClass("neutral")}>
              <Navigation className="h-5 w-5 shrink-0" aria-hidden="true" />
              Get Directions
            </a>
            <Link href="/mira-road-campus" className={buttonClass("neutral", false)}>
              See the Campus
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <iframe
          title="CDPL Mira Road campus on Google Maps"
          src={BUSINESS_INFO.maps.embed}
          className="h-72 w-full border-0 lg:h-full lg:min-h-[26rem]"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </CourseSection>
  );
}
