# design-sync notes

## Repo shape
- This repo is a Next.js **app**, not a published component package: no `main`/`module`/`exports` in `package.json`, no `dist/`, no Storybook.
- Synced as the `package` shape in **synth-entry** mode: the converter derives the component list by scanning `components/**/*.tsx` for PascalCase value exports (no `.d.ts`, so prop types are weaker than a real build would give).
- `srcRoot` auto-detects to `components/` (no `cfg.srcDir` override needed) — groups come from subdirectories: `ui`, `sector`, `product`, `product-overview`, `gravity-forms`; everything directly under `components/` groups as `general`.

## Styling source — must be regenerated before each build
- Tailwind v4 (`@import "tailwindcss"` in `app/globals.css`) only contains token custom properties + directives — it has NO compiled utility classes. The converter needs the **compiled** CSS (the actual utility rules + `@font-face`), which only exists after `npm run build`.
- Before running `package-build.mjs` (first sync or any re-sync), run:
  ```sh
  npm run build
  mkdir -p .design-sync/.cache/static/chunks .design-sync/.cache/static/media
  cp .next/static/chunks/*.css .design-sync/.cache/static/chunks/app.css
  cp .next/static/media/*.woff2 .design-sync/.cache/static/media/ 2>/dev/null
  ```
  The CSS chunk's `@font-face` `url()`s are relative (`../media/...`), which is why the cache mirrors the `chunks/` + sibling `media/` layout instead of flattening.
  The hashed filename under `.next/static/chunks/` changes every build — that's why `cfg.cssEntry` points at the stable cache copy (`.design-sync/.cache/static/chunks/app.css`) instead of the hashed path directly.

## `process is not defined` — required bundle patch, every build
- `next/image`/`next/link`'s client runtime reads `process.env.__NEXT_*` flags assuming webpack's `DefinePlugin` already substituted them at Next's own build time. esbuild doesn't do that substitution, so the bare `process` global doesn't exist in the browser and the **entire shared `_ds_bundle.js` IIFE throws before any component attaches to `window`** — this crashed all 80/80 components (`[BUNDLE_EXPORT]` + `[RENDER_ERRORS]`), not just the ones that touch `process` directly.
- Fix is **required on every build** (including re-syncs) — this isn't a local dev-only workaround, it's required for the *shipped* bundle too, since the real claude.ai/design runtime doesn't provide `process` either:
  ```sh
  node .design-sync/postbuild.mjs ./ds-bundle/_ds_bundle.js
  ```
  Run this immediately after every `package-build.mjs` (or `resync.mjs`) invocation, before `package-validate.mjs`. It inserts a `window.process = window.process || {env:{}}` shim as line 2 of `_ds_bundle.js` (after the `@ds-bundle` header, which must stay line 1) and re-stamps `_ds_sync.json`'s `bundleSha12` to match the patched file (the build script computes that hash before the patch, so skipping the re-stamp trips `_ds_sync.json is stale`).
  Script lives at `.design-sync/postbuild.mjs` (durable, committed) — NOT in `.ds-sync/` since that directory is blown away and re-copied from the skill on every re-sync.
- Also fixed two of our own real source files that made this worse: `lib/graphql/client.ts` threw `Error("Missing NEXT_PUBLIC_WORDPRESS_API_URL")` at **module scope** (import time, not call time) when the env var was absent — moved the throw into `fetchGraphQL()` itself. `lib/wordpress.ts` also read `process.env` unguarded. Both now check `typeof process !== "undefined"` first. Real app behavior is unchanged (the env var is always set via `.env.local` there); this only stops the module from crashing when `process` doesn't exist at all (true in the browser, true in esbuild's bundle).

## Re-sync risks
- The cache copy above is NOT committed (gitignored) — a fresh clone or a re-sync after `.next` is cleaned must re-run the copy step before the converter, or `[CSS_PLACEHOLDER]`/missing-fonts will fire.
- No `.d.ts` exists, so `componentSrcMap`/`dtsPropsFor` overrides may be needed per-component if generic extraction is too weak — check `[DTS_PARSE]`/`[DTS_STYLE_SYSTEM]` warnings on each build.
- Several components (`ProductGatedForm`, `GravityForm`, anything using the GraphQL client in `lib/graphql/*`) fetch data or submit forms — these are strong `cfg.overrides.<Name>.skip` or provider-wrap candidates; expect to triage these in the self-heal loop.
- If any OTHER Next.js-internal `process.env.*` read ever surfaces as a new render crash (not just the `__NEXT_*` ones already covered by the blanket shim), it's almost certainly still covered — the shim defines `process.env` as an empty object, so any property read returns `undefined` (falsy) rather than throwing. Only a bare `process.something` (not `.env`) read would still crash; none seen so far.

## Navbar — deferred, not authorable without forking Next.js internals
- `Navbar` calls `usePathname()`/`useRouter()` from `next/navigation`, which read React context objects (`PathnameContext`, `AppRouterContext`) that only exist inside Next's own App Router tree. Outside it (this esbuild bundle, no Next runtime) they throw, so an authored `<Navbar />` preview hard-crashes (`[RENDER] root empty`) instead of falling back gracefully.
- The unauthored floor card already handles this fine — the generated wrapper's crash-prevention try/catch falls back to the typographic block, which is what it's for. Authoring a real preview would require importing Next's private `next/dist/shared/lib/app-router-context.shared-runtime` contexts and faking a router — fragile across Next versions, not worth it for one nav bar. Left as a floor card; revisit only if someone wants to invest in a proper router mock.
- `MegaMenu`, `MobileNav`, `SlideDown` etc. (the pieces Navbar composes) don't call these hooks themselves — only read props — so they authored fine.

## Known render warns (non-blocking, `bad: false` in `.render-check.json`)
- 24 unauthored icon/logo components render for real (not the typographic floor card) but paint little/nothing at default size with no composing context: AcademyIcon, AnalyzersIcon, BlogIcon, BloodPressureIcon, ClinicalIcon, CompanyIcon, DownloadIcon, DynamometerIcon, FollowUsIcon, HowItWorksIcon, InBodyLogo, InstagramIcon, KioskIcon, LinkedInIcon, PhoneIcon, PinIcon, SearchIcon, SectorDownIcon, SectorUpIcon, SoftwareIcon, SubscribeIcon, SupportIcon, TestimonialQuoteIcon, WellnessIcon. Expected and accepted — these are deliberately left as floor cards per the user's preview-scope choice; authorable incrementally on any later re-sync.
- Separately, 8 unauthored icons stay flagged `bad: true` (PNG <5KB, genuinely tiny — e.g. a 15×11 icon in a 900×700 capture viewport compresses to a near-blank PNG regardless of correctness): ArrowIcon, ChevronIcon, CloseIcon, ColumnIcon, FacebookIcon, MenuIcon, PlaceholderIcon, YouTubeIcon. `Button` and `FooterMark` — the two that were also `bad: true` before authoring — cleared once their previews were authored.

## Preview-authoring run (first sync) — scope, deferrals, config overrides
40 components were scoped for authored previews (core UI blocks, chosen by the user over "author everything" or "floor cards only"); 38 ended up authored and graded `good`, 2 deferred as floor cards:
- **HeroNavTone** — always returns `null`. It's a side-effect-only component (sets `document.documentElement` dataset attributes + scrolls to top so the sticky navbar can go transparent over a hero) with nothing visual to preview. Not a bug — just not a visual component. Leave unauthored.
- **Navbar** — see the dedicated section above (needs `next/navigation`'s App Router context, which doesn't exist in this bundle).

**`cfg.overrides` entries added and why** (all in `.design-sync/config.json`):
- `Button: {"cardMode": "column"}` — its `Sizes` story (3 buttons side by side) rendered wider than the default card grid cell.
- `MegaMenu: {"cardMode": "single", "viewport": "1100x520"}` — its root is `hidden lg:block` (desktop-only by design); needs a capture viewport ≥1024px wide or it renders nothing.
- `SectorStats: {"cardMode": "single", "viewport": "1100x700"}` — its hotspot markers (the component's signature visual) only render at `min-width: 1024px` via `matchMedia`, same class of issue as MegaMenu.
- `ProductHealthCorner`, `ProductParameters: {"cardMode": "column"}` — wide multi-column sections cropped by the default card width.
- `SectorIntro: {"cardMode": "single", "viewport": "900x1000"}`, `SectorStory: {"cardMode": "single", "viewport": "900x1100"}` — **not an animation/opacity issue, despite how it first looks.** `package-capture.mjs` takes a non-full-page viewport screenshot capped at 900×700 by default. Below the `lg` (1024px) breakpoint these components' two-column grid stacks to one column (image, then a `<Reveal>`-wrapped text panel below it); image + text together comfortably exceed 700px, so the text panel was silently cropped out of the raw per-cell screenshot — it LOOKED like the text had near-zero opacity (a thin sliver of its top edge peeking in), which strongly suggested a CSS-transition/`prefers-reduced-motion` timing bug. It wasn't: a direct Playwright DOM inspection showed the text fully opaque (`opacity: 1`, `is-visible` class applied, full text in `innerText`) the whole time — only the capture viewport was too short. **If a future component shows "content exists in `.render-check.json`'s `texts` field but is invisible/missing in the capture screenshot," check viewport height cropping before chasing animation timing** — it's a cheaper and more likely explanation than it first appears.
- `Reveal` itself (the wrapper component) DOES correctly support `prefers-reduced-motion` via a direct `window.matchMedia` check (not just a CSS `@media` rule) — if a real animation-timing issue ever shows up again, patching `window.matchMedia` in the preview file (see git history on this file for the exact pattern, since removed as unnecessary here) is a legitimate fix for JS-driven state, but note it does NOT affect pure-CSS `@media (prefers-reduced-motion)` rules — those need `page.emulateMedia()` at the Playwright level, which isn't available from inside an authored preview.

**Other fixes along the way:**
- `Hero`'s rotating headline word (`useRotatingWord`) types character-by-character; a static screenshot caught it mid-type (`"clini|"` instead of `"clinics"`). Fixed by patching `window.matchMedia` inside `.design-sync/previews/Hero.tsx` to force `prefers-reduced-motion: reduce` — `Hero` checks this via JS state only (no CSS transition involved), so the patch is clean and sufficient here (unlike the Reveal/viewport case above).
- The YouTube video ID `dQw4w9WgXcQ` is region/embed-blocked and renders oEmbed's "video unavailable" fallback card instead of a real embed — use `aqz-KE-bpKQ` (Big Buck Bunny, Blender Foundation's own channel) for any future video-embed story instead.
- `ProductGatedForm`/`ContactFormBlock`/`GravityForm` all take already-fetched data as props and only call `fetch()` on user-initiated submit — none fetch at render time, so all authored cleanly with mock data despite initially looking like fetch-blocker candidates.
- All image `src` props across previews use either inline `data:image/svg+xml`/`data:image/png` placeholders or same-origin paths that 404 fast (no external network wait) — except `OEmbedVideo`, which inherently needs a real YouTube/Vimeo URL to demonstrate the actual embed (confirmed the sandbox has outbound network access for this).
