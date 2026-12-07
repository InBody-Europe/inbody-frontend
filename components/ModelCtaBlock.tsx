"use client";

// Homepage model CTA — heading + cycling product image.
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import type { ModelCtaBlockProps } from "@/lib/graphql/model-cta";

const ROTATE_MS = 6500;
const EXIT_MS = 600;
const ENTER_MS = 700;
const IDLE_GRADIENT =
  "linear-gradient(139deg, #F6F7F9 0%, #E8E8EA 49.84%, #F6F7F9 100.33%)";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function ModelCtaBlock({
  headingLineStart,
  headingHighlight,
  headingLineEnd,
  cta,
  products,
  background = null,
  highlightColor,
}: ModelCtaBlockProps) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(
    reduced || products.length === 0 ? null : 0,
  );
  const [incomingIn, setIncomingIn] = useState(false);
  const [entered, setEntered] = useState(reduced);
  const indexRef = useRef(0);
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [bandTop, setBandTop] = useState(48);
  const [imagePull, setImagePull] = useState(0);

  indexRef.current = index;

  // First product: slide in on load, then hand off to the normal active state.
  useEffect(() => {
    if (reduced || products.length === 0) {
      setEntered(true);
      setIncomingIndex(null);
      setIncomingIn(false);
      return;
    }

    let settleTimer = 0;
    const enterRaf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setIncomingIn(true);
      });
    });

    settleTimer = window.setTimeout(() => {
      setIncomingIndex(null);
      setIncomingIn(false);
      setEntered(true);
    }, ENTER_MS + 80);

    return () => {
      window.cancelAnimationFrame(enterRaf);
      window.clearTimeout(settleTimer);
    };
  }, [products.length, reduced]);

  useEffect(() => {
    if (!entered || reduced || products.length <= 1) return;

    let exitTimer = 0;
    let settleTimer = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;

      const from = indexRef.current;
      setLeavingIndex(from);
      setIncomingIndex(null);
      setIncomingIn(false);

      exitTimer = window.setTimeout(() => {
        if (cancelled) return;

        const next = (from + 1) % products.length;
        indexRef.current = next;
        setIndex(next);
        setLeavingIndex(null);
        setIncomingIndex(next);
        setIncomingIn(false);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!cancelled) setIncomingIn(true);
          });
        });

        settleTimer = window.setTimeout(() => {
          if (cancelled) return;
          setIncomingIndex(null);
          setIncomingIn(false);
        }, ENTER_MS);
      }, EXIT_MS);
    };

    const interval = window.setInterval(tick, ROTATE_MS);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(settleTimer);
    };
  }, [entered, products.length, reduced]);

  useEffect(() => {
    const section = sectionRef.current;
    const copy = copyRef.current;
    const image = imageRef.current;
    if (!section || !copy || !image) return;

    const update = () => {
      const desktop = window.matchMedia("(min-width: 1024px)").matches;

      if (!desktop) {
        const sectionRect = section.getBoundingClientRect();
        const copyRect = copy.getBoundingClientRect();
        const top = Math.max(0, copyRect.top - sectionRect.top - 24);
        setBandTop(top);
        setImagePull(0);
        return;
      }

      // Jersey sticks up above the band; band starts partway down the product.
      const stickOut = Math.round(image.offsetHeight * 0.28);
      const pull = Math.max(64, stickOut);
      setBandTop(pull);
      setImagePull(pull);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    observer.observe(copy);
    observer.observe(image);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [products.length]);

  const heading = (
    <>
      {headingLineStart}
      <HeadingHighlight className="font-[700]">
        <span
          className={highlightColor ? undefined : "text-primary"}
          style={highlightColor ? { color: highlightColor } : undefined}
        >
          {headingHighlight}
        </span>
      </HeadingHighlight>
      {headingLineEnd ? ` ${headingLineEnd}` : null}
    </>
  );

  const bandStyle = background
    ? {
        top: bandTop,
        backgroundImage: `url(${background.src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }
    : {
        top: bandTop,
        background: IDLE_GRADIENT,
      };

  return (
    <section
      ref={sectionRef}
      className="model-cta-block relative overflow-x-clip bg-white"
      aria-labelledby="model-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-[top] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none"
        style={bandStyle}
        aria-hidden
      />

      <div
        className="relative z-10 pt-10 transition-[padding-top] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none sm:pt-12 lg:pt-0"
        style={imagePull ? { paddingTop: imagePull } : undefined}
      >
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
            <Reveal className="relative z-20 flex min-w-0 flex-col justify-center pb-2 text-center sm:pb-4 lg:py-12 lg:text-left">
              <div ref={copyRef}>
                <h2
                  id="model-cta-heading"
                  className="text-[length:var(--text-h2)] leading-[var(--text-h2-lh)] font-[300] text-ink"
                >
                  {heading}
                </h2>

                {cta ? (
                  <div className="mt-6 flex justify-center sm:mt-8 lg:justify-start">
                    <Button href={cta.url} target={cta.target} variant="primary">
                      {cta.title}
                    </Button>
                  </div>
                ) : null}
              </div>
            </Reveal>

            <Reveal
              from="right"
              delay={160}
              className="relative z-10 self-end"
            >
              <div
                ref={imageRef}
                className="model-cta-stage relative mx-auto h-[min(22rem,78vw)] w-full max-w-sm transition-[margin-top] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none sm:h-[min(26rem,70vw)] sm:max-w-md lg:mx-0 lg:h-[32rem] lg:max-w-full"
                style={imagePull ? { marginTop: -imagePull } : undefined}
                aria-hidden={products.length === 0}
              >
                {products.map((product, productIndex) => {
                  const isLeaving = !reduced && leavingIndex === productIndex;
                  const isIncoming = !reduced && incomingIndex === productIndex;
                  const isActive =
                    index === productIndex && !isLeaving && !isIncoming;

                  return (
                    <div
                      key={product.id}
                      className={[
                        "model-cta-product absolute inset-x-0 bottom-0 top-0",
                        isActive ? "is-active" : "",
                        isLeaving ? "is-leaving" : "",
                        isIncoming ? "is-incoming" : "",
                        isIncoming && incomingIn ? "is-in" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <Image
                        src={product.image.src}
                        alt={product.image.alt}
                        width={product.image.width}
                        height={product.image.height}
                        unoptimized
                        sizes="(max-width: 1023px) 90vw, 42vw"
                        className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto max-w-full object-contain object-bottom"
                        priority={productIndex === 0}
                      />
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
