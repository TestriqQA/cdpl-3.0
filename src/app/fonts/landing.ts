import localFont from "next/font/local";

// Google's own files, self-hosted: next/font/google fetches them during every
// build and fails it when Google answers with /l/font?kit= URLs (next.js#99114).
// The -ext files hold the ₹ sign and load only when a page uses it.
const display = localFont({
  src: "./plus-jakarta-sans-latin.woff2",
  weight: "600 800",
  variable: "--font-lp-display",
  display: "swap",
});

const displayExt = localFont({
  src: "./plus-jakarta-sans-latin-ext.woff2",
  weight: "600 800",
  variable: "--font-lp-display-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const body = localFont({
  src: "./inter-latin.woff2",
  weight: "400 700",
  variable: "--font-lp-body",
  display: "swap",
});

const bodyExt = localFont({
  src: "./inter-latin-ext.woff2",
  weight: "400 700",
  variable: "--font-lp-body-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

/** Font variables of the /lp and /workshop pages, read by landing.module.css. */
export const landingFonts = [display, displayExt, body, bodyExt].map((f) => f.variable).join(" ");
