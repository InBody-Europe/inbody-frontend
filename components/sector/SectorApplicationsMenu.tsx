"use client";

// Medical applications menu — children of /sector/medical/, shown under the hero.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { SectorUpIcon } from "@/components/icons";
import type { MedicalApplicationItem } from "@/lib/graphql/sector";
import { getSectorTheme } from "@/lib/sector-theme";

type SectorApplicationsMenuProps = {
  items: MedicalApplicationItem[];
  /** Current page URI, e.g. /sector/medical/nephrology/ */
  currentUri: string;
  themeSlug: string;
};

export function SectorApplicationsMenu({
  items,
  currentUri,
  themeSlug,
}: SectorApplicationsMenuProps) {
  const theme = getSectorTheme(themeSlug);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const overflow = maxScroll > 4;
      setCanScroll(overflow);
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= maxScroll - 4);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  // Keep the active chip in view (centered when possible).
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const active = el.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active) return;

    const frame = window.requestAnimationFrame(() => {
      const elRect = el.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const offset =
        activeRect.left -
        elRect.left -
        elRect.width / 2 +
        activeRect.width / 2;
      el.scrollBy({ left: offset, behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [themeSlug, items.length]);

  if (items.length === 0) return null;

  const normalizePath = (value: string) => {
    try {
      const path = value.startsWith("http")
        ? new URL(value).pathname
        : value;
      return path.replace(/\/+$/, "").toLowerCase() || "/";
    } catch {
      return value.replace(/\/+$/, "").toLowerCase() || "/";
    }
  };

  const currentPath = normalizePath(currentUri);
  const activeSlug = themeSlug.trim().toLowerCase();

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(160, Math.round(el.clientWidth * 0.55));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      className="bg-white py-10 sm:py-12 lg:py-14"
      aria-labelledby="sector-applications-heading"
    >
      <Container>
        <Reveal className="text-center">
          <h2
            id="sector-applications-heading"
            className="text-h2 text-ink"
            aria-label="InBody Applications"
          >
            <span className="!font-[300]">InBody</span>
            <HeadingHighlight className="font-[700]">
              <span
                className="transition-colors duration-[var(--duration-button)] ease-[var(--ease-out)]"
                style={{ color: theme.accentColor }}
              >
                Applications
              </span>
            </HeadingHighlight>
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-8 sm:mt-10">
          <div className="relative">
            {canScroll && !atStart ? (
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-14"
                aria-hidden
              />
            ) : null}
            {canScroll && !atEnd ? (
              <div
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-14"
                aria-hidden
              />
            ) : null}

            <div
              ref={scrollerRef}
              className={[
                "flex gap-2.5 overflow-x-auto scroll-smooth px-1 pb-1 sm:gap-3 sm:px-2",
                "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                // justify-center clips the first/last chip when the row overflows — only center when it fits.
                canScroll ? "justify-start" : "justify-center",
              ].join(" ")}
            >
              {items.map((item) => {
                const itemSlug = item.slug.trim().toLowerCase();
                const active =
                  itemSlug === activeSlug ||
                  normalizePath(item.uri) === currentPath;
                const itemTheme = getSectorTheme(item.slug);
                const activeBackground =
                  itemTheme.applicationsActiveBackground ?? itemTheme.gradient;
                const activeColor =
                  itemTheme.applicationsActiveColor ?? "#FFFFFF";

                return (
                  <Link
                    key={item.uri}
                    href={item.uri}
                    className={[
                      "sector-applications-chip shrink-0 rounded-[5px] border px-4 py-2 text-body",
                      "transition-[color,background,border-color,transform,box-shadow] duration-[var(--duration-button)] ease-[var(--ease-button)]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                      "hover:-translate-y-px active:translate-y-0 motion-reduce:transform-none",
                      active
                        ? "is-active border-transparent font-[700] shadow-[0_1px_8px_rgb(15_15_15_/_0.08)]"
                        : "border-border bg-white font-[300] text-[#474745] hover:border-ink/30 hover:shadow-[0_1px_6px_rgb(15_15_15_/_0.06)]",
                    ].join(" ")}
                    style={
                      active
                        ? {
                            background: activeBackground,
                            borderColor: "transparent",
                            color: activeColor,
                          }
                        : undefined
                    }
                    aria-current={active ? "page" : undefined}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </div>
          </div>

          {canScroll ? (
            <div className="mt-6 flex items-center justify-center gap-5 text-ink">
              <button
                type="button"
                aria-label="Previous applications"
                onClick={() => scrollByStep(-1)}
                disabled={atStart}
                className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
              >
                <SectorUpIcon className="size-9 -rotate-90" />
              </button>
              <button
                type="button"
                aria-label="Next applications"
                onClick={() => scrollByStep(1)}
                disabled={atEnd}
                className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
              >
                <SectorUpIcon className="size-9 rotate-90" />
              </button>
            </div>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
