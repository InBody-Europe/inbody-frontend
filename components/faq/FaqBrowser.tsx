"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { FaqCategory } from "@/lib/graphql/faq";
import type { HeadingParts } from "@/lib/text";
import { joinHeadingParts } from "@/lib/text";

type FaqBrowserProps = {
  introHeading: HeadingParts;
  introParagraphs: string[];
  categories: FaqCategory[];
};

function firstEnabledSlug(categories: FaqCategory[]): string | null {
  return categories.find((category) => category.faqs.length > 0)?.slug ?? null;
}

function slugFromHash(categories: FaqCategory[]): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash.replace(/^#/, "").trim();
  if (!hash) return null;
  const match = categories.find(
    (category) => category.slug === hash && category.faqs.length > 0,
  );
  return match?.slug ?? null;
}

function resolveSelectedSlug(categories: FaqCategory[]): string | null {
  return slugFromHash(categories) ?? firstEnabledSlug(categories);
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <span
      className={[
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[border-color,color] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transition-none",
        open
          ? "border-primary text-primary"
          : "border-border text-ink-muted",
      ].join(" ")}
      aria-hidden
    >
      <svg
        viewBox="0 0 12 12"
        className={[
          "h-3 w-3 transition-transform duration-[320ms] ease-[var(--ease-out)] motion-reduce:transition-none",
          open ? "rotate-180" : "rotate-0",
        ].join(" ")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.5 4.25 6 7.75l3.5-3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function FaqBrowser({
  introHeading,
  introParagraphs,
  categories,
}: FaqBrowserProps) {
  const baseId = useId();
  const hasAnyFaqs = categories.some((category) => category.faqs.length > 0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    () => firstEnabledSlug(categories),
  );
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(() => {
    const first = firstEnabledSlug(categories);
    const category = categories.find((item) => item.slug === first);
    return category?.faqs[0]?.id ?? null;
  });
  const [panelEnterKey, setPanelEnterKey] = useState(0);
  const selectedSlugRef = useRef(selectedSlug);
  const openFrameRef = useRef(0);
  selectedSlugRef.current = selectedSlug;

  const openFirstQuestion = (questionId: string | null) => {
    window.cancelAnimationFrame(openFrameRef.current);
    setOpenQuestionId(null);
    openFrameRef.current = window.requestAnimationFrame(() => {
      openFrameRef.current = window.requestAnimationFrame(() => {
        setOpenQuestionId(questionId);
      });
    });
  };

  useEffect(() => {
    const applyFromLocation = () => {
      const nextSlug = resolveSelectedSlug(categories);
      const category = categories.find((item) => item.slug === nextSlug);
      const firstId = category?.faqs[0]?.id ?? null;

      if (selectedSlugRef.current === nextSlug) return;

      setSelectedSlug(nextSlug);
      setPanelEnterKey((key) => key + 1);
      openFirstQuestion(firstId);
    };

    applyFromLocation();
    window.addEventListener("hashchange", applyFromLocation);
    return () => {
      window.cancelAnimationFrame(openFrameRef.current);
      window.removeEventListener("hashchange", applyFromLocation);
    };
  }, [categories]);

  const selectCategory = (slug: string) => {
    const category = categories.find((item) => item.slug === slug);
    if (!category || category.faqs.length === 0) return;
    if (slug === selectedSlug) return;

    setSelectedSlug(slug);
    setPanelEnterKey((key) => key + 1);
    openFirstQuestion(category.faqs[0]?.id ?? null);

    const nextUrl = `${window.location.pathname}${window.location.search}#${slug}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const introLabel = joinHeadingParts(introHeading);

  return (
    <section
      className="faq-browser bg-white py-10 sm:py-14 lg:py-20"
      aria-labelledby="faq-intro-heading"
    >
      <Container>
        <div
          className={[
            "grid gap-10 lg:gap-14 xl:gap-16",
            hasAnyFaqs ? "lg:grid-cols-2 lg:items-start" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div className="min-w-0">
            <Reveal>
              {introHeading.start ||
              introHeading.highlight ||
              introHeading.end ? (
                <AboutInlineHeading
                  as="h2"
                  id="faq-intro-heading"
                  parts={introHeading}
                  className="text-balance text-h2"
                />
              ) : (
                <h2 id="faq-intro-heading" className="sr-only">
                  {introLabel || "FAQ"}
                </h2>
              )}

              {introParagraphs.length > 0 ? (
                <div className="mt-5 max-w-xl space-y-4 sm:mt-6">
                  {introParagraphs.map((paragraph, index) => (
                    <p key={index} className="text-body text-ink">
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </Reveal>

            {categories.length > 0 ? (
              <Reveal delay={100}>
                <div
                  className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-2.5"
                  role="group"
                  aria-label="FAQ categories"
                >
                  {categories.map((category) => {
                    const disabled = category.faqs.length === 0;
                    const active = !disabled && category.slug === selectedSlug;

                    return (
                      <button
                        key={category.slug}
                        type="button"
                        aria-pressed={active}
                        aria-disabled={disabled || undefined}
                        title={disabled ? "No questions yet" : undefined}
                        onClick={() => {
                          if (disabled) return;
                          selectCategory(category.slug);
                        }}
                        className={[
                          "rounded-[var(--button-radius)] border px-4 py-2 text-left text-button transition-[color,background-color,border-color,transform] duration-[var(--duration-button)] ease-[var(--ease-button)]",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                          "motion-reduce:transition-none",
                          disabled
                            ? "cursor-not-allowed border-border/70 bg-white text-ink-muted/55"
                            : active
                              ? "border-primary bg-primary font-[700] text-white"
                              : "border-border bg-white font-[300] text-ink hover:border-primary",
                        ].join(" ")}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            ) : null}
          </div>

          {hasAnyFaqs ? (
            <Reveal delay={140} className="min-w-0">
              {categories.map((category) => {
                const isActive = category.slug === selectedSlug;
                const headingLabel =
                  joinHeadingParts(category.heading) || category.name;
                const hasHeadingParts = Boolean(
                  category.heading.start || category.heading.highlight,
                );

                return (
                  <div
                    key={category.slug}
                    id={`faq-category-${category.slug}`}
                    hidden={!isActive}
                  >
                    <div
                      key={isActive ? panelEnterKey : "seo"}
                      className={isActive ? "faq-category-enter" : undefined}
                    >
                      {hasHeadingParts ? (
                        <AboutInlineHeading
                          as="h3"
                          parts={category.heading}
                          stackedHighlight
                          className="text-h3"
                        />
                      ) : (
                        <h3 className="text-h3 font-[300] text-ink">
                          {headingLabel}
                        </h3>
                      )}

                      {category.faqs.length > 0 ? (
                        <ul className="mt-6 space-y-3 sm:mt-8">
                          {category.faqs.map((faq, faqIndex) => {
                            const panelId = `${baseId}-${faq.id}-panel`;
                            const open = isActive && openQuestionId === faq.id;

                            return (
                              <li
                                key={faq.id}
                                className={
                                  isActive ? "faq-item-enter" : undefined
                                }
                                style={
                                  isActive
                                    ? {
                                        animationDelay: `${Math.min(faqIndex, 8) * 40}ms`,
                                      }
                                    : undefined
                                }
                              >
                                <div
                                  className={[
                                    "rounded-[var(--button-radius)] border bg-white transition-[border-color] duration-[320ms] ease-[var(--ease-out)] motion-reduce:transition-none",
                                    open ? "border-primary" : "border-border",
                                  ].join(" ")}
                                >
                                  <h4 className="m-0">
                                    <button
                                      type="button"
                                      aria-expanded={open}
                                      aria-controls={panelId}
                                      onClick={() =>
                                        setOpenQuestionId(open ? null : faq.id)
                                      }
                                      className={[
                                        "flex w-full items-start gap-3 px-4 py-3.5 text-left sm:gap-3.5 sm:px-5 sm:py-4",
                                        "transition-colors duration-[320ms] ease-[var(--ease-out)] motion-reduce:transition-none",
                                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                        open
                                          ? "font-[700] text-primary"
                                          : "font-[300] text-ink",
                                      ].join(" ")}
                                    >
                                      <ChevronIcon open={open} />
                                      <span className="text-body pt-0.5">
                                        {faq.question}
                                      </span>
                                    </button>
                                  </h4>

                                  <div
                                    id={panelId}
                                    role="region"
                                    aria-label={faq.question}
                                    className={[
                                      "faq-answer-panel grid motion-reduce:transition-none",
                                      open
                                        ? "grid-rows-[1fr]"
                                        : "grid-rows-[0fr]",
                                    ].join(" ")}
                                  >
                                    <div className="min-h-0 overflow-hidden">
                                      {faq.answerHtml ? (
                                        <div
                                          className={[
                                            "faq-answer px-4 pb-4 pl-[3.25rem] sm:px-5 sm:pb-5 sm:pl-[3.75rem]",
                                            "transition-opacity duration-[320ms] ease-[var(--ease-out)] motion-reduce:transition-none",
                                            open
                                              ? "opacity-100"
                                              : "opacity-0",
                                          ].join(" ")}
                                          dangerouslySetInnerHTML={{
                                            __html: faq.answerHtml,
                                          }}
                                        />
                                      ) : null}
                                    </div>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
