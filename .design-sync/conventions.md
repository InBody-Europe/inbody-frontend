## InBody Frontend — conventions

**No root wrapper required.** These components read no React context and need no provider — import and render directly. `Container` (not a provider) is the standard width/padding wrapper used around page sections; most top-level blocks (`Hero`, `ProductHero`, `SectorHero`, etc.) already include their own `Container` internally, so don't double-wrap unless building a bare custom section. Fonts are self-contained in the bundle (`font-sans`, Lato) — no runtime font loader needed.

**Styling idiom: Tailwind utility classes, plus a small set of hand-rolled "semantic" classes shaped like Tailwind utilities.** Compose with real utility classes in `className` — never invent CSS or inline styles for anything these cover:

- *Color* (from the real design tokens, real Tailwind utilities): `text-primary` / `bg-primary` / `border-primary` (brand red `#971B2F`), `text-ink` / `text-ink-muted` (body text grays), `text-icon`, `bg-surface-muted`, `border-border`, `bg-white`. These generate from `@theme` tokens in `styles.css`'s import closure — use them exactly as named, don't guess new color names.
- *Typography — NOT standard Tailwind font-size utilities, even though they look like it*: `text-h1`/`text-h2`/`text-h3`/`text-h4` (responsive heading sizes), `text-body`, `text-button`, `text-mega-heading`, `text-mega-item`. These are hand-authored classes (each sets `font-size` + a matched `line-height` off custom properties that change per breakpoint) — use them for any heading/body/button text instead of arbitrary `text-[Npx]` values. Weight is layered separately: default body weight is light (300); use `font-[700]` for bold emphasis (see `HeadingHighlight`) or Tailwind's standard `font-medium`/`font-semibold` elsewhere.
- *Motion*: duration/easing are CSS custom properties consumed via Tailwind's arbitrary-value syntax, e.g. `transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]` (160ms, the standard hover/focus speed) or `duration-[var(--duration-button)] ease-[var(--ease-button)]` (300ms, button-specific). Always pair with `motion-reduce:transition-none` — every interactive component in this DS does.
- *Shape*: buttons use `rounded-[var(--button-radius)]` (5px), cards/panels commonly use `rounded-[20px]`.

**Where the truth lives.** `styles.css` (root) is the complete style entry — its `@import` closure is everything a rendered design receives, including the scraped token/typography CSS above. Each component ships its own `<Name>.prompt.md` (composition guidance + realistic example, derived from this DS's own authored previews where one exists) and `<Name>.d.ts` (exact prop shape) — read both before composing with an unfamiliar component, especially for data-shaped props (e.g. `ProductHero`'s `cta`/`image` objects, `SectorStory`'s `cards` array) where the prop names aren't guessable from the component name alone.

**Example** — a realistic composed section, in this DS's actual idiom:

```tsx
import { Container } from "inbody-frontend";
import { Button } from "inbody-frontend";

function PromoSection() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <Container className="text-center">
        <h2 className="text-h2 font-medium text-ink">
          Precision body composition
          <span className="font-[700] text-primary"> for every body</span>
        </h2>
        <p className="text-body text-ink-muted mt-4 max-w-2xl mx-auto">
          Objective, repeatable data your patients can see for themselves.
        </p>
        <div className="mt-7">
          <Button href="/product-overview" size="lg">
            Explore devices
          </Button>
        </div>
      </Container>
    </section>
  );
}
```
