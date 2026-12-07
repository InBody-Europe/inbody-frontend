"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/Container";
import { HeroNavTone } from "@/components/HeroNavTone";
import type { HomepageHero } from "@/lib/graphql/homepage";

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

function useRotatingWord(words: string[], enabled: boolean) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(enabled ? "" : (words[0] ?? ""));
  const [phase, setPhase] = useState<"typing" | "holding" | "leaving">("typing");

  useEffect(() => {
    if (!enabled || words.length === 0) {
      setText(words[0] ?? "");
      setPhase("holding");
      return;
    }

    const word = words[index % words.length];

    if (phase === "typing") {
      if (text === word) {
        if (words.length <= 1) return;
        const hold = window.setTimeout(() => setPhase("holding"), 80);
        return () => window.clearTimeout(hold);
      }

      const next = text.length + 1;
      const char = word[text.length] ?? "";
      const pause = /[aeiou]/i.test(char) ? 22 : 0;
      const first = text.length === 0 ? 70 : 0;
      const delay = 52 + pause + first + Math.random() * 36;

      const timer = window.setTimeout(() => setText(word.slice(0, next)), delay);
      return () => window.clearTimeout(timer);
    }

    if (phase === "holding") {
      const timer = window.setTimeout(() => setPhase("leaving"), 2400);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setText("");
      setIndex((current) => (current + 1) % words.length);
      setPhase("typing");
    }, 480);

    return () => window.clearTimeout(timer);
  }, [enabled, index, phase, text, words]);

  return { text, leaving: phase === "leaving" };
}

export function Hero({ headingIntro, rotatingWords, cta, image }: HomepageHero) {
  const reducedMotion = usePrefersReducedMotion();
  const { text: typed, leaving } = useRotatingWord(rotatingWords, !reducedMotion);
  const longestWord = rotatingWords.reduce((longest, word) => (word.length > longest.length ? word : longest), "");
  const headingLabel = rotatingWords[0]
    ? `${headingIntro} ${rotatingWords[0]}`
    : headingIntro;
  const intro = headingIntro.trim();
  const introBreak = intro.match(/^(.*\s)(\S+)$/);
  const introLead = introBreak?.[1] ?? `${intro} `;
  const introTail = introBreak?.[2];
  const imageLift = image ? `${(17 / image.height) * 100}%` : "0%";

  const rotatingWord =
    rotatingWords.length > 0 ? (
      <span className="inline-grid align-baseline font-bold text-primary" aria-hidden>
        <span className="invisible col-start-1 row-start-1">{longestWord}</span>
        <span className={`hero-word col-start-1 row-start-1 ${leaving ? "is-leaving" : ""}`}>
          {typed}
          {reducedMotion || leaving ? null : <span className="hero-caret" />}
        </span>
      </span>
    ) : null;

  return (
    <section
      className="hero-shell hero-under-nav relative overflow-hidden min-h-[100dvh] [@media(max-height:540px)]:min-h-0"
      aria-label="Introduction"
    >
      <HeroNavTone fill="#67767f" />
      <div className="hero-gradient pointer-events-none absolute" aria-hidden />

      <Container className="relative z-10 flex min-h-[inherit] flex-col pt-[calc(var(--navbar-height)+1.25rem)] lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-1 lg:gap-x-8 lg:pt-[var(--navbar-height)] xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:gap-x-16">
        <div className="hero-copy mx-auto flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center py-8 text-center sm:py-10 lg:mx-0 lg:items-start lg:py-8 lg:text-left">
          <h1
            className="hero-enter hero-heading font-light text-white"
            aria-label={headingLabel}
          >
            {introTail ? (
              <>
                <span>{introLead}</span>
                <span className="whitespace-nowrap">
                  {introTail} {rotatingWord}
                </span>
              </>
            ) : (
              <>
                <span>{introLead}</span>
                {rotatingWord}
              </>
            )}
          </h1>

          {cta ? (
            <div className="hero-enter hero-enter-delay-2 mt-5 sm:mt-7">
              <Button href={cta.url} target={cta.target} variant="primary" size="lg">
                {cta.title}
              </Button>
            </div>
          ) : null}
        </div>

        {image ? (
          <div className="relative mt-auto w-full shrink-0 lg:mt-0 lg:h-full lg:min-h-0 lg:max-h-[calc(100dvh-var(--navbar-height))]">
            <div className="hero-image-enter leading-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:justify-end">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                preload
                unoptimized
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 80vw, 50vw"
                className="mx-auto block h-auto w-auto max-h-[min(48vh,26rem)] max-w-full object-contain object-bottom lg:mx-0 lg:max-h-[calc(100dvh-var(--navbar-height)-2.5rem)] lg:w-full lg:max-w-none"
                style={{
                  // Hero asset has ~17px empty space under the machines.
                  transform: `translateY(${imageLift})`,
                }}
              />
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
