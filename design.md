# Design System — sharmaprakash.com.np

> **Who this is for:** anyone, human or agent, about to change how this site
> looks or moves. **What it decides:** which token, primitive, motion and page
> shape to use, and when a change is finished.
>
> This file describes the site **as built**. Where the code does not yet match
> the rule, the gap is marked inline (⚠️ non-conformant · 🟡 partial · ❌ unbuilt)
> and listed in [Known gaps](#12-known-gaps). `src/styles/tokens.css` is the
> source of truth for values; if this file and the CSS disagree, the CSS is
> right and this file has a bug.
>
> Last full review: 2026-11-30. General, cross-project rules live in
> `~/.agents/policy/design-guidelines.md`; this file wins wherever they differ.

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

- **Draw from**: Stripe Press (long-form editorial typography), Linear (warm density
  without cosplay), Vercel (confident negative space), Pirsig — *Zen and the Art of
  Motorcycle Maintenance* (the calmness behind technical writing).
- **Avoid**: Substack default (over-warm + serif everywhere), Notion marketing pages
  (cute illustrations + balloon accents), Material Design demo defaults, generic SaaS
  gradient heroes.

### The five rules that matter most

1. **Tokens, not values.** No hex, px or ms in a component. (§1–§6)
2. **Accent text flips with the surface.** `--accent-700` on light, `--accent-500` on dark. (§1.2)
3. **Content is visible by default.** Motion may reveal it; nothing may depend on motion or a script to be readable. (§6.3)
4. **Move once, then be still.** An entrance plays once. Only the aurora loops, and only on desktop. (§6.1)
5. **Looked at, not just built.** A change is done when it has been rendered at phone and desktop width. (§11)

---

## 1. Color tokens

Hex values committed to CSS variables in `tokens.css` and re-exported to Tailwind in
the `@theme` block of `src/styles/globals.css` (Tailwind v4; there is no
`tailwind.config`). **Never** hardcode a color in a component.

### 1.1 Neutral — `--ink-*`

Cool, slightly blue-grey neutrals so amber pops without fighting.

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
| `--ink-800` | `#1E293B` | Raised surface on dark (code header strip)                    |
| `--ink-900` | `#0F172A` | Inverse surface (hero, testimonial band, footer)              |
| `--ink-950` | `#020617` | Pure depth                                                    |

Reach for the semantic tokens in §1.4 (`--border-default`, `--text-muted`, …) before
a raw ink step.

### 1.2 Accent — `--accent-*` (deep amber)

One signature color, used like a highlighter: links, primary buttons, focus rings,
the emphasised word in a hero. Never a section background.

| Token          | Hex       | Role                                                        |
| -------------- | --------- | ----------------------------------------------------------- |
| `--accent-50`  | `#FFFBEB` | Hover and selected tint on chips and selectable cards        |
| `--accent-100` | `#FEF3C7` | Eyebrow-chip background, soft washes                         |
| `--accent-200` | `#FDE68A` | Hairline on accent-tinted surfaces, text selection           |
| `--accent-300` | `#FCD34D` | Selected-chip border                                         |
| `--accent-400` | `#FBBF24` | Daydream-strip star only                                     |
| `--accent-500` | `#F59E0B` | **Accent text and marks on dark surfaces**; link underline   |
| `--accent-600` | `#D97706` | Non-text marks on light: borders, dots, bars, icons, focus ring |
| `--accent-700` | `#B45309` | **Accent text on light**; filled surfaces under a light label |
| `--accent-800` | `#92400E` | Primary button hover                                         |
| `--accent-900` | `#78350F` | Primary button pressed                                       |
| `--accent-950` | `#451A03` | Unused                                                       |

**The contrast rule (do not skip).**

| Accent text on…        | Use            | Ratio  |
| ---------------------- | -------------- | ------ |
| `--surface-base` / white | `--accent-700` | 4.8–5.0:1 |
| `--surface-inverse` (`--ink-900`) | `--accent-500` | 8.3:1 |

`--accent-600` is only about 3:1 on light and `--accent-700` only about 3.6:1 on dark;
both fail WCAG AA for text. A filled accent surface that carries a white label is
`--accent-700` or darker (white on 700 = 5.0:1). `--accent-600` is fine for anything
that is not text.

`.eyebrow` defaults to `--accent-700`. On a dark surface write
`class="eyebrow text-accent-500"`.

### 1.3 Status and one-off hues

| Token | Hex | Use |
| --- | --- | --- |
| `--positive-50 / -600 / -700` | `#F0FDF4` / `#16A34A` / `#15803D` | Success, "added", on-track |
| `--warning-50 / -600 / -700`  | `#FEFCE8` / `#CA8A04` / `#A16207` | Caution, at-risk |
| `--danger-50 / -600 / -700`   | `#FEF2F2` / `#DC2626` / `#B91C1C` | Errors, destructive, "removed" |
| `--info-50 / -600 / -700`     | `#EFF6FF` / `#2563EB` / `#1D4ED8` | Neutral notes |
| `--wish-500 / -700`           | `#14B8A6` / `#0F766E` | The "wish" mark and label on `/future/` only |
| `--aurora-cool`               | `#6366F1` | The cool blob in the hero aurora and workshop spotlight. Decoration on dark only; never text, never a UI colour |

Status text uses the `-700` step (≥ 4.9:1 on white); `-600` is for marks and fills.
**Status is never carried by colour alone** — pair it with an icon or a word.

⚠️ `callouts.css` and the diff colours in `vendor/rehype-pretty-code.css` still
hardcode their own blue/green/violet/red (TD-3).

### 1.4 Semantic tokens

Use these when you mean a role, not a value.

| Token                | → resolves to   | Use                              |
| -------------------- | --------------- | -------------------------------- |
| `--surface-base`     | `--ink-50`      | Main page background             |
| `--surface-raised`   | `#FFFFFF`       | Cards, inputs, dropdowns         |
| `--surface-sunken`   | `--ink-100`     | Alternate section band           |
| `--surface-inverse`  | `--ink-900`     | Hero, testimonial band, footer   |
| `--surface-glow`     | accent-600 at 10% | Soft accent wash               |
| `--text-strong`      | `--ink-900`     | Headings                         |
| `--text-default`     | `--ink-700`     | Body                             |
| `--text-muted`       | `--ink-500`     | Secondary body, meta             |
| `--text-muted-on-raised` | `--ink-600` | Secondary text on white cards    |
| `--text-faint`       | `--ink-400`     | Captions, separators             |
| `--text-on-inverse`  | `--ink-50`      | Text on inverse                  |
| `--text-on-inverse-muted` | `--ink-300` | Secondary text on inverse       |
| `--border-default`   | `--ink-200`     | Hairlines, card borders          |
| `--border-strong`    | `--ink-300`     | Input borders                    |
| `--border-accent`    | `--accent-600`  | Focus outline base               |

Tailwind utilities: `text-strong | default | muted | faint | on-inverse |
on-inverse-muted`, `border-default | strong | accent`, `bg-surface-*`.

#### Code surface

Code is dark even when the page is light: `--code-bg` (`--ink-900`),
`--code-bg-raised` (`--ink-800`, header strip), `--code-fg` (`--ink-100`),
`--code-gutter` (`--ink-500`), `--code-line-hl` (accent at 12%), `--code-border`
(`--ink-700`).

Authoring fences: ` ```jsx ` (language pill) · ` ```tsx title="App.tsx" ` (filename
strip) · ` ```ts {1-3,5} ` (highlighted lines) · ` ```diff ` (+/− lines). Any fence
longer than 24 lines collapses behind "Show all N lines".

### 1.5 Dark mode — ❌ unbuilt

A `.dark { … }` block exists in `tokens.css` but nothing sets the class and no
component uses `dark:`. It also omits the code, status and
`--text-muted-on-raised` tokens. **Decision deadline: 2026-12-31** — wire it or
delete the block and this section (TD-9).

---

## 2. Typography

### 2.1 Families

- **Inter** (static 400/500/600/700) — UI, headings, navigation, captions.
- **Source Serif 4** (variable) — long-form post body only.
- **JetBrains Mono** (400/500) — inline code and code blocks.

All three load from Google Fonts with `display=swap` (one `@import` at the top of
`globals.css`). 🟡 Not self-hosted, not subset, not preloaded (TD-8).

### 2.2 Type scale

Each token sets size / line-height / tracking / weight. Use the utility
(`text-h2`), never a raw size.

| Token           | Size | Line | Tracking | Weight | Use                                  |
| --------------- | ---- | ---- | -------- | ------ | ------------------------------------ |
| `display-2xl`   | 76px | 1.05 | -0.03em  | 700    | Home hero title                      |
| `display-xl`    | 60px | 1.1  | -0.025em | 700    | Post hero title                      |
| `display-lg`    | 48px | 1.1  | -0.02em  | 700    | Page hero, featured essay title      |
| `display-md`    | 40px | 1.1  | -0.02em  | 700    | Big numbers in tools and stats       |
| `h1`            | 36px | 1.15 | -0.02em  | 700    | First in-page heading                |
| `h2`            | 28px | 1.2  | -0.015em | 600    | Section heading                      |
| `h3`            | 22px | 1.3  | -0.01em  | 600    | Sub-section, card title              |
| `h4`            | 18px | 1.4  | -0.005em | 600    | Small heading                        |
| `h5`            | 16px | 1.4  | 0        | 600    | Card and panel titles in tools       |
| `body-lg`       | 18px | 1.65 | 0        | 400    | Intro paragraphs                     |
| `body`          | 16px | 1.6  | 0        | 400    | Default UI body                      |
| `body-sm`       | 14px | 1.55 | 0        | 400    | Card meta, secondary copy            |
| `caption`       | 12px | 1.5  | 0.02em   | 500    | Chips, byline meta. **The floor.**   |
| `mono`          | 14px | 1.55 | 0        | 400    | Inline code                          |

Below 640px the display and top heading sizes step down (`display-2xl` 40,
`display-xl` 36, `display-lg` 28, `h1` 26, `h2` 22) via `:root` overrides in
`tokens.css`.

Post body (`.prose-post`) is Source Serif 4 at 18px / 1.7.

### 2.3 Typographic defaults (set once, in the base layer)

- Headings: `text-wrap: balance`. Paragraphs, list items, captions and quotes:
  `text-wrap: pretty`.
- `table`, `time` and anything marked `data-numeric`: `font-variant-numeric:
  tabular-nums`. In tools, add the `tabular-nums` class to any number that changes
  or is compared.
- Every element with an `id` gets `scroll-margin-top: var(--space-20)` so anchored
  headings clear the header.
- Antialiased font smoothing; `text-size-adjust: 100%` so phones do not inflate text.
- Inputs are at least 16px on phones (`text-body md:text-body-sm` in tools) so iOS
  does not zoom the page on focus.

### 2.4 Measure

Post body `68ch` · UI prose `max-w-prose` (65ch) · display titles `max-w-display`
(18ch).

---

## 3. Spacing — 4px base

`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 20 · `-6` 24 · `-8` 32 · `-10` 40 ·
`-12` 48 · `-16` 64 · `-20` 80 · `-24` 96 · `-32` 128.

Use the matching Tailwind utility (`p-6` = `--space-6`). Related things sit closer
than unrelated things; a heading gets more space above it than below. If the value
you want is not on the scale, pause and ask before inventing one.

🟡 Component CSS still contains raw px values (TD-4).

---

## 4. Radius

| Token           | Px   | Use                                  |
| --------------- | ---- | ------------------------------------ |
| `--radius-sm`   | 4    | Inline code, focus-ring corner       |
| `--radius-md`   | 8    | Inputs, small controls               |
| `--radius-lg`   | 16   | Cards, thumbnails                    |
| `--radius-xl`   | 24   | Feature cards, hero portrait         |
| `--radius-pill` | 9999 | Buttons, chips                       |
| `--radius-full` | 50%  | Avatars, dots                        |

Nested radii are concentric: `outer = inner + padding`. A child never has a larger
radius than its parent.

---

## 5. Shadow

Two layers each: a tight contact shadow plus a soft ambient one. Never use
Tailwind's default `shadow-*` values; the `shadow-sm/md/lg/glow` utilities are
remapped to these tokens.

| Token           | Value | Use |
| --------------- | ----- | --- |
| `--shadow-sm`   | `0 1px 1px 0 rgb(15 23 42 / 0.03), 0 1px 2px 0 rgb(15 23 42 / 0.04)` | Subtle separation |
| `--shadow-md`   | `0 1px 2px 0 rgb(15 23 42 / 0.04), 0 4px 12px -2px rgb(15 23 42 / 0.07)` | Cards at rest |
| `--shadow-lg`   | `0 2px 4px -1px rgb(15 23 42 / 0.05), 0 12px 32px -8px rgb(15 23 42 / 0.12)` | Cards on hover, modals |
| `--shadow-glow` | `0 0 32px -4px rgb(217 119 6 / 0.25)` | Primary button hover |

Depth comes from shadow. Borders are for structure and state (dividers, selected,
focus), not for faking elevation.

---

## 6. Motion

### 6.1 Principles

1. **Motion answers a question.** It gives feedback (you pressed this), shows
   continuity (this came from there) or marks one deliberate moment (the hero
   arriving). Anything else is removed.
2. **Frequency sets the budget.** The more often something happens, the less it
   moves. Navigation and typing get almost nothing; a once-per-visit entrance may
   take 600ms.
3. **Move once, then be still.** Entrances play once. The only loop on the site is
   the aurora drift, and it is switched off on phones and touch devices.
4. **Content never waits for motion.** See the reveal contract in §6.3.
5. **Transform and opacity only.** Never animate `width`, `height`, `top`, `left`,
   margin or padding. Never `transition: all`.
6. **Things ease out.** Entrances and responses decelerate. No bounce, no elastic,
   nothing scaling up from zero.
7. **Reduced motion keeps the state change and drops the travel.** Handled globally
   (durations and delays collapse to ~0) and again in each component that hides
   content.

### 6.2 Tokens

```
--ease-out-quad     cubic-bezier(0.5, 1, 0.89, 1)    hover, colour, small responses
--ease-out-expo     cubic-bezier(0.16, 1, 0.3, 1)    entrances, presses, arrows
--ease-in-out-cubic cubic-bezier(0.65, 0, 0.35, 1)   the aurora loop only

--dur-instant   100ms   press feedback
--dur-fast      150ms   hover, colour, old page leaving
--dur-normal    250ms   small enters, new page arriving, lifts
--dur-slow      400ms   scroll reveal, image zoom
--dur-pageturn  600ms   the hero entrance (once per visit)

--stagger-step  60ms    gap between items in a staged entrance
--reveal-shift  12px    how far an entrance travels
```

Tailwind: `ease-out-quad | ease-out-expo | ease-in-out-cubic` and
`duration-instant | fast | normal | slow`. Do not use numeric `duration-300` etc.

### 6.3 The scroll-reveal contract

`<ScrollReveal>` (`src/components/motion/ScrollReveal.astro`) fades a block up 12px
over 400ms when it enters the viewport. It is the site's one scroll effect, and it
is built so it cannot hide content:

- **Visible by default.** Content is only hidden while `html.sr-on` is set. An
  inline script in `SiteShell` sets it before paint and **removes it again after
  2.5s if the reveal module never armed**. `<noscript>` forces everything visible.
- **No leftover transform.** A revealed block has no `transform`, so it never
  becomes a containing block for `position: fixed/sticky` children or traps
  `z-index` (the old version left `translateY(0)` on forever).
- **Tall blocks reveal.** The observer uses `threshold: 0` with an 8% bottom inset,
  so a block taller than a phone screen still fires.
- **Delay is clamped to 240ms** inside the component, whatever the caller passes.
  Prefer `delay={Math.min(i, 4) * 60}` so the intent is visible at the call site.
- **Focus reveals.** `:focus-within` shows a block immediately.
- **Reduced motion and print:** shown at once, no transition.

React islands cannot render an `.astro` component. They use `useReveal`
(`src/components/tools/vertical-slicer/useReveal.ts`), which drives the same
`.sr-reveal` / `.is-visible` classes from React state.

Use reveals for sections and short groups. Do not wrap form rows, editable lists or
anything the visitor is working in.

### 6.4 Patterns

| Pattern | Spec |
| --- | --- |
| **Hero entrance** | Home hero only. Each block has `class="hero-enter" style="--i:N"`; it rises 12px and fades in over 600ms, staggered by `--stagger-step`. The portrait settles from `scale(0.97)`; the two badges pop from `scale(0.92)` last. CSS keyframes, so it needs no script. Plays once. |
| **Button** | Hover (real pointers only): 1px lift + glow. Press: `scale(0.97)` in 100ms. A trailing icon leans 2px toward the destination. |
| **Arrow** | `<span class="arrow">→</span>` leans 3px on hover of its link or `.group`. |
| **Card lift** | `.card-interactive`: `translateY(-2px)` + `shadow-md → shadow-lg`, 250ms. |
| **Image zoom** | Cover inside a clickable card scales to `1.03` over 400ms. Never more. |
| **Underline grow** | `.link-underline`: 1.5px `--accent-500` rule grown with `scaleX` from the left, 250ms. Always on for the active nav link. |
| **Focus ring** | `outline: 2px solid var(--accent-600); outline-offset: 2px` on `:focus-visible`. Never removed without a replacement on the same element. |
| **Page turn** | Astro `<ClientRouter />` cross-fade: old page out in 150ms, new page in over 250ms. Navigation is the most frequent action on the site, so it is short. |
| **Aurora** | Two blurred radial blobs drifting on a 14s loop behind the home hero and the workshop spotlight. **Desktop with a fine pointer only**; below 1024px or on touch it is a still image. |
| **Reading progress** | 3px bar scaled with `scaleX`, driven by a scroll timeline where supported. |
| **Carousels** | Swiper, tablet and up only; phones get a plain list. Autoplay stops for visitors who prefer reduced motion. |
| **AI diagrams** | Reader-controlled SVG steps (Step, Play/Pause, Reset). Never autoplay, stop off-screen, static fallback without JavaScript. |
| **Glossary hints** | Card on hover or focus of a `/ai/glossary/#term` or `/homelab/glossary/#term` link in a post: a definition for AI terms; name, kind and a short spec list for homelab names. No animation; Escape dismisses; on touch the link just navigates. |

### 6.5 Phones and touch

Phones are where motion goes wrong, so these are rules, not suggestions:

- Every custom `:hover` rule that moves or lifts something is inside
  `@media (hover: hover)`, so nothing sticks after a tap. (Tailwind's `hover:` and
  `group-hover:` variants are already gated.)
- No continuously animating blurred layers (see Aurora).
- No scroll-linked JavaScript transforms. No parallax.
- `<html>` uses `overflow-x: clip`, not `hidden`, so sticky positioning and anchor
  scrolling keep working.
- Interactive elements set `touch-action: manipulation` and no tap highlight.
- Fixed elements (podcast dock, the `/future/` legend) add
  `env(safe-area-inset-*)`; the viewport meta sets `viewport-fit=cover`.
- Touch targets are at least 44×44px. 🟡 Not yet audited in the tools (TD-6).

### 6.6 Banned

- ❌ Parallax, scroll-jacking, scroll-snap on long pages.
- ❌ Any second infinite loop: pulsing dots or glows, floating badges, marquees,
  blinking cursors on static text.
- ❌ `transition: all`, animating layout properties, `will-change` left on.
- ❌ Bounce or elastic easing; anything scaling in from 0.
- ❌ Animated success checkmarks on routine actions; pulsing skeletons.
- ❌ Fade-up on every card of a long list. Reveal the section or cap the stagger.
- ❌ Motion on keyboard-driven or per-keystroke interactions.

---

## 7. Component primitives

Shared primitives live in `src/styles/interactions.css`; per-component styles in
`src/styles/components/*.css`. **Both are imported into the `components` cascade
layer**, so a Tailwind utility on the same element always wins:
`class="btn btn-ghost py-1.5 text-caption"` works without `!important`. New code
must not use `!` to override a primitive (🟡 45 older `!` overrides remain and are
now redundant, TD-5).

### 7.1 Button — `.btn`

Pill, 15px/600, `12px 20px`. Sizes: `.btn-sm` (`8px 16px`, 14px) and `.btn-lg`
(`14px 24px`, 16px).

| State    | `.btn-primary` | `.btn-secondary` | `.btn-secondary-inverse` | `.btn-ghost` |
| -------- | -------------- | ---------------- | ------------------------ | ------------ |
| rest     | bg `--accent-700`, white text | `--ink-700` border and text | `--ink-50` border and text | `--text-default` |
| hover    | bg `--accent-800`, glow, 1px lift | bg `--ink-700`, white text | bg `--ink-50`, `--ink-900` text | bg `--ink-100` |
| active   | bg `--accent-900`, `scale(0.97)` | bg `--ink-800` | — | bg `--ink-200` |
| disabled | bg `--ink-200`, text `--ink-400`, no shadow, no transform | same | same | same |

One primary button per view. Labels are a verb plus an object ("Read the essays").
Navigation is an `<a class="btn">`; actions are a `<button>`.

In the tools there are four further recipes, used as utilities (🟡 not yet
extracted to named classes, TD-2):

- **Text button** — `text-caption font-semibold text-accent-700 link-underline`.
- **Icon button** — `text-faint hover:text-accent-700`, always with an `aria-label`.
- **Bordered small** — `rounded-md border border-default bg-surface-raised px-3 py-1 text-caption hover:border-accent-600`.
- **Segmented / selectable** — same shape; selected is `border-accent-600 bg-accent-50 text-accent-700`.

### 7.2 Card

`--surface-raised`, `--radius-lg` (feature cards `--radius-xl`), `--shadow-md`.
Add `.card-interactive` when the whole card is a link. No cards inside cards.

### 7.3 Chip — `.chip`

Pill, 12px/500, `bg --ink-100` / `text --ink-700`. A linked chip hovers to
`--accent-50` / `--accent-700` with an `--accent-200` border. `.is-active` is
`--accent-50` with an `--accent-300` border. `.eyebrow-chip` is the filled label
used above foot sections (`--accent-100` / `--accent-700`).

### 7.4 Field — `.field`, `.field-label`, `.field-input`, `.field-textarea`

Label above the control, never a placeholder standing in for one. Input:
`--surface-raised`, `--border-strong`, `--radius-md`. Focus: `--accent-600` border
plus a 3px accent ring.

In the tools, every input, select and textarea uses `inputClass` / `selectClass` /
`textareaClass` exported from `src/components/tools/shared/ToolUi.tsx`. Do not
paste a local copy. They have a visible `focus-visible` outline.

❌ No error state exists yet (TD-7). When it is built: `--danger-600` border, the
message below the field in `--danger-700` with an icon, and focus moved to the
first error on submit.

### 7.5 Eyebrow — `.eyebrow`

12px, 500, uppercase, `0.12em` tracking, `--accent-700`. On dark:
`eyebrow text-accent-500`. For a neutral column label on dark:
`eyebrow text-on-inverse-muted`.

### 7.6 Nav link

`PrimaryNavigation` takes `tone="default"` (light header) or `tone="inverse"` (home
and workshop heroes). Hover and active text follow the contrast rule in §1.2; the
underline is `.link-underline`.

### 7.7 Post cards and rows

- **Covers are generated at 21:9, thumbnails at 16:9, with the title drawn into the
  left half.** So thumbnail slots are `aspect-[16/9]` (no crop), and a slot that
  must crop anchors on the artwork side (`object-right`), never the middle.
- **Featured essay** (home): 5/12 artwork, 7/12 text. Chips, `display-lg` title,
  3-line excerpt, date · reading time · "Read essay →".
- **Compact card**: 16:9 thumb, category chip, `h4` title, date.
- **Index row** (`/blog/page/N/`, `/category/…`): `1fr 240px` grid on `md+`, title
  block left, 16:9 thumbnail right (hidden on phones), hairline between rows.
- **`PostCard`** (`src/components/blog/PostCard.astro`): used by `RelatedPosts`.
- Reading time is always `estimateReadMinutes(post.body)`. Never a hardcoded number.

### 7.8 Post page pieces (`src/components/blog/`)

`PostHero` (display-xl title, `AuthorByline`, optional cover) · `ShareRow` ·
`SeriesNavStrip` (sunken band, current chip filled `--accent-700`) ·
`CodeBlockEnhancements` · `ImageZoom` (native dialog, no animation) ·
`AuthorBioCard` · `SeriesContinueBlock` · `PrevNextPosts` · `RelatedPosts`
(suppressed on series posts) · `DisqusComments` · `PodcastPlayer` ·
`SindriEarlyAccess` (after the body, on posts tagged `sindri`; links to Tokdio's
waiting list with this site and the post's path, so sign-ups are credited).

❌ `TableOfContents`, `Breadcrumbs` and `CompaniesStrip` exist as files but are not
rendered anywhere (TD-10).

### 7.9 Footer

Inverse surface. A centred call to action (eyebrow, headline with one amber word
and a scribble mark, lede, one primary button) over a still amber glow, then three
columns: Topics (chips), Courses, and Tools in two balanced sub-columns. Then the
Daydream strip — the only entry point to `/future/` — and the meta row.

---

## 8. Page archetypes

```
HOME
 HomepageHero                 inverse   aurora, staged entrance
 CurrentRoleStrip             base      the journey timeline
 NowFocus                     sunken    three cards
 RecentEssaysList             base      featured essay + four compact cards
 WorkshopSpotlight            inverse
 LatestPodcast                sunken
 OwnYourStackSpotlight        base
 SeriesShowcase               sunken
 RecentTechnicalPostsCarousel base
 ClientTestimonialsCarousel   inverse
 NewsletterSignup             base
 SiteFooter                   inverse
```

**No two adjacent sections share a tone.** Adding a section means re-checking the
neighbours.

```
ESSAYS INDEX        page intro · SeriesStrip · index rows + PostsSidebar · Pagination
ESSAY DETAIL        ReadingProgressBar · PostHero · [SeriesNavStrip] · [PodcastPlayer]
                    · body (Source Serif, 68ch) · AuthorBioCard
                    · [SeriesContinueBlock] · PrevNextPosts · [RelatedPosts] · comments
SMALL PAGE          About, Contact, Works, Resume, Terms, 404: page hero (eyebrow,
                    display-lg, lede) then single-column bands
FUTURE (/future/)   page hero · sunken band of themed rows · base band change log;
                    kind marks dot / diamond / square; the one page using --wish-*
TOOL (/tools/*)     page hero · one React island; all controls from shared/ToolUi
```

🟡 Course, workshop, series, glossary, usage and presentations pages follow the
small-page pattern loosely and have no written archetype yet (TD-11).

---

## 9. Accessibility baseline

- **Contrast:** all text ≥ 4.5:1 (large text 3:1); non-text marks ≥ 3:1. Checked
  against the real background, including dark and tinted surfaces.
- **Hover and focus never reduce contrast.**
- **Focus:** every interactive element shows `:focus-visible`.
- **Keyboard:** everything reachable and operable; native elements before ARIA;
  icon-only buttons have an `aria-label`.
- **Motion:** §6. Reduced motion is honoured globally and per component.
- **Structure:** `<header>`, `<main>`, `<footer>` on every page; headings descend
  one level at a time.
- **Images:** meaningful `alt`, or `alt=""` when the adjacent text already says it.
- **Color is never the only signal.**
- **Zoom is never disabled.**

---

## 10. Where styles go

- **Tailwind utilities on the markup** — first choice for one to six tokens of
  spacing, type, color or alignment that are not reused.
- **`src/styles/components/<name>.css`** — pseudo-elements, keyframes, gradients,
  complex descendant selectors, or a rule shared widely enough to deserve a name.
  Import it in `globals.css` **with `layer(components)`**.
- **`src/styles/vendor/<lib>.css`** — selectors that target a third-party widget.
  Unlayered on purpose, so they win.
- **Scoped `<style>` in an `.astro` file** — styles that belong to exactly one
  component. These are unlayered and beat the primitives.

Cascade order, lowest to highest: `theme` → `base` → `components` → `utilities` →
unlayered (scoped and vendor styles).

No CSS-in-JS, `styled-components`, Emotion, UnoCSS or CSS Modules. React is for
islands only.

**Extending the system**

- New token → `tokens.css` + the `@theme` block if it needs a utility + this file,
  in one commit.
- New component state → document it in §7 before shipping.
- New home section → check the tone sequence in §8.
- New page shape → add it to §8.

---

## 11. Finish gate

Before calling a visual change done, answer each in a line:

1. **Rendered?** Looked at it at ~390px and ~1440px. A passing build is not a
   looked-at page.
2. **Tokens?** No new hex, px or ms; nothing off the scale.
3. **States?** Empty, loading, error, long content, and success where there is a
   submit.
4. **Contrast?** Lowest text contrast on the screen, and against which surface.
5. **Keyboard?** Tabbed through; focus visible everywhere.
6. **Motion?** Checked with reduced motion on; nothing hidden without it; nothing
   new that loops.
7. **Phone?** No horizontal scroll, no hover-only affordance, targets ≥ 44px.
8. **Honest limits.** Say what was not rendered or tested.

---

## 12. Known gaps

Stable IDs; do not renumber.

| ID | Gap |
| --- | --- |
| TD-1 | 🟡 Some components still hardcode hex (`UsageDashboard.tsx` most of all; also the workshop page's window dots, resume print styles, `PodcastDock`). |
| TD-2 | 🟡 The four tool button recipes in §7.1 are repeated utility strings, not named primitives. |
| TD-3 | ⚠️ `callouts.css` and the code-diff colours do not use the status tokens. |
| TD-4 | 🟡 Raw px values remain in component CSS (footer, testimonials, search, author card). |
| TD-5 | 🟡 About 45 `!important` utility overrides on `.btn` predate the cascade layer and are now unnecessary. |
| TD-6 | 🟡 44px touch targets not audited in the tools; some icon buttons are smaller. |
| TD-7 | ❌ Field error state; the newsletter form has no inline validation. |
| TD-8 | 🟡 Fonts are loaded from Google Fonts by `@import`: not self-hosted, subset or preloaded. |
| TD-9 | ❌ Dark mode (decision due 2026-12-31). |
| TD-10 | ❌ `TableOfContents`, `Breadcrumbs`, `CompaniesStrip` are unused files: wire or delete. |
| TD-11 | 🟡 No written archetype for course, workshop, series, glossary, usage and presentations pages. |
| TD-12 | 🟡 A few literal durations remain where a token does not fit (journey line draw, carousel `speed`). |
| TD-13 | 🟡 Home has two inverse feature bands (workshop, testimonials) plus the hero and footer; four dark bands is the ceiling. |
