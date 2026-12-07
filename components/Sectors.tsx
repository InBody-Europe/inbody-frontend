"use client";

// Homepage sectors block — stacked cards on desktop, one slide + dots on mobile.
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/Container";
import { SectorDownIcon, SectorUpIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import type { HomepageSectors, SectorCard } from "@/lib/graphql/homepage";

const PANEL_FADE_MS = 180;
const STAGGER_X = [2.5, 0, 2.5, 0, 2.5];
const CARD_WIDTH = 508.099;
const CARD_HEIGHT = 118.562;
// Light teaser BGs — keep ink text/arrows instead of white.
const LIGHT_SECTOR_BACKGROUNDS = new Set(["beauty", "pharmacy", "medical"]);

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

type PanelCopy = {
  key: string;
  heading: string;
  paragraphs: string[];
  cta: { href: string; title: string; target?: string } | null;
  backgroundId: string | null;
};

export function Sectors({
  introHeading,
  introParagraphs,
  introCta,
  ctaLabel,
  sectors,
}: HomepageSectors) {
  const reduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const mobileSlideRef = useRef<HTMLDivElement>(null);
  const [mobileBgBottom, setMobileBgBottom] = useState<number | null>(null);

  const idlePanel = useMemo<PanelCopy>(
    () => ({
      key: "idle",
      heading: introHeading,
      paragraphs: introParagraphs,
      cta: introCta
        ? { href: introCta.url, title: introCta.title, target: introCta.target }
        : null,
      backgroundId: null,
    }),
    [introHeading, introParagraphs, introCta],
  );

  const sectorPanels = useMemo<PanelCopy[]>(
    () =>
      sectors.map((sector) => ({
        key: sector.id,
        heading: sector.title,
        paragraphs: sector.paragraphs,
        cta: { href: sector.uri, title: ctaLabel },
        backgroundId: sector.background ? sector.id : null,
      })),
    [ctaLabel, sectors],
  );

  const panel = useMemo<PanelCopy>(() => {
    if (activeIndex === null) return idlePanel;
    return sectorPanels[activeIndex] ?? idlePanel;
  }, [activeIndex, idlePanel, sectorPanels]);

  const panelVariants = useMemo(
    () => [idlePanel, ...sectorPanels],
    [idlePanel, sectorPanels],
  );

  const count = sectors.length;
  const slideIndex = activeIndex ?? 0;

  function step(delta: number) {
    setActiveIndex((current) => {
      if (current === null) return delta > 0 ? 0 : count - 1;
      return (current + delta + count) % count;
    });
  }

  const fade = reduced
    ? "duration-0"
    : "duration-500 ease-[var(--ease-out)]";
  const activeSector =
    activeIndex !== null ? sectors[activeIndex] : null;
  const onDark = Boolean(
    activeSector &&
      !LIGHT_SECTOR_BACKGROUNDS.has(activeSector.title.toLowerCase()),
  );

  useEffect(() => {
    const shell = shellRef.current;
    const slide = mobileSlideRef.current;
    if (!shell || !slide) return;

    const update = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setMobileBgBottom(null);
        return;
      }

      const shellRect = shell.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const midpoint = slideRect.top + slideRect.height / 2;
      setMobileBgBottom(Math.max(0, shellRect.bottom - midpoint));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(shell);
    observer.observe(slide);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [panel.key, sectors.length]);

  const idleBackground = panel.backgroundId === null;

  return (
    <section
      className="relative bg-white py-12 sm:py-16 lg:py-24"
      aria-labelledby="sectors-heading"
    >
      <div ref={shellRef} className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 hidden lg:block"
          style={{
            top: CARD_HEIGHT / 2,
            bottom: CARD_HEIGHT / 2,
          }}
          aria-hidden
        >
          <div className="relative h-full w-full">
            <div
              className={[
                "absolute inset-0 transition-opacity",
                fade,
                idleBackground ? "opacity-100" : "opacity-0",
              ].join(" ")}
              style={{
                background:
                  "linear-gradient(139deg, #F6F7F9 0%, #E8E8EA 49.84%, #F6F7F9 100.33%)",
              }}
            />
            {sectors.map((sector) =>
              sector.background ? (
                <Image
                  key={`bg-desktop-${sector.id}`}
                  src={sector.background.src}
                  alt=""
                  fill
                  unoptimized
                  sizes="100vw"
                  className={[
                    "object-cover transition-opacity",
                    fade,
                    panel.backgroundId === sector.id ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                />
              ) : null,
            )}
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 lg:hidden"
          style={{
            bottom: mobileBgBottom ?? "50%",
          }}
          aria-hidden
        >
          <div className="relative h-full w-full">
            <div
              className={[
                "absolute inset-0 transition-opacity",
                fade,
                idleBackground ? "opacity-100" : "opacity-0",
              ].join(" ")}
              style={{
                background:
                  "linear-gradient(139deg, #F6F7F9 0%, #E8E8EA 49.84%, #F6F7F9 100.33%)",
              }}
            />
            {sectors.map((sector) =>
              sector.background ? (
                <Image
                  key={`bg-mobile-${sector.id}`}
                  src={sector.background.src}
                  alt=""
                  fill
                  unoptimized
                  sizes="100vw"
                  className={[
                    "object-cover object-center transition-opacity",
                    fade,
                    panel.backgroundId === sector.id ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                />
              ) : null,
            )}
          </div>
        </div>

        <Container className="relative z-10">
          <div className="flex flex-col items-center gap-8 lg:grid lg:grid-cols-[minmax(0,36rem)_auto_minmax(0,1fr)] lg:items-center lg:gap-8 xl:gap-14">
            <ul className="relative z-10 m-0 hidden list-none flex-col gap-3 overflow-visible p-0 lg:flex">
              {sectors.map((sector, index) => (
                <li key={sector.id} className="min-w-0">
                  <Reveal delay={index * 70} from="left">
                    <SectorStackCard
                      sector={sector}
                      index={index}
                      active={activeIndex === index}
                      reduced={reduced}
                      onSelect={() => setActiveIndex(index)}
                    />
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="order-1 w-full lg:order-3" delay={120}>
              <SectorsPanel
                panel={panel}
                variants={panelVariants}
                reduced={reduced}
                onDark={onDark}
              />
            </Reveal>

            <Reveal delay={180} className="order-2 relative z-20 lg:order-2">
              <div
                className={[
                  "flex items-center justify-center gap-8 lg:flex-col lg:gap-10",
                  "transition-colors duration-500 ease-[var(--ease-out)]",
                  onDark ? "text-white lg:text-white" : "text-ink lg:text-primary",
                ].join(" ")}
              >
                <button
                  type="button"
                  aria-label="Previous sector"
                  onClick={() => step(-1)}
                  className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
                >
                  <SectorUpIcon className="size-12 -rotate-90 lg:size-14 lg:rotate-0" />
                </button>
                <button
                  type="button"
                  aria-label="Next sector"
                  onClick={() => step(1)}
                  className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 motion-reduce:transform-none"
                >
                  <span className="lg:hidden">
                    <SectorUpIcon className="size-12 rotate-90" />
                  </span>
                  <span className="hidden lg:inline">
                    <SectorDownIcon className="size-14" />
                  </span>
                </button>
              </div>
            </Reveal>

            <Reveal className="order-3 w-full max-w-[508px] lg:hidden" delay={160}>
              <div
                ref={mobileSlideRef}
                className="relative w-full"
                style={{ aspectRatio: `${CARD_WIDTH} / ${CARD_HEIGHT}` }}
              >
                {sectors.map((sector, index) => (
                  <button
                    key={sector.id}
                    type="button"
                    aria-label={`${sector.title} sector`}
                    aria-current={slideIndex === index ? "true" : undefined}
                    onClick={() => setActiveIndex(index)}
                    className={[
                      "absolute inset-0 cursor-pointer transition-opacity",
                      fade,
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      slideIndex === index
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0",
                    ].join(" ")}
                  >
                    <Image
                      src={sector.thumbnail.src}
                      alt={sector.thumbnail.alt}
                      fill
                      unoptimized
                      sizes="(max-width: 508px) 100vw, 508px"
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>

              <div
                className="mt-8 flex items-center justify-center gap-3.5"
                role="tablist"
                aria-label="Sectors"
              >
                {sectors.map((sector, index) => {
                  const selected =
                    index === slideIndex &&
                    (activeIndex !== null || index === 0);
                  return (
                    <button
                      key={sector.id}
                      type="button"
                      role="tab"
                      aria-label={`Show ${sector.title}`}
                      aria-selected={selected}
                      onClick={() => setActiveIndex(index)}
                      className={[
                        "size-2.5 cursor-pointer rounded-full transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        selected ? "bg-primary" : "bg-[#8B8F96]",
                      ].join(" ")}
                    />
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

function SectorStackCard({
  sector,
  index,
  active,
  reduced,
  onSelect,
}: {
  sector: SectorCard;
  index: number;
  active: boolean;
  reduced: boolean;
  onSelect: () => void;
}) {
  const base = STAGGER_X[index] ?? 0;
  const shift = reduced ? base : base + (active ? 2.25 : 0);
  const scale = reduced || !active ? 1 : 1.08;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`${sector.title} sector`}
      className={[
        "relative block origin-left max-w-full cursor-pointer text-left",
        "transition-transform duration-[var(--duration-ui)] ease-[var(--ease-out)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        "motion-reduce:transition-none",
        active ? "z-10" : "z-0",
      ].join(" ")}
      style={{
        width: CARD_WIDTH,
        aspectRatio: `${CARD_WIDTH} / ${CARD_HEIGHT}`,
        transform: `translateX(${shift}rem) scale(${scale})`,
      }}
    >
      <Image
        src={sector.thumbnail.src}
        alt={sector.thumbnail.alt}
        fill
        unoptimized
        sizes="508px"
        className="object-contain object-left"
      />
    </button>
  );
}

function panelIsDark(copy: PanelCopy) {
  if (!copy.backgroundId) return false;
  return !LIGHT_SECTOR_BACKGROUNDS.has(copy.heading.toLowerCase());
}

function SectorsPanel({
  panel,
  variants,
  reduced,
  onDark,
}: {
  panel: PanelCopy;
  variants: PanelCopy[];
  reduced: boolean;
  onDark: boolean;
}) {
  const [display, setDisplay] = useState(panel);
  const [visible, setVisible] = useState(true);
  const displayKeyRef = useRef(panel.key);
  const fadeGenRef = useRef(0);

  useEffect(() => {
    if (panel.key === displayKeyRef.current) return;

    if (reduced) {
      displayKeyRef.current = panel.key;
      setDisplay(panel);
      setVisible(true);
      return;
    }

    const gen = ++fadeGenRef.current;
    setVisible(false);

    const swap = window.setTimeout(() => {
      if (gen !== fadeGenRef.current) return;
      displayKeyRef.current = panel.key;
      setDisplay(panel);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (gen !== fadeGenRef.current) return;
          setVisible(true);
        });
      });
    }, PANEL_FADE_MS);

    return () => {
      window.clearTimeout(swap);
    };
  }, [panel, reduced]);

  const fade = reduced
    ? "duration-0"
    : "duration-[180ms] ease-[var(--ease-out)]";
  const textDark = panelIsDark(display);

  return (
    <div className="relative z-10 flex w-full flex-col items-center text-center lg:items-start lg:justify-center lg:py-4 lg:text-left lg:py-8">
      <h2
        id="sectors-heading"
        className="flex flex-col items-center gap-1 text-[length:var(--text-h2)] leading-[var(--text-h2-lh)] lg:block"
      >
        <span className="font-[700] text-primary">InBody</span>
        <span className="hidden lg:inline"> </span>
        <span
          className={[
            "hidden font-[300] transition-colors duration-500 ease-[var(--ease-out)] lg:inline",
            onDark ? "text-white" : "text-ink",
          ].join(" ")}
        >
          sectors
        </span>
      </h2>

      <div className="relative mt-3 grid w-full lg:mt-4" aria-live="polite">
        {variants.map((variant) => (
          <div
            key={`size-${variant.key}`}
            className="invisible col-start-1 row-start-1 pointer-events-none"
            aria-hidden
          >
            <PanelText copy={variant} onDark={false} />
            <div className="mt-5 lg:mt-8">
              {variant.cta ? (
                <Button href={variant.cta.href} target={variant.cta.target}>
                  {variant.cta.title}
                </Button>
              ) : null}
            </div>
          </div>
        ))}

        <div className="col-start-1 row-start-1 flex h-full min-h-full flex-col">
          <div
            className={[
              "transition-opacity",
              fade,
              visible ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <PanelText copy={display} onDark={textDark} />
          </div>

          <div className="mt-auto flex justify-center pt-5 lg:justify-start lg:pt-8">
            {display.cta ? (
              <Button
                href={display.cta.href}
                target={display.cta.target}
                variant={textDark ? "ghost" : "primary"}
              >
                {display.cta.title}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function PanelText({ copy, onDark }: { copy: PanelCopy; onDark: boolean }) {
  return (
    <>
      <h3
        className={[
          "text-[length:var(--text-h3)] leading-[var(--text-h3-lh)] font-[300]",
          "lg:text-h4 lg:font-[700]",
          onDark ? "text-white" : "text-foreground",
        ].join(" ")}
      >
        {copy.heading}
      </h3>
      <div className="mt-4 space-y-4 lg:mt-5">
        {copy.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className={["text-body", onDark ? "text-white" : "text-ink"].join(
              " ",
            )}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </>
  );
}
