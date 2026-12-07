import { existsSync } from "node:fs";
import path from "node:path";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { getWorldwideNetwork } from "@/lib/graphql/worldwide-network";
import { headingPartGap, joinHeadingParts } from "@/lib/text";
import { WORLDWIDE_NETWORK_PINS } from "@/lib/worldwide-network-pins";

const MAP_PUBLIC_PATH = "/images/world-map.svg";
const MAP_FILE = path.join(process.cwd(), "public", "images", "world-map.svg");

/** Global Options Page block — fetches its own data; drop onto any page with no props. */
export async function WorldwideNetwork() {
  const data = await getWorldwideNetwork();
  if (!data) return null;

  const { heading, description } = data;
  const label = joinHeadingParts(heading);
  const hasMap = existsSync(MAP_FILE);

  return (
    <section
      className="worldwide-network bg-white py-14 sm:py-16 lg:py-24"
      aria-labelledby="worldwide-network-heading"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          {heading.start || heading.highlight || heading.end ? (
            <h2
              id="worldwide-network-heading"
              className="text-h2 text-ink"
              aria-label={label || undefined}
            >
              {heading.start ? (
                <span className="!font-[300]">{heading.start}</span>
              ) : null}
              {heading.highlight ? (
                <span className="font-[700] text-primary">
                  {heading.start ? headingPartGap(heading.highlight) : null}
                  {heading.highlight}
                </span>
              ) : null}
              {heading.end ? (
                <span className="!font-[300]">
                  {heading.start || heading.highlight
                    ? headingPartGap(heading.end)
                    : null}
                  {heading.end}
                </span>
              ) : null}
            </h2>
          ) : (
            <h2 id="worldwide-network-heading" className="sr-only">
              Worldwide Network
            </h2>
          )}

          {description ? (
            <p className="mx-auto mt-5 max-w-2xl text-body text-ink-muted sm:mt-6">
              {description}
            </p>
          ) : null}
        </Reveal>

        <Reveal delay={80} className="mt-10 sm:mt-12 lg:mt-14">
          {hasMap ? (
            <div className="worldwide-network-map relative mx-auto w-full">
              {/* SVG aspect ratio (1619×799) comes from the image itself. */}
              <img
                src={MAP_PUBLIC_PATH}
                alt=""
                width={1619}
                height={799}
                className="pointer-events-none block h-auto w-full select-none"
                aria-hidden
              />

              <ul
                className="pointer-events-none absolute inset-0 m-0 list-none p-0"
                aria-label="InBody locations"
              >
                {WORLDWIDE_NETWORK_PINS.map((pin, index) => (
                  <li
                    key={pin.label}
                    className="worldwide-network-pin absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${pin.x}%`,
                      top: `${pin.y}%`,
                      ["--pin-delay" as string]: `${120 + index * 55}ms`,
                    }}
                  >
                    <span className="worldwide-network-dot" aria-hidden />
                    <span
                      className={[
                        "worldwide-network-pin-label absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-[0.6875rem] font-[700] leading-none text-ink sm:block sm:text-xs",
                        pin.labelSide === "left"
                          ? "right-[calc(100%+0.55rem)] text-right"
                          : "left-[calc(100%+0.55rem)] text-left",
                      ].join(" ")}
                    >
                      {pin.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div
              className="flex min-h-[14rem] items-center justify-center rounded-[20px] border border-dashed border-border bg-surface-muted px-6 py-16 text-center text-body text-ink-muted sm:min-h-[18rem]"
              role="img"
              aria-label="World map placeholder"
            >
              World map placeholder — add{" "}
              <code className="mx-1 font-mono text-sm text-ink">
                public/images/world-map.svg
              </code>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
