import type { ReactNode } from "react";

/** Wraps children in the site's max-width container when `contained` is set. */
export default function SectionContainer({ contained, children }: { contained: boolean; children: ReactNode }) {
  return contained ? <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div> : <>{children}</>;
}
