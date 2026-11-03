import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import type { BodyCompositionRisksData } from "@/lib/graphql/body-composition";
import { joinHeadingParts } from "@/lib/text";

type BodyCompositionRisksProps = BodyCompositionRisksData;

function columnsGridClass(count: number) {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 3) return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
}

export function BodyCompositionRisks({
  heading,
  intro,
  columns,
}: BodyCompositionRisksProps) {
  const hasHeading = Boolean(heading.start || heading.highlight || heading.end);
  if (!hasHeading && intro.length === 0 && columns.length === 0) return null;

  const label = joinHeadingParts(heading);

  return (
    <section
      className="bc-risks relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="bc-risks-heading"
    >
      <Container>
        {hasHeading ? (
          <Reveal className="mx-auto max-w-4xl text-center">
            <AboutInlineHeading
              as="h2"
              id="bc-risks-heading"
              parts={heading}
              className="text-balance text-h2"
            />
          </Reveal>
        ) : (
          <h2 id="bc-risks-heading" className="sr-only">
            {label || "Risks"}
          </h2>
        )}

        {intro.length > 0 ? (
          <Reveal
            className={[
              "mx-auto max-w-4xl text-center",
              hasHeading ? "mt-5 sm:mt-6" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="space-y-4">
              {intro.map((paragraph, index) => (
                <p key={index} className="text-body text-ink">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        ) : null}

        {columns.length > 0 ? (
          <Reveal
            className={
              hasHeading || intro.length > 0
                ? "mt-12 sm:mt-14 lg:mt-16"
                : undefined
            }
          >
            <ul
              className={[
                "m-0 grid list-none items-start gap-x-8 gap-y-10 p-0 sm:gap-x-10 sm:gap-y-12 lg:gap-x-12",
                columnsGridClass(columns.length),
              ].join(" ")}
            >
              {columns.map((column, index) => (
                <li key={`${column.title}-${index}`} className="min-w-0">
                  {column.title ? (
                    <h3 className="text-h4 font-bold text-ink">{column.title}</h3>
                  ) : null}

                  {column.items.length > 0 ? (
                    <ul
                      className={[
                        "list-disc pl-5 text-body text-ink marker:text-ink",
                        column.title ? "mt-4 sm:mt-5" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {column.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="pl-1 leading-[1.55] [overflow-wrap:anywhere] [&+&]:mt-1.5"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
