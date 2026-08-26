# InBody frontend — design & agent guide

Read this before changing UI or adding features.

## What this project is

Headless Next.js (App Router) site for **InBody**, driven by WordPress (WPGraphQL + ACF + Gravity Forms).

Homepage sections (top → bottom): Hero → Sectors → Model CTA → Blog teaser → Contact form.

Product detail: `app/product/[slug]/` — CPT-driven; sections live under `components/product/` (Hero → Intro → Feature grid; more to follow).

Shared chrome: Navbar / mega menu, Footer.

## Stack notes

- Next.js 16 — APIs may differ from older docs. Check `node_modules/next/dist/docs/` when unsure.
- Tailwind v4 + tokens in `app/globals.css`.
- Font: **Lato** (300 / 400 / 700 / 900) via `next/font`.
- Data: `lib/graphql/*` and `lib/gravity-forms/*`. Forms submit through `/api/gravity-forms/submit`.

## Brand colors

| Token | Hex | Use |
|-------|-----|-----|
| `primary` | `#971B2F` | Brand red — logos, highlights, CTAs, active states |
| `ink` | `#4B4F5A` | Default body / UI text |
| `ink-muted` | `#6D717A` | Secondary / supporting copy |
| `icon` | `#3A3B3A` | Icon default |
| `surface-muted` | `#F3F4F6` | Soft panels (e.g. contact form band) |
| `border` | `#E5E6E8` | Default borders |
| white | `#FFFFFF` | Page background |

Form controls also use `#D1D2D4` border and label color `#474745` where specified.

Idle / soft bands often use:

`linear-gradient(139deg, #F6F7F9 0%, #E8E8EA 49.84%, #F6F7F9 100.33%)`

## Typography

Use the existing scale classes — don’t invent one-off sizes unless matching a design file.

- `.text-h1` … `.text-h4` — headings (weight 700 by default)
- `.text-body` — body (weight 300)
- `.text-button` — buttons (weight 700)
- Mega / footer helpers: `.text-mega-heading`, `.text-mega-item`, etc.

Common pattern: light ink copy + **bold primary** highlight word(s).

## Layout & chrome

- Max width: `--container-max` (`90rem`) via `Container` / `.site-container`
- Horizontal padding: `--container-px` (grows by breakpoint)
- Button radius: `--button-radius` (`5px`)
- Card / panel corners on homepage: often `20px`
- Mega menu bottom radius: `10px`
- Heroes under the nav: fixed navbar + `<HeroNavTone fill="…" />` + `.hero-under-nav`. Nav is truly transparent over the hero (default ink/red colors); solid white after scroll / mega / search / mobile menu. Non-hero pages keep a spacer under the fixed bar.

## Shadows

- Navbar: `--navbar-shadow` / `shadow-navbar`
- Mega / search panels: `--mega-shadow` / `shadow-mega`
- Blog cards: `0 0 10px rgba(37, 37, 37, 0.1)`

Keep shadows soft. Don’t stack heavy multi-layer glow.

## Motion

- Fast UI: `--duration-fast` (160ms)
- General UI: `--duration-ui` (200ms)
- Buttons / card hovers: `--duration-button` (300ms)
- Easing: `--ease-out`, `--ease-button`

Respect `prefers-reduced-motion`. Prefer existing `Reveal` / section patterns over new animation systems.

## Components to reuse

- `Container`, `Button` (`components/ui/Button.tsx`)
- `Reveal` for scroll-in
- Gravity Forms: `lib/gravity-forms` + `components/gravity-forms/GravityForm.tsx` (don’t hardcode field order — render by GF `type`)
- Homepage data loaders live under `lib/graphql/`

## Content source of truth

- Copy / media / form IDs come from WordPress (ACF / GF). Don’t hardcode marketing copy that already has fields.
- Decode HTML entities from GF/ACF strings (`decodeHtmlEntities`).
- Select options: use choice **`value`** for the option value; decode **`text`** for display.
- Empty WP image alts: temporary fallback + a short TODO is fine until Media Library is filled.

## Comments (important)

- One short file header is enough for most files.
- Comment only when the *why* isn’t obvious (quirks, WP schema oddities, intentional layout math).
- Do **not** narrate every block (“Mobile slider”, “Desktop grid”, “Fetch data…”) or leave long AI-style essays.
- Don’t leave speculative TODOs that aren’t real follow-ups.

## What not to do

- Don’t add form libraries unless asked (`react-hook-form`, etc. aren’t in the stack).
- Don’t purple/gradient “AI default” looks — stick to InBody red + ink + muted surfaces.
- Don’t add cards/shadows/pills everywhere; match existing sections.
- Don’t break the Next.js block in `AGENTS.md` — `next dev` may rewrite it. Put extra agent rules in this file or *below* that block.
