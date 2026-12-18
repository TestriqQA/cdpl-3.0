# CDPL Design System

**Version 1.3 · 10 Dec 2026 · Scope:** course pages, category hubs and any new marketing page.
**Visual reference:** [`ui-standards.html`](ui-standards.html) (open in a browser).
**Source of truth for values:**
- `src/styles/tokens.css`: brand colours, type roles, site font. Change a value there and it changes everywhere.
- `src/components/course-page/parts/`: layout recipes (section spacing, card, buttons, icon tiles).

The structure follows how established systems document themselves:
- foundations, then components, then patterns, content and governance (Material 3, IBM Carbon);
- semantic token names over raw values (Atlassian, GitHub Primer);
- principles first, and do/don't pairs (Shopify Polaris);
- a status label on every rule.

| Status | Meaning |
|---|---|
| **Stable** | In the code today. Follow it. |
| **Proposed** | Recommended change, not yet in the code. Needs sign-off before use. |
| **Deprecated** | Still in the code somewhere. Don't use it in new work. |

---

## 1. Principles

1. **Clear before clever.** A student decides in seconds whether a course fits. Each section has one heading, one idea and one next step.
2. **Proof over promise.**
   - Figures, ratings, logos and reviews come from real data (`{rating}`, `{reviews}`, `{studentsPlaced}`, Google reviews).
   - Never invent numbers, testimonials or urgency.
3. **Orange is a signal.** Orange marks the brand and the one action to take next. Everything else is calm slate on white.
4. **One rhythm everywhere.** Spacing, radius and type come from shared tokens, so every page feels like the same institute.
5. **Phone first.** Most visitors arrive on a phone. Layouts start at one column, tap targets are large, and calling or WhatsApp is always close.

---

## 2. Foundations

### 2.1 Colour

#### Brand palette

| Token | Value | Contrast on white | Status | Use |
|---|---|---|---|---|
| `brand` | `#ff8c00` | 2.33 | Stable | Fills: primary buttons, milestones, accents in headings of 30px and up, small decorative marks |
| `brand-subtle` → `orange-50` | `#fff7ed` | 1.06 | Stable | Chip and small-tile backgrounds |
| `brand-ring` → `orange-100` | `#ffedd4` | 1.15 | Stable | Chip rings, milestone halo |
| `brand-border` → `orange-200` | `#ffd6a7` | 1.36 | Stable | Hover borders, focus ring, button glow |
| `brand-text` → `orange-700` | `#ca3500` | 5.23 ✓ | Stable | Small orange text on light backgrounds |
| `brand-ink` | `#b35900` | 4.83 ✓ | Token stable · use **Proposed** | On-hue dark orange for small text and links. Defined in `tokens.css`; switching buttons to it is the open brand decision (6). |

**Proportion: 60 · 30 · 10.**
- About 60% surfaces (white, `slate-50`).
- About 30% ink (slate text).
- 10% or less orange.

If a screen looks orange, it has too much.

#### Semantic colour roles

Use the role name when you talk about colour. Use the class when you write code.

| Role | Class | Hex | On white | Use |
|---|---|---|---|---|
| **fg.strong** | `text-slate-900` | `#0f172b` | 17.8 | Headings, titles, figures |
| **fg.default** | `text-slate-700` | `#314158` | 10.3 | List items, chip text, hero subtitle |
| **fg.body** | `text-slate-600` | `#45556c` | 7.6 | Paragraphs, card text, intros |
| **fg.muted** | `text-slate-500` | `#62748e` | 4.8 | Captions, labels, breadcrumb. Lightest text allowed. |
| **fg.decorative** | `text-slate-400` | `#90a1b9` | 2.6 | Bullets, decorative icons. Never text. |
| **fg.on-brand** | `text-white` | — | — | Text on orange or dark fills (see 7.2) |
| **bg.surface** | `bg-white` | `#ffffff` | — | Cards, white sections |
| **bg.muted** | `bg-slate-50` | `#f8fafc` | — | Alternate sections, table header |
| **bg.neutral** | `bg-slate-100` | `#f1f5f9` | — | Neutral tags |
| **bg.inverse** | `bg-slate-900` / `bg-slate-950` | `#0f172b` / `#020618` | — | Dark chips, step numbers, CTA base |
| **border.default** | `border-slate-200` | `#e2e8f0` | — | Cards, pills |
| **border.subtle** | `border-slate-100` | `#f1f5f9` | — | Dividers inside cards |
| **border.strong** | `border-slate-300` | `#cad5e2` | — | Secondary buttons, inputs |
| **border.hover** | `border-orange-200` | `#ffd6a7` | — | Card hover |
| **focus** | `ring-4 ring-orange-200` | — | — | Every focusable control |

#### Support palettes

**Icon tiles.** Cycled with `tileColour(i)`, never chosen by hand:

| Tile | Colours |
|---|---|
| 0 | `sky-50` / `sky-600` |
| 1 | `emerald-50` / `emerald-600` |
| 2 | `indigo-50` / `indigo-600` |
| 3 | `amber-50` / `amber-600` |
| 4 | `rose-50` / `rose-600` |
| 5 | `violet-50` / `violet-600` |

Each tile is the `-50` fill with the `-600` icon and a `ring-1` in `-100`.

**Status colours:**

| Status | Fill / text | Text on white | Use |
|---|---|---|---|
| success | `emerald-50` / `emerald-700` | 5.4 ✓ | Beginner, trending, ticks (`emerald-600`) |
| warning | `amber-50` / `amber-700` | 5.1 ✓ | Intermediate |
| danger | `rose-50` / `rose-700` | 6.1 ✓ | Advanced |

**Third-party colours:** WhatsApp fills use `emerald-700` (`#007a55`, 5.4 with white text). No brand hex values in classes.

#### Palette budget

Nine families for **new** components. Nothing enforces this: the other Tailwind families still work, because most existing pages use them. Don't convert an existing page in bulk; it changes how the page looks.

| Allowed | Use |
|---|---|
| `slate` | The only grey: text, borders, surfaces |
| `brand` / `orange` | Brand, actions, accents |
| `emerald` · `amber` · `rose` | Status, ticks, WhatsApp |
| `sky` · `indigo` · `violet` | Icon tiles only |

| In new work, instead of | Use |
|---|---|
| `gray` `neutral` `zinc` `stone` | `slate` (same step) |
| `red` `pink` | `rose` |
| `green` `teal` `lime` | `emerald` |
| `yellow` | `amber` |
| `blue` `cyan` | `sky` (link text: `text-sky-700`) |
| `purple` `fuchsia` | `violet` |
| `bg-[#…]` and other hex | The nearest token |

#### Surfaces and backgrounds

- Sections alternate `bg.surface` and `bg.muted` through `toneAt(i)` (`CoursePage`, `CategoryHubPage`). Don't hard-code a section background.
- The hero is white with two soft blurs: `sky-200/40` and `brand-200/40`.
- Only two places use a gradient: the CTA band (`from-orange-500 via-orange-500 to-amber-500`) and the featured stat tile (`from-orange-50 via-white to-white`).
- No gradient card headers, no gradient text, no coloured top strip on cards.

### 2.2 Typography

**Typeface (Stable):**
- The site renders in Arial. The `body` rule in `globals.css` beats `font-sans`.
- Don't add `font-sans` wrappers or inline `font-family`.

**Typeface (Proposed):** move the whole site to Inter, the variable font already in `src/app/fonts/`.
- It gives the brand a recognisable voice.
- It has tabular numbers and steady weights from 400 to 800.
- Measure performance before and after, because Inter is deliberately not preloaded today.

**Type roles.** Ten roles, each a utility class defined in `src/styles/tokens.css` (size, line height, weight, tracking; colour stays separate). Named after Material 3's scale.

| Role | Class | Size / line height (px) | Weight | Use |
|---|---|---|---|---|
| **display** | `text-display` | 30 · 36 · 48 / 1.25 | 800 | H1 |
| **headline** | `text-headline` | 30/36 · 36/40 | 700 | H2 |
| **title** | `text-title` | 18 / 1.375 | 700 | Card titles, block titles |
| **title-sm** | `text-title-sm` | 16 / 1.375 | 700 | Compact cards |
| **lead** | `text-lead` | 16 → 18 / 28 | 400 | Section intros, hero subtitle |
| **body** | `text-body` | 16 / 28 | 400 | Paragraphs |
| **body-sm** | `text-body-sm` | 14 / 1.625 | 400 | Card text, lists |
| **label** | `text-label` (or `text-sm font-semibold`) | 14 / 20 | 600 | Buttons, links, 14px mini titles |
| **caption** | `text-caption` (or `text-xs`) | 12 / 16 | 400 · 600 | Notes (400), chips (600), overlines (600, `uppercase tracking-wide`) |
| **figure** | `text-figure` · `text-figure-lg` | 30/36 · 48 → 60 | 800 | Stats; `-lg` for the featured stat |

Merged in 1.2: title-lg (20) and title-md into **title**; title-xs into **label**; label-sm, overline and caption into **caption**; figure-xl into **figure-lg**.

**Type rules:**
- **12px is the floor.** No `text-[10px]` or `text-[11px]`. No pixel sizes at all: snap to the scale.
- One display per page. One headline per section.
- Card titles use title, or title-sm for compact cards.
- **Weights (four):**
  - 400 for reading;
  - 600 for anything you can click, chips, tags and labels (`font-medium` is retired);
  - 700 for headings;
  - 800 only for display and figures.
- `tracking-tight` only on display, headline and figures. `tracking-wide` only on overlines.
- Line length: body text sits in `max-w-3xl` (about 75 characters) or narrower.
- Figures use `tabular-nums`, so counters don't jitter.

### 2.3 Spacing

A 4px base unit. Tokens are Tailwind steps: `1` is 4px, `2.5` is 10px.

| Token | Step | px | Use |
|---|---|---|---|
| `space.inline-xs` | 1.5 | 6 | Gaps between tags; icon and text inside a chip |
| `space.inline-sm` | 2.5 | 10 | Bullet and text; list items |
| `space.inline-md` | 3 | 12 | Icon tile and title; buttons in a row |
| `space.stack-xs` | 2 | 8 | Between list items (`space-y-2`) |
| `space.stack-sm` | 3 | 12 | Title to body |
| `space.stack-md` | 4 | 16 | Body to list; to a footnote (`SPACE.note`) |
| `space.stack-lg` | 5 | 20 | Divided footer inside a card |
| `space.stack-xl` | 10 | 40 | Header to body, body to block (`SPACE.body`, `SPACE.block`) |
| `space.inset-md` | 5 | 20 | Compact card padding |
| `space.inset-lg` | 6 | 24 | Card padding |
| `space.inset-xl` | 8 | 32 | Featured tile (sm and up) |
| `space.grid` | 4 → 5 | 16 → 20 | Card grid gap (`GRID_GAP`) |
| `space.section` | 8 → 12 → 16 | 32 → 48 → 64 | Section padding (`SPACE.section`) |
| `space.gutter` | 4 → 6 → 8 | 16 → 24 → 32 | Page side padding |

Spacing rules:
- Use `SPACE.*` and `GRID_GAP` between section parts. Never your own `mt-*`.
- Group with space before dividers: related items sit closer than unrelated ones (12 within a card, 40 between blocks).

### 2.4 Layout

| Token | Value | Use |
|---|---|---|
| `container` | `max-w-7xl` (1280) + gutters | Every section |
| `measure.narrow` | `max-w-3xl` (768) | Section header, hero paragraphs |
| `measure.default` | `max-w-4xl` (896) | Outro, text blocks, lists, tables |
| `measure.wide` | `max-w-5xl` (1024) | Narrow card grids |

- **Breakpoints:** `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280. Design at 375 first.

| Items | Columns |
|---|---|
| 1 | Centred, at a measure |
| 2 | `md:grid-cols-2` |
| 3 or 6 | `sm:grid-cols-2 lg:grid-cols-3` |
| 4 or 8 | `sm:grid-cols-2 xl:grid-cols-4` |
| Stats | `grid-cols-2` on phones (an odd last tile spans both), then by count |

- **Hero:** 12-column grid. Content `md:col-span-7 lg:col-span-8`, lead form `md:col-span-5 lg:col-span-4`. On phones the form sits under the H1.
- Card rows that must line up use `subgrid`.

### 2.5 Shape

| Token | Class | px | Use |
|---|---|---|---|
| `radius.xs` | `rounded-md` | 6 | Neutral and stack tags |
| `radius.sm` | `rounded-lg` | 8 | Small tiles (32–36px), dark duration chips, nested numbers |
| `radius.md` | `rounded-xl` | 12 | Buttons, icon tiles, step numbers, inputs, inner tiles |
| `radius.lg` | `rounded-2xl` | 16 | Cards, panels, dark-base tiles |
| `radius.xl` | `rounded-3xl` | 24 | CTA band, framed figures |
| `radius.full` | `rounded-full` | — | Pills, chips, dots, milestones, avatars, toggles |

**Nesting rule:** an inner element's radius is the outer radius minus the padding between them, or one step smaller. For example, a `rounded-2xl` card holds `rounded-xl` tiles.

**Borders:**
- 1px `border.default` on cards;
- `border.subtle` for dividers;
- chips use `ring-1`, not a border;
- the only dashed line is the roadmap path (2px `orange-300`).

### 2.6 Elevation

| Level | Class | Use |
|---|---|---|
| 0 | none | Inner tiles, chips, table rows |
| 1 | `shadow-sm` | Every resting card (part of `CARD`) |
| 2 | `shadow-md` | Hover on clickable cards; primary brand button (`shadow-orange-200`) |
| 3 | `shadow-lg` | CTA band, modals |

Elevation means "this sits above the page", never decoration. The old blue `shadow-brand` token has been removed.

### 2.7 Motion

| Token | Value | Use |
|---|---|---|
| `duration.fast` | 150ms (`transition`) | Colour changes on buttons and links |
| `duration.base` | 300ms (`duration-300`) | Cards, panels, toggles |
| `easing` | Tailwind default `cubic-bezier(.4,0,.2,1)` | Everything |
| `distance.lift` | `-translate-y-0.5` (2px) | Clickable cards on hover |
| `distance.nudge` | `translate-x-0.5` (links) / `translate-x-1` (buttons) | Arrows on hover |

- Motion confirms an action. It never decorates.
- Honour `motion-reduce` (marquees and smooth scroll already do).

### 2.8 Iconography

- Use [lucide](https://lucide.dev) only, plus `react-icons` for brand marks such as WhatsApp.
- Content files name icons from `ICONS` in `parts/icons.ts`.
- Icon sizes match the text:

| Context | Size |
|---|---|
| In a tile or button | 20 (`h-5`) |
| Beside `text-sm` | 16 (`h-4`) |
| Inside `text-xs` chips | 14 (`h-3.5`) |

- Icons inherit the colour of their tile or text. Neutral icons in pills are `slate-500`.
- Decorative icons get `aria-hidden="true"`. An icon that carries meaning on its own needs an `aria-label`.

---

## 3. Components

Every component below exists in code (**Stable**) unless marked otherwise.

### Section and header
- `CourseSection` sets the anchor, background tone and padding.
- `SectionHeader` adds:
  - an optional eyebrow pill (`label-sm` style, `font-medium`, `border.default`, `rounded-full`);
  - the headline with one `[[accent]]`;
  - an optional body-lg intro.
- Both are centred, at `measure.narrow`.

### Card (`CARD`)

| Variant | Classes | When |
|---|---|---|
| Static | `CARD p-6` (or `p-5`), optional `transition-colors hover:border-orange-200` | Information only |
| Clickable | `CARD transition duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md` | The card is a link or holds its main action |
| Featured | `CARD border-orange-100 bg-gradient-to-br from-orange-50 via-white to-white p-6 sm:p-8` | Largest stat only |

Anatomy, top to bottom:
1. Icon tile;
2. Title;
3. Body;
4. List or chips;
5. Footer, pinned with `mt-auto` and divided by `border-t border-slate-100`.

### Buttons
- Base: `rounded-xl px-6 py-3 label-md`, a 20px icon and a focus ring. Height is 48px.

| Variant | Classes | Where |
|---|---|---|
| Primary · brand | `bg-brand text-white shadow-md shadow-orange-200 hover:brightness-95` | Hero, course card |
| Primary · neutral | `bg-slate-900 text-white hover:bg-slate-800` | Body sections |
| Secondary | `border border-slate-300 bg-white text-slate-800 hover:bg-slate-50` | Next to a primary |
| On brand | `bg-white text-orange-700` (**Proposed**, was `text-orange-600`, 3.6) / `border-2 border-white/80 text-white` | CTA band |
| Text link | `label-md text-slate-700 hover:text-brand` + arrow | Inline "view all", card links |

Button rules:
- One primary per group.
- Labels are verbs ("Enroll Now", "Download Syllabus").
- Orange primaries only in the hero, the CTA band and the course card.

### Chips and tags

| Variant | Classes | Use |
|---|---|---|
| Pill | `rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700` | Eyebrows, hero badges |
| Accent | `rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-orange-100` | Popular, stage and track badges |
| Status | `rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1` + status colours | Level, trending |
| Tag | `rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700` | Topics, skills |
| Stack tag | `rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium` + 14px logo | Project tools |
| Duration | `rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white` | Module and stage length |

### Tiles and markers

| Element | Spec |
|---|---|
| `IconTile` | 44px (`lg` 48px), `rounded-xl`, `tileColour(i)`, 20px icon |
| Logo tile | `IconTile` with a white background, `border.default` and `shadow-sm`; logo 28px |
| Small accent tile | 32px, `rounded-lg`, `bg-orange-50 text-orange-600`, 16px icon |
| Step number | 40px, `rounded-xl`, `bg-slate-900`, white `title-xs` |
| Nested number | 28px, `rounded-lg`, accent-chip colours |
| Milestone | 40px circle, `bg-brand`, `ring-4 ring-orange-100`; the last one is `bg-slate-900` with a flag |

### Lists, stats, tables, disclosure
- **Lists:**
  - `Dot` bullets are 6px, `slate-400` (or `brand` with `accent`), aligned `mt-[7px]` (`mt-[9px]` with `leading-relaxed`).
  - Feature lists use an `emerald-600` tick.
- **Stats:**
  - Use a `<dl>`: the label in `dt.sr-only`, the figure first.
  - Plain numbers count up.
  - With 4 or more stats, the largest becomes featured.
- **Tables:** in `CARD overflow-x-auto`, at least `min-w-[36rem]`; header `bg-slate-50`, cells `px-5 py-3 text-sm`, rows divided by `border-subtle`.
- **Disclosure (tracks, FAQ):**
  - Native `<details>` with a shared `name`.
  - The toggle is a 32px "+" that turns 45° and fills orange when open.

### CTA band (`CourseCta`)
- Top: the orange gradient with the headline and the on-brand buttons.
- Base (optional): `slate-950` with three highlight tiles and the footnotes.
- It is the only full-colour block on a page, and the last section before the footer.

---

## 4. Patterns

### Course page anatomy
1. Hero: breadcrumb, badges, display, lead form, subtitle, brand buttons, highlights, feature tiles.
2. Body sections in the course's `sectionOrder`, alternating tone: stats, why, curriculum, tools, roadmap, projects, reviews, career, audience, FAQ.
3. CTA band.

### Category hub anatomy
1. The same hero.
2. Why, then courses (course cards), then learning path, reviews, projects, career, where we teach, FAQ.
3. The CTA band and, on phones, the sticky WhatsApp + call bar.

### Lead capture
- **One form per view:** the hero form, then modals opened by buttons. No second inline form further down the page.
- Forms ask only for name, email and phone.
- Every submit button says what happens next ("Get Started Now", "Download Syllabus").

---

## 5. Content

- **Voice:** a senior mentor. Direct, specific, encouraging. Write "you" for the student and "we" for CDPL.
- **Headings and buttons:** Title Case. Body text: sentence case.
- **Numbers:**
  - Write the number itself ("90 hours", "6 projects"), not a vague word like "many".
  - Site-wide figures come from `{tokens}`.
  - Indian grouping in figures ("1,01,000+").
- **Accent:** one `[[phrase]]` per heading, the part that names the course or the benefit.
- **Never:**
  - fake urgency ("Only 2 seats left!");
  - invented reviews or placements;
  - fee amounts (handled by counsellors);
  - emoji in UI text.
- **Links:** descriptive text. Repeated labels get an `sr-only` suffix.

---

## 6. Accessibility

Target: **WCAG 2.2 AA**.

| Check | Rule |
|---|---|
| Text contrast | 4.5:1 (3:1 at 24px, or 18.66px bold, and up). `fg.muted` (4.8) is the lightest text. |
| Non-text contrast | 3:1 for meaningful icons, borders of inputs and focus rings. `slate-400` is for decoration only. |
| Focus | Visible `ring-4 ring-orange-200` on every interactive element. Never remove an outline without a replacement. |
| Targets | At least 44×44px on touch. Buttons are 48px, card buttons 40px. |
| Structure | One h1. h2 per section (`aria-labelledby`). No skipped levels. Lists are lists, stats are `<dl>`. |
| Motion | Honour `prefers-reduced-motion`. Nothing flashes. |
| Images | Logos beside visible names get `alt=""`. Content images get real alt text. |

### Known contrast failures

| Pair | Ratio | Status |
|---|---|---|
| White on `brand` (primary buttons) | 2.33 | Open. Needs a brand decision (see below). |
| `brand` text on white (heading accents) | 2.33 | Open. Same decision. |
| `text-orange-600` on white (band button) | 3.59 | Fixed in 1.2: `text-orange-700` (5.23) |
| White on `emerald-600` (WhatsApp bar) | 3.67 | Fixed in 1.2: `emerald-700` (5.37) |
| White on `#25D366` (FAQ, contact) | 1.98 | Fixed in 1.2: `emerald-700` |

**Brand decision needed.** There are three ways to make the orange pass:
1. Keep `#ff8c00` as the fill and set button text in `slate-900` (7.65:1). Highest contrast, but a darker look.
2. Add `brand-ink` `#b35900` (4.83:1). Use it for orange text and as the button fill, and keep `#ff8c00` for large decorative areas.
3. Keep both as they are and accept the AA failure on buttons and accents.

The recommendation is option 2. It keeps the orange family recognisable and passes AA.

---

## 7. Governance

- **Tokens live in code.**
  - Colours, type roles and the font: `src/styles/tokens.css`. Layout recipes: `parts/Section.tsx`, `parts/icons.ts`, `parts/CtaButtons.tsx`.
  - Then update this file and `ui-standards.html` in the same pull request.
- **New component:** build it from existing tokens first. If something new is truly needed, add it here as **Proposed** with a screenshot, then promote it to **Stable** once it ships.
- **Review checklist** for any UI pull request:
  1. Inside `CourseSection`, using the page's `tone`, starting with `SectionHeader`.
  2. Spacing from `SPACE` / `GRID_GAP`; padding from the inset tokens.
  3. Type from the scale; nothing under 12px; no arbitrary sizes, hex values or `font-family`.
  4. Colour from the semantic roles; orange within 10%; status colours only for status.
  5. Radius follows the nesting rule; elevation matches the level table.
  6. Only clickable cards lift; no gradients outside the CTA band and featured stat; no coloured card strips.
  7. Icons from `ICONS`, sized to the text, decorative ones hidden.
  8. Works at 375px; contrast and focus checked.

## 8. Changelog

| Version | Date | Changes |
|---|---|---|
| 1.2 | 10 Dec 2026 | Central `src/styles/tokens.css` (brand, palette budget, type roles, font); 15 type roles merged into 10, 5 weights into 4; whole site moved onto the budget (one grey, nine families, no pixel sizes, no hex classes, no bare `rounded`); WhatsApp and band-button contrast fixed |
| 1.3 | 17 Dec 2026 | Site-wide conversion undone: existing pages are back to their earlier colours, sizes and weights, and every Tailwind family works again. The rules apply to new work and the animated course pages |
| 1.1 | 10 Dec 2026 | Principles; semantic colour roles with contrast ratios; named type, spacing, radius, elevation and motion tokens; patterns, content and governance sections; status labels; contrast audit with proposed fixes |
| 1.0 | 8 Dec 2026 | First standards from the course-page system; BI hub and course page cleanup |

## References

- [Material Design 3](https://m3.material.io): type scale roles, elevation levels.
- [IBM Carbon](https://carbondesignsystem.com): foundations / components / patterns structure, spacing tokens.
- [Atlassian Design System](https://atlassian.design): semantic colour tokens (`color.text.subtle`).
- [GitHub Primer](https://primer.style): functional colour roles, status labels.
- [Shopify Polaris](https://polaris.shopify.com): principles, content guidelines, do/don't pairs.
