"use client";

// About timeline — vertical spine; active node tracks viewport center (easy to disable).
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { AboutTimelineEvent } from "@/lib/graphql/about";
import type { HeadingParts } from "@/lib/text";

/** Set false to disable IntersectionObserver active-state tracking. */
const ENABLE_TIMELINE_ACTIVE = true;

type AboutTimelineProps = {
  heading: HeadingParts;
  events: AboutTimelineEvent[];
};

export function AboutTimeline({ heading, events }: AboutTimelineProps) {
  const listRef = useRef<HTMLOListElement | null>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ENABLE_TIMELINE_ACTIVE || events.length === 0) return;

    const nodes = itemRefs.current.filter(Boolean) as HTMLLIElement[];
    if (nodes.length === 0) return;

    const updateActive = () => {
      const viewportMid = window.innerHeight * 0.45;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        const nodeMid = rect.top + rect.height / 2;
        const distance = Math.abs(nodeMid - viewportMid);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      setActiveIndex(bestIndex);

      const list = listRef.current;
      const activeNode = nodes[bestIndex];
      if (!list || !activeNode) return;

      const listRect = list.getBoundingClientRect();
      const nodeRect = activeNode.getBoundingClientRect();
      const nodeCenter = nodeRect.top + nodeRect.height / 2 - listRect.top;
      const next = Math.min(1, Math.max(0, nodeCenter / listRect.height));
      setProgress(next);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [events.length]);

  if (!heading.start && !heading.highlight && !heading.end && events.length === 0) {
    return null;
  }

  return (
    <section
      className="bg-white py-14 sm:py-16 lg:py-24"
      aria-labelledby="about-timeline-heading"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <AboutInlineHeading
            id="about-timeline-heading"
            parts={heading}
            className="text-h2"
          />
        </Reveal>

        {events.length > 0 ? (
          <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16 lg:mt-20">
            <div
              className="about-timeline-spine pointer-events-none absolute left-5 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-border sm:left-1/2"
              aria-hidden
            />
            {ENABLE_TIMELINE_ACTIVE ? (
              <>
                <div
                  className="about-timeline-spine-active pointer-events-none absolute left-5 top-0 bottom-0 w-0.5 origin-top -translate-x-1/2 bg-primary sm:hidden"
                  style={{ ["--timeline-progress" as string]: progress }}
                  aria-hidden
                />
                <div
                  className="about-timeline-spine-active pointer-events-none absolute left-1/2 top-0 bottom-0 hidden w-0.5 origin-top -translate-x-1/2 bg-primary sm:block"
                  style={{ ["--timeline-progress" as string]: progress }}
                  aria-hidden
                />
              </>
            ) : null}

            <ol
              ref={listRef}
              className="relative m-0 list-none space-y-14 p-0 sm:space-y-16 lg:space-y-20"
            >
              {events.map((event, index) => {
                const onRight = index % 2 === 0;
                const active = ENABLE_TIMELINE_ACTIVE && index === activeIndex;

                return (
                  <li
                    key={`${event.period}-${index}`}
                    ref={(node) => {
                      itemRefs.current[index] = node;
                    }}
                    className={[
                      "about-timeline-item relative",
                      active ? "is-active" : "",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "about-timeline-node absolute left-5 top-2 z-10 size-3.5 -translate-x-1/2 rounded-full border-2 sm:left-1/2 sm:top-2.5 sm:size-4",
                        active
                          ? "is-active border-primary bg-primary"
                          : "border-border bg-white",
                      ].join(" ")}
                      aria-hidden
                    />

                    <div
                      className={[
                        "grid items-start gap-4 pl-12 sm:pl-0",
                        "sm:grid-cols-2 sm:gap-12 lg:gap-16",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "hidden sm:block",
                          onRight ? "sm:col-start-1" : "sm:col-start-1 sm:text-right",
                        ].join(" ")}
                      >
                        {!onRight ? (
                          <Reveal from="left" delay={40}>
                            <TimelineCopy event={event} align="right" active={active} />
                          </Reveal>
                        ) : null}
                      </div>

                      <div
                        className={[
                          "hidden sm:block",
                          onRight ? "sm:col-start-2 sm:text-left" : "sm:col-start-2",
                        ].join(" ")}
                      >
                        {onRight ? (
                          <Reveal from="right" delay={40}>
                            <TimelineCopy event={event} align="left" active={active} />
                          </Reveal>
                        ) : null}
                      </div>

                      <div className="sm:hidden">
                        <Reveal delay={index * 40}>
                          <TimelineCopy event={event} align="left" active={active} />
                        </Reveal>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

function TimelineCopy({
  event,
  align,
  active,
}: {
  event: AboutTimelineEvent;
  align: "left" | "right";
  active: boolean;
}) {
  return (
    <div
      className={[
        "about-timeline-copy flex items-start gap-5 transition-[opacity,transform] duration-500 ease-[var(--ease-out)]",
        align === "right" ? "flex-row-reverse text-right" : "flex-row text-left",
        active ? "opacity-100 translate-y-0" : "opacity-70 translate-y-0 sm:opacity-80",
      ].join(" ")}
    >
      {event.image ? (
        <img
          src={event.image.src}
          alt={event.image.alt}
          className={[
            "about-timeline-thumb size-[4.6875rem] shrink-0 rounded-full object-cover transition-transform duration-500 ease-[var(--ease-out)] sm:size-[5.25rem]",
            active ? "scale-105" : "scale-100",
          ].join(" ")}
        />
      ) : null}

      <div className="min-w-0 flex-1">
        {event.period ? (
          <h3 className="text-h3 font-bold text-primary">{event.period}</h3>
        ) : null}
        {event.paragraphs.length > 0 ? (
          <div className="mt-3 space-y-3">
            {event.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-body leading-[1.55] text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
