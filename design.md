# Design System — sharmaprakash.com.np

> The visual language of this site. If `astro` is the engine and `tokens.css` is the
> wiring, this file is the schematic. Read this before changing colors, type, motion,
> or building a new component.

---

## 0. Brand voice

A founder who codes (and ships). The site should feel:

- **Sharp** — short sentences, no marketing fluff, type that earns its size.
- **Technical without cosplay** — no neon-on-black "hacker" tropes; we read like a
  notebook, not a terminal.
- **Founder-ish, calm** — confident defaults, generous whitespace, one accent color
  used like a highlighter, never wallpaper.
- **Warm over cold** — amber accent over the default tech blue.

If a design choice feels like a SaaS landing page, it's probably wrong.

### References

- **Draw from**: Stripe Press (long-form editorial typography), Linear (warm density without
  cosplay), Vercel (confident negative space), Pirsig — *Zen and the Art of Motorcycle
  Maintenance* (the calmness behind technical writing).
- **Avoid**: Substack default (over-warm + serif everywhere), Notion marketing pages
  (cute illustrations + balloon accents), Material Design demo defaults (the curse of
  default-shaped purple cards), generic SaaS gradient heroes.

---

## 1. Color tokens

All color is **OKLCH-leaning hex** committed to CSS variables. Tailwind utilities
consume these via `tailwind.config.cjs`. **Never** hardcode a color in a component.

### 1.1 Neutral — `--ink-*`

The text & surface backbone. Cool, slightly blue-grey neutrals so amber pops without
fighting.

| Token       | Hex       | Use                                                           |
| ----------- | --------- | ------------------------------------------------------------- |
| `--ink-50`  | `#F8FAFC` | Page background (light surfaces, body bg)                     |
| `--ink-100` | `#F1F5F9` | Subtle band background (alternating sections)                 |
| `--ink-200` | `#E2E8F0` | Card border, divider line                                     |
| `--ink-300` | `#CBD5E1` | Disabled text, placeholder, faint icon                        |
| `--ink-400` | `#94A3B8` | Caption, meta text (dates, reading time)                      |
| `--ink-500` | `#64748B` | Secondary body text                                           |
| `--ink-600` | `#475569` | Primary body text on light bg                                 |
| `--ink-700` | `#334155` | Headings on light bg                                          |
| `--ink-800` | `#1E293B` | Inverse surface (dark hero, dark CTA band)                    |
| `--ink-900` | `#0F172A` | Deepest dark surface (footer, modal scrim)                    |
| `--ink-950` | `#020617` | Pure depth — only for the hero base before the aurora layer   |

### 1.2 Accent — `--accent-*` (deep amber)

One signature color. Used like a highlighter: links, primary buttons, focus rings,
the underline in the hero, chart strokes, never a section background.

| Token          | Hex       | Use                                                |
| -------------- | --------- | -------------------------------------------------- |
| `--accent-50`  | `#FFFBEB` | Hover tint on cards, soft accent washes            |
| `--accent-100` | `#FEF3C7` | Selected chip background                           |
| `--accent-300` | `#FCD34D` | Focus ring (50% alpha)                             |
| `--accent-500` | `#F59E0B` | Accent on dark surfaces; decorative strokes        |
| `--accent-600` | `#D97706` | **Primary accent.** Borders, focus ring, icons, large marks |
| `--accent-700` | `#B45309` | Accent **text** and filled backgrounds under light text (eyebrow, primary button, current chip) |
| `--accent-800` | `#92400E` | Hover state of primary button                      |
| `--accent-900` | `#78350F` | Pressed state of primary button                    |

**Contrast rule.** `--accent-600` reaches only about 3:1 against white or
`--surface-base`, so it fails WCAG AA for text. Body-size accent text, and any
filled accent surface that carries a light label, uses `--accent-700` or darker.
`--accent-600` and lighter are for non-text marks (borders, dots, icons, bars)
and for accent on dark surfaces.

**Dark surfaces flip the rule.** On `--ink-900`, `--accent-700` is only about
3.6:1, so accent text there uses `--accent-500` (about 8.3:1). `.eyebrow`
defaults to `--accent-700`; on a dark surface write `eyebrow text-accent-500`.
The eyebrow colour lives in `@layer components` so that utility can win.

The other Tailwind amber steps exist in `tokens.css` and have these documented roles:

- `--accent-200` — soft amber hairline on accent-tinted surfaces: AuthorBioCard
  border, comment card border, search input border, Pagefind highlight ring,
  text-selection background. Use it when a card already has an accent wash and
  needs a border one step warmer than `--border-default`.
- `--accent-400` — currently unused. Exposed as a Tailwind color so existing
  utilities (`bg-accent-400` etc.) work if needed; no current component role.
- `--accent-950` — unused. Reserved for a future dark-mode pass.

Don't reach for any unused step without adding its role to this list in the
same commit.

**Rationale.** Amber `#D97706` (Tailwind's amber-600) sits warm against cool ink
neutrals, reads as confident and distinct from the ten thousand other tech-blue
personal sites. Fallback if it ever reads "too Substack": electric violet `#7C3AED`.

### 1.3 Semantic surfaces

Convenience tokens layered on top of the scales. **Use these in components when you
mean a role, not a value.**

| Token                | → resolves to                            | Use                              |
| -------------------- | ---------------------------------------- | -------------------------------- |
| `--surface-base`     | `--ink-50`                               | Main page background             |
| `--surface-raised`   | `#FFFFFF`                                | Cards, dropdowns                 |
| `--surface-sunken`   | `--ink-100`                              | Alternate section, code block bg |
| `--surface-inverse`  | `--ink-900`                              | Hero, CTA band, footer           |
| `--surface-glow`     | `color-mix(in oklab, --accent-600, transparent 90%)` | Aurora blobs, button glow |
| `--text-strong`      | `--ink-900`                              | h1, h2                           |
| `--text-default`     | `--ink-700`                              | h3-h6, body                      |
| `--text-muted`       | `--ink-500`                              | secondary body, meta             |
| `--text-muted-on-raised` | `--ink-600`                          | secondary text on white cards (better contrast than `--text-muted`) |
| `--text-faint`       | `--ink-400`                              | captions, breadcrumb separator   |
| `--text-on-inverse`  | `--ink-50`                               | text on `--surface-inverse`      |
| `--text-on-inverse-muted` | `--ink-300`                         | secondary text on inverse        |
| `--border-default`   | `--ink-200`                              | hairline divider                 |
| `--border-strong`    | `--ink-300`                              | input border                     |
| `--border-accent`    | `--accent-600`                           | focus outline base               |

#### Code surface

Dedicated tokens for fenced code blocks. Code is dark even when the page is light.

| Token                | → resolves to                            | Use                                        |
| -------------------- | ---------------------------------------- | ------------------------------------------ |
| `--code-bg`          | `--ink-900`                              | Code-block background                       |
| `--code-bg-raised`   | `--ink-800`                              | Header strip inside a code figure          |
| `--code-fg`          | `--ink-100`                              | Default code text (Shiki tokens layer on)  |
| `--code-gutter`      | `--ink-500`                              | Line-number gutter                         |
| `--code-line-hl`     | accent at 12% alpha                      | `{1-3}` highlighted-line background        |
| `--code-border`      | `--ink-700`                              | Hairline around the code figure            |

Authoring fences:

- ` ```jsx ` — language hint → syntax color + lang pill (top-left).
- ` ```tsx title="App.tsx" ` — adds a filename header strip.
- ` ```ts {1-3,5} ` — highlights specific lines.
- ` ```diff ` — `+` / `-` lines get green / red.
- Any fence longer than 24 lines auto-collapses with a "Show all N lines" button.

### 1.4 Dark mode (documented, not yet wired)

`.dark { … }` mirror in `tokens.css`. Inverts `--surface-base ↔ --surface-inverse`,
text-strong becomes `--ink-50`, accent stays the same (amber works on both). Not
turned on at runtime in v1 — the body class stays `light`.

**Last reviewed**: 2026-05-18. **Decision deadline**: 2026-12-31. If dark mode
is not wired by the deadline, delete this section — keeping it longer than that
is the kind of stale doc the audit script (Part 11 of the agent-ready-react
series) is built to flag.

---

## 2. Typography

### 2.1 Families

- **Inter** (variable) — UI, headings, navigation, captions. Loaded from Google Fonts.
- **Source Serif 4** (variable) — long-form post body only. Loaded from Google Fonts.
- **JetBrains Mono** — inline code, code blocks. (already shipped with system fallback)

### 2.2 Type scale

Each token = `font-size / line-height / letter-spacing / font-weight`.

| Token           | Size     | Line | Tracking | Weight | Use                                            |
| --------------- | -------- | ---- | -------- | ------ | ---------------------------------------------- |
| `display-2xl`   | 76px     | 1.05 | -0.03em  | 700    | Hero title (`/`)                               |
| `display-xl`    | 60px     | 1.1  | -0.025em | 700    | Post hero title                                |
| `display-lg`    | 48px     | 1.1  | -0.02em  | 700    | Page hero on About/Contact/etc                 |
| `h1`            | 36px     | 1.15 | -0.02em  | 700    | First-level in-page heading                    |
| `h2`            | 28px     | 1.2  | -0.015em | 600    | Section heading                                |
| `h3`            | 22px     | 1.3  | -0.01em  | 600    | Sub-section, card title                        |
| `h4`            | 18px     | 1.4  | -0.005em | 600    | Eyebrow / small heading                        |
| `body-lg`       | 18px     | 1.65 | 0        | 400    | Post body, intro paragraphs                    |
| `body`          | 16px     | 1.6  | 0        | 400    | Default UI body                                |
| `body-sm`       | 14px     | 1.55 | 0        | 400    | Card meta, secondary copy                      |
| `caption`       | 12px     | 1.5  | 0.02em   | 500    | Tag chips, byline meta                         |
| `mono`          | 14px     | 1.55 | 0        | 400    | Inline code (`JetBrains Mono`)                 |

### 2.3 Measure

- Post body: `max-w-[68ch]` (≈ 720px at 16px).
- UI body: `max-w-prose` (Tailwind default, 65ch).
- Display titles: `max-w-[18ch]` so they break at the right rhythm.

---

## 3. Spacing — 4px base

`--space-0` (0) · `--space-1` (4px) · `--space-2` (8) · `--space-3` (12) · `--space-4`
(16) · `--space-5` (20) · `--space-6` (24) · `--space-8` (32) · `--space-10` (40) ·
`--space-12` (48) · `--space-16` (64) · `--space-20` (80) · `--space-24` (96) ·
`--space-32` (128).

Use Tailwind's matching utility (`p-6` = `--space-6`). When the spec doesn't have a
value you need, you're probably reaching for a token that doesn't exist yet — pause
and ask.

---

## 4. Radius

| Token         | Px   | Use                              |
| ------------- | ---- | -------------------------------- |
| `--radius-sm` | 4    | Chips, small badges              |
| `--radius-md` | 8    | Inputs, buttons (default)        |
| `--radius-lg` | 16   | Cards, modals                    |
| `--radius-xl` | 24   | Hero portrait mask, feature card |
| `--radius-pill` | 9999 | Pills, round buttons            |
| `--radius-full` | 50%  | Avatars                         |

---

## 5. Shadow

Soft, layered shadows. Never use Tailwind's defaults — they're too dark for amber.

| Token           | Value                                                | Use                                |
| --------------- | ---------------------------------------------------- | ---------------------------------- |
| `--shadow-sm`   | `0 1px 2px 0 rgb(15 23 42 / 0.04)`                   | Subtle separation                  |
| `--shadow-md`   | `0 4px 12px -2px rgb(15 23 42 / 0.06)`               | Cards at rest                      |
| `--shadow-lg`   | `0 12px 32px -8px rgb(15 23 42 / 0.10)`              | Cards on hover, modals             |
| `--shadow-glow` | `0 0 32px -4px rgb(217 119 6 / 0.25)`                | Primary button hover, hero accents |

---

## 6. Motion

### 6.1 Principles

1. **Motion is feedback, never decoration that interrupts.** Exception: the hero
   aurora is allowed to be decorative because it lives at the page entry point and
   never blocks reading.
2. **Default is fast.** Most micro-interactions are 150–250ms. Page-level transitions
   may go up to 600ms.
3. **Always respect `prefers-reduced-motion: reduce`** — set animation/transition to
   `0.01ms` or fall back to a static state.
4. **One thing at a time.** When two elements move, they should be casually related
   (a button scales while its glow fades). Never four things moving at once.

### 6.2 Tokens

```
--ease-out-quad   : cubic-bezier(0.5, 1, 0.89, 1)     /* UI exit, button release */
--ease-out-expo   : cubic-bezier(0.16, 1, 0.3, 1)     /* page enter, hero reveal */
--ease-in-out-cubic : cubic-bezier(0.65, 0, 0.35, 1)  /* loops (aurora drift)   */

--dur-fast        : 150ms   /* hover state                    */
--dur-normal      : 250ms   /* enter / exit on small elements */
--dur-slow        : 400ms   /* enter on big elements          */
--dur-pageturn    : 600ms   /* Astro view transition          */
```

### 6.3 Patterns

- **AI explanatory diagrams** — reader-controlled SVG steps, with Step, Play/Pause,
  and Reset controls. Playback never starts on load, stops off-screen or when the
  page is hidden, and uses four `--dur-pageturn` intervals between explanatory
  states. Reduced motion disables playback while preserving manual stepping.
  The steps do not represent measured execution time. Static SVG fallbacks and
  written captions remain available without JavaScript. Memory sliders update
  a labeled illustrative budget without animated interpolation.
- **Glossary hints** — AI article links to `/ai/glossary/#<term>` show a textual
  definition on hover or keyboard focus. Escape dismisses it; the popup itself
  is hoverable. Ordinary links provide touch and no-JavaScript navigation to a
  stable glossary entry. Definitions have a single source in `ai-glossary.mjs`.

- **Hover lift** — `translateY(-2px)` + shadow upgrade `md → lg`, 200ms `ease-out-quad`.
- **Underline grow** — pseudo-element `width: 0 → 100%`, anchored left, 200ms.
- **Focus ring** — `outline: 2px solid var(--accent-600); outline-offset: 2px` on
  `:focus-visible`. **Never** remove without a replacement.
- **Aurora drift** — two radial gradients, 14s `ease-in-out-cubic infinite alternate`,
  CSS-only.
- **Page turn** — Astro `<ClientRouter />` default + `transition:animate="fade"` on
  `<main>` (see `src/layouts/SiteShell.astro`). The fade is intentionally subtle —
  a `slide` was tried and felt too theatrical for an editorial site.

### 6.4 Banned motions

These have been proposed and rejected. Don't reintroduce without amending principle 1.

- ❌ **Parallax** on hero or anywhere else. Breaks reading on touch devices and adds
  zero information.
- ❌ **Scroll-jacking** (controlled scroll behaviour, scroll-snap on long pages).
  We never override the browser's scroll, full stop.
- ❌ **Uncapped staggered reveals on long lists.** `<ScrollReveal>` is the site's
  standard fade-up idiom (used on the homepage, About, Contact, Works, the essays
  and category indexes, series pages, etc.) — staggering is fine. What's banned is
  applying `delay={N * i}` without a cap on a list that can scroll past the
  viewport. `ScrollReveal`'s delay fires the moment IntersectionObserver triggers
  on each element, so a row 15 entries down with `delay={60 * i}` waits 900ms
  after scrolling into view before appearing — that reads as broken, not as a
  stagger. Always cap the index so only the first batch staggers and rows below
  the fold fade in immediately when they intersect: `delay={Math.min(i, 4) * 40}`
  is the canonical form. Single-screen sections (hero, NowFocus 3-card row, etc.)
  don't need the cap because every item is above the fold.
- ❌ **Animated success checkmarks** on routine actions (save, copy, submit). A
  toast or an in-place state change is enough.
- ❌ **Loading skeletons that pulse** (`animate-pulse`). Static skeletons are fine;
  pulsing skeletons are visual noise on a mostly-instant site.
- ❌ **Hover effects on touch-only contexts**. Use `@media (hover: hover)` to gate.

---

## 7. Component primitives

Anatomy → states → token references. When you build a new instance of one of these,
use these exact tokens.

### 7.1 Button

**Variants**: `primary` (filled amber) · `secondary` (ghost on ink) · `ghost`
(transparent) · `link` (text-only, hover-underline).

| State    | primary                                          | secondary                                | ghost                                       |
| -------- | ------------------------------------------------ | ---------------------------------------- | ------------------------------------------- |
| rest     | bg `--accent-700`, text `white`                  | border `--ink-700`, text `--ink-700`     | text `--text-default`                       |
| hover    | bg `--accent-800`, `shadow-glow`                 | bg `--ink-700`, text `white`             | bg `--ink-100`                              |
| active   | bg `--accent-900`                                | bg `--ink-800`                           | bg `--ink-200`                              |
| focus    | `+ focus ring`                                   | same                                     | same                                        |
| disabled | bg `--ink-200`, text `--ink-400`, no shadow      | border `--ink-200`, text `--ink-400`     | text `--ink-400`                            |

Padding: `px-5 py-3` default, `px-4 py-2` for `btn-small`. Radius: `--radius-pill`.

### 7.2 Card

**Variants**: `default` (static) · `interactive` (clickable, lifts on hover) ·
`featured` (1.5x scale on home feature slot, soft accent border).

Anatomy: `figure` → `header` (title + meta) → `body` (excerpt) → `footer` (read-time
+ action). Background `--surface-raised`, radius `--radius-lg`, shadow `--shadow-md`
at rest, `--shadow-lg` on `.card-interactive:hover`.

### 7.3 Tag / Chip

Pill, `caption` type, `bg --ink-100` / `text --ink-700` at rest. Active (selected
filter) → `bg --accent-100` / `text --accent-700`.

### 7.4 Field

Anatomy: `label` (eyebrow type, `--text-default`) → `input/textarea` (`--text-default`,
border `--border-strong`, radius `--radius-md`, padding `px-4 py-3`). Focus:
border becomes `--accent-600`, focus ring shown. Error: border `#DC2626`, hint text
red below.

### 7.5 Nav link

Rest: `--text-on-inverse-muted` (in inverse contexts) or `--text-default` (in light).
Hover and active text: `--accent-700` on light surfaces (`tone="default"`), `--accent-500` on dark (`tone="inverse"`). The underline is `.link-underline`: 1.5px `--accent-500`, grown with `scaleX`, always on for the active link.
`transition: color var(--dur-fast) var(--ease-out-quad)`.

### 7.6 Breadcrumbs

Caption type, separator `›` in `--text-faint`. Last crumb in `--text-default`
non-link.

### 7.7 PostCard

Used in: home feature slot, home compact slots, related posts row, essays index.
- `figure` cover (16:9), `transition:name={post.id}-thumb` for view transition.
- `header`: category chip + reading time (`--text-muted`)
- `h3` title (clamp 2 lines)
- `body`: excerpt (clamp 2 lines, `--text-muted`)
- whole card is a `.card-interactive`.

### 7.8 BlogIndexRow

Reading-list variant used on `/blog/page/N/` and `/category/<slug>/page/N/`. Two-column
grid on `md+` (`1fr 180px`): title block on the left, 4:3 thumbnail on the right.
Mobile collapses to a single column with the thumbnail hidden (`hidden md:block`).
`h2` title, `body-lg` excerpt, category chip + date + reading-time meta row, separator
hairline (`--border-default`) between rows. Whole row is a single `<a>` so the card is
fully clickable; hover tints the title `--accent-700` and zooms the cover `scale(1.04)`.

### 7.9 PostHero

Magazine post header. Display-xl title, byline row, optional full-bleed cover.

### 7.10 Footer

Inverse surface, three columns on lg (brand / quick links / social).

**Daydream strip** — one dashed-border band (`min-height: var(--space-24)`) between
the explore columns and the meta row, linking to `/future/`. A static star field and
a small constellation; the only motion is the arrow nudge and border colour on hover.
It is the page's only entry point: `/future/` is deliberately absent from the header
and the homepage.

### 7.11 Post engagement primitives

These live under `src/components/blog/` and are composed in `src/pages/[...slug].astro`.

- **AuthorByline** — avatar (48px) + name (links to /about/) + role/company + date + computed reading time + ShareRow. Sits inside PostHero above the cover.
- **ShareRow** — three pill chips: copy-link (with `.is-copied` feedback), X intent, LinkedIn intent. Uses `--surface-raised` chips on `--border-default`; hover swaps to `--accent-700`/`--accent-600` border.
- **SeriesNavStrip** — `--surface-sunken` band right below the hero. Eyebrow + "Part N of M" + numbered chip row. Current chip is `--accent-700` filled and non-interactive. Hover chips tooltip with the part title.
- **TableOfContents** — sticky right column at `top: 96px` on lg+. Renders H2 + H3 only. H3 indented `--space-4`. Active link gets `--accent-700` text + `--accent-600` left border via IntersectionObserver scroll-spy. Mobile collapses into a `<details>` summary above the body.
- **AuthorBioCard** — 104px avatar (with a 3px surface ring + 4px `--accent-300` ring, hover bumps to `--accent-500`) + name (underlined with a 32px `--accent-500` rule) + role + bio (from `src/data/site.ts`) + LinkedIn CTA + "More essays →" ghost link. Card sits on `--surface-raised` with a soft `--accent-100` radial wash, `--accent-200` hairline, and a 4px `--accent-600` left rail.
- **SeriesContinueBlock** — `--surface-sunken` card at the foot of the post: eyebrow + "N parts" + Prev/Next part cards + full numbered list (current row tinted, prev/next labelled).
- **PrevNextPosts** — two cards (`prev` = older, `next` = newer in the global feed) with category chip + title clamped to 2 lines.

Series flow: define in `src/data/series.ts` → add `series` + `seriesOrder` to each post's frontmatter. RelatedPosts is intentionally suppressed on series posts to keep the foot focused.

---

### 7.12 Article image zoom

Blog cover and body images open a viewport-sized native dialog. Image links keep
their original destinations without JavaScript and on modified clicks. A zoom-in
cursor and keyboard focus ring mark the triggers. Escape, Close, or the surrounding
backdrop dismisses the viewer and returns focus without scrolling the article.
The viewer uses the inverse surface, existing spacing tokens, and no animation.

## 8. Page archetypes

```
HOME
┌───────────────────────────────────────────────────┐
│ HomepageHero (full-bleed inverse, aurora bg)      │ inverse
├───────────────────────────────────────────────────┤
│ CurrentRoleStrip (the journey timeline)           │ base
├───────────────────────────────────────────────────┤
│ NowFocus (3 cards · what I'm focused on)          │ sunken
├───────────────────────────────────────────────────┤
│ RecentEssaysList (feature + reading list)         │ base
├───────────────────────────────────────────────────┤
│ RecentTechnicalPostsCarousel                      │ sunken
├───────────────────────────────────────────────────┤
│ ClientTestimonialsCarousel                        │ ink-900 (dark)
├───────────────────────────────────────────────────┤
│ NewsletterSignup (light card · breaks dark seam)  │ base
├───────────────────────────────────────────────────┤
│ SiteFooter (CTA + meta · scribble + glow)         │ inverse
└───────────────────────────────────────────────────┘

Surface alternation pattern: inverse → base → sunken → base → sunken →
ink-900 → base → inverse. No two adjacent sections share a tone.

ESSAYS INDEX
┌───────────────────────────────────────────────────┐
│ SiteHeader                                         │
│ Page intro: display-lg "Essays" + chip filters    │
├───────────────────────────────────────────────────┤
│ BlogIndexRow                                       │
│ ────── hairline ──────                             │
│ BlogIndexRow                                       │
│ ...                                                │
│ Pager (Prev | Page n of m | Next)                 │
└───────────────────────────────────────────────────┘

ESSAY DETAIL
┌───────────────────────────────────────────────────┐
│ ReadingProgressBar (sticky 2px)                    │
│ SiteHeader                                         │
│ PostHero (display-xl, byline, optional cover)     │
│ Body (Source Serif, max-w 68ch)                   │
│ ────── hairline ──────                             │
│ RelatedPosts (3x PostCard)                        │
│ SiteFooter                                        │
└───────────────────────────────────────────────────┘

SERIES POST DETAIL  (any post with `series:` + `seriesOrder:` in frontmatter)
┌───────────────────────────────────────────────────┐
│ ReadingProgressBar (sticky 2px)                    │
│ SiteHeader                                         │
│ PostHero (display-xl, byline, optional cover)     │
│ SeriesNavStrip (sunken band: "Part N of M" + chips)│ sunken
│ Body (Source Serif, max-w 68ch, TableOfContents)  │
│ ────── hairline ──────                             │
│ SeriesContinueBlock (prev/next part + full list)  │ sunken
│ SiteFooter                                        │
└───────────────────────────────────────────────────┘

RelatedPosts is intentionally suppressed on series posts to keep the foot focused
on the series itself. See `pages/[...slug].astro` for the branch.
```

About/Contact/Works/Resume/Terms/404 — single-column content under a small
page hero, no breadcrumb crutch.

Future (`/future/`, "Daydreams") — the same small page hero, then one sunken band
of themed rows (theme title in a 3-column rail, entries in a two-up grid with
hairline tops), then a base band with the change log. Content lives in
`src/data/daydreams.ts`. Each entry carries a kind label (hunch / wish / worry)
whose word, not its mark, carries the meaning. "Wish" is the one place the site
uses a second hue: `--wish-500` (mark) and `--wish-700` (label), a teal defined in
`tokens.css` and used nowhere else.

---

## 9. Accessibility baseline

- **Contrast**: all body & UI text ≥ WCAG AA. Display type may dip if oversize.
- **Focus**: every interactive element must show a visible `:focus-visible` ring.
- **Motion**: every animation respects `prefers-reduced-motion`.
- **Landmarks**: every page has `<header>`, `<main>`, `<footer>`. Headings nest
  monotonically.
- **Alt text**: every `<img>` has meaningful `alt=""` or empty `alt=""` if decorative.
- **Color is never the only signal** (link underline + color, error icon + text).

---

## 9.5 Anti-patterns (banned)

The single most agent-relevant list in the file. If you find one of these in a
PR, the answer is "no" — propose a token / pattern / archetype amendment first.

- ❌ **Hardcoded hex / rgb / hsl values** in any `.astro`, `.tsx`, `.css`. Use a token.
- ❌ **Inline px or ms values** for spacing, type sizes, or durations. Use a token.
- ❌ **Accent-tinted section backgrounds**. The amber is a highlighter, never wallpaper. (See Section 1.2.)
- ❌ **Tailwind's default `shadow-*` utilities**. They're cold; the site is warm. Use `--shadow-*`. (See Section 5.)
- ❌ **CSS-in-JS, `styled-components`, UnoCSS, Emotion, CSS Modules.** The project is intentionally CSS-first with Tailwind utilities + tokenized custom CSS as the only two levers. (See Section 10.1.)
- ❌ **Marketing-page tropes**: centred-hero-with-gradient, three-feature-cards-with-icons, balloon illustrations, glowing CTA pills. If a section feels like a SaaS landing page, it's wrong. (See Section 0.)
- ❌ **Removing a `:focus-visible` ring without a replacement.** Accessibility is non-negotiable. (See Section 6.3.)
- ❌ **Decorative motion that interrupts reading.** Only the hero aurora is sanctioned. (See Section 6.1 + Section 6.4.)
- ❌ **Page archetypes not declared in Section 8.** New page shapes get an ASCII sketch in Section 8 before they're built.
- ❌ **Reaching for `--ink-200` / `--ink-300` directly** for borders or disabled states. Use `--border-default` / `--border-strong` semantic tokens. (See Section 1.3.)

---

## 10. How to extend

- **New section on home** → propose it in this doc first, then build it.
- **New token** → add to `tokens.css` + this doc in the same commit.
- **Component needs a new state** → document it in Section 7 before shipping.
- **Page that doesn't fit an archetype** → add a new archetype sketch in Section 8.

If you find yourself reaching for an inline hex / px / ms value, stop and add a token.

### 10.1 Where to put styles

Three places, one rule each.

- **Tailwind utilities on the markup** — first choice when the rule is one to
  six tokens of spacing, typography, color, or flex/grid alignment, and isn't
  reused. Example: `class="flex items-center gap-3 mb-3"` on a comments
  eyebrow row. Keeps the named-selector surface area small and puts styling
  at the point of use.

- **A file under `src/styles/components/<name>.css`** — when the rule needs
  pseudo-elements (`::before` rails, `::after` underlines, `:empty::before`
  loading states), `@keyframes`, multi-layer `box-shadow`, gradient
  backgrounds, complex descendant selectors, or is shared across enough sites
  to deserve a named class. One file per visual primitive. Add an
  `@import "./components/<name>.css"` line to `globals.css`.

- **A file under `src/styles/vendor/<lib>.css`** — when the selector targets
  a third-party widget's class names (Pagefind, Disqus, rehype-pretty-code,
  Marp) and usually needs `!important` to win the cascade. One file per
  library. Only the library's selectors live here; our own component CSS
  doesn't leak in.

Shared primitives (`.btn`, `.chip`, `.field`, `.eyebrow`, `.eyebrow-chip`,
`.link-underline`) live in `interactions.css` so any component can compose
them via Tailwind alongside.

Don't reach for CSS-in-JS, `styled-components`, Emotion, UnoCSS, or
CSS Modules — the project is intentionally CSS-first with Tailwind utilities
and tokenized custom CSS as the only two levers. (CSS Modules would be the most
tempting addition if we ever migrate to Next App Router; explicitly banned now
so the agent doesn't pre-emptively reach for them.)
