import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import CtaButtons from "@/components/course-page/parts/CtaButtons";
import { Heading, Rich } from "@/components/ui/Rich";
import type { CourseHero } from "@/types/course-page";

/**
 * Category hero: text on the left, a photo with a slanted orange edge on the
 * right (below the text on phones). The hero's features show further down.
 */
export default function HubHero({
  hero,
  image,
  sourceName,
  topLevel = false,
}: {
  hero: CourseHero;
  image: { src: string; alt: string };
  sourceName: string;
  /** The page sits right under Home (the All Courses page), so no Courses crumb. */
  topLevel?: boolean;
}) {
  return (
    <section id="hero" aria-labelledby="course-hero-heading" className="relative overflow-hidden bg-white">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pb-10 pt-6 lg:flex lg:min-h-[34rem] lg:w-[52%] lg:flex-col lg:pb-16 lg:pr-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
              <li className="flex items-center gap-1.5">
                <Home className="h-4 w-4" aria-hidden="true" />
                <Link href="/" className="transition-colors hover:text-brand">
                  Home
                </Link>
              </li>
              {!topLevel && (
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  <Link href="/courses" className="transition-colors hover:text-brand">
                    Courses
                  </Link>
                </li>
              )}
              <li className="flex items-center gap-1.5">
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                <span aria-current="page" className="font-semibold text-slate-800">
                  {hero.breadcrumb}
                </span>
              </li>
            </ol>
          </nav>

          <h1
            id="course-hero-heading"
            className="mt-8 text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:mt-auto lg:pt-8 xl:text-5xl xl:leading-tight"
          >
            <Heading text={hero.h1} />
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            <Rich text={hero.subtitle} />
          </p>

          <CtaButtons
            actions={hero.ctas}
            source={`${sourceName} - Hero Section`}
            tone="brand"
            center={false}
            className="mt-7 [&_.shadow-md]:shadow-none"
          />

          {hero.note && (
            <p className="mt-6 text-sm text-slate-700">
              {hero.note.text}{" "}
              <Link
                href={hero.note.link.href}
                className="font-semibold text-navy underline decoration-brand decoration-2 underline-offset-4 hover:text-brand"
              >
                {hero.note.link.label}
              </Link>
              .
            </p>
          )}
          <div aria-hidden="true" className="hidden lg:mb-auto lg:block" />
        </div>
      </div>

      <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[48%]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brand [clip-path:polygon(0_0,100%_2rem,100%_3rem,0_1rem)] lg:[clip-path:polygon(9rem_0,10rem_0,1rem_100%,0_100%)]"
        />
        <div className="absolute inset-0 [clip-path:polygon(0_0.5rem,100%_2.5rem,100%_100%,0_100%)] lg:[clip-path:polygon(9.9rem_0,100%_0,100%_100%,0.9rem_100%)]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
