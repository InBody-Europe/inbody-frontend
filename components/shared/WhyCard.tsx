export type WhyCardData = {
  icon: { src: string; alt: string } | null;
  title: string;
  description: string;
};

type WhyCardProps = {
  card: WhyCardData;
  /**
   * Badge circle behind the icon.
   * `grey` — render the uploaded asset as-is (sector / BC assets include the grey circle).
   * `brand` — red circle (`--color-primary`); icons should be white line art.
   */
  iconCircle?: "grey" | "brand";
  /** Title colour. Default ink (sector / BC). */
  titleTone?: "ink" | "brand";
  /**
   * Reserve this many title lines so descriptions align across a row.
   * Uses the shared h4 line-height (125%).
   */
  titleLines?: 1 | 2;
};

/** Shared “Why InBody” / impact card — icon overlaps the top edge. */
export function WhyCard({
  card,
  iconCircle = "grey",
  titleTone = "ink",
  titleLines = 1,
}: WhyCardProps) {
  const icon = card.icon ? (
    iconCircle === "brand" ? (
      <div className="flex size-[8.409rem] items-center justify-center overflow-hidden rounded-full bg-primary">
        <img
          src={card.icon.src}
          alt=""
          width={135}
          height={135}
          className="size-full object-contain"
        />
      </div>
    ) : (
      <img
        src={card.icon.src}
        alt={card.icon.alt || ""}
        width={135}
        height={135}
        className="size-[8.409rem] object-contain"
      />
    )
  ) : null;

  return (
    <article className="sector-why-card relative flex h-full flex-col items-center px-4 pb-7 pt-[calc(4.2045rem+1.25rem)] text-center sm:px-5 sm:pb-8">
      {icon ? (
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
          {icon}
        </div>
      ) : null}

      <h3
        className={[
          "sector-why-card-title text-h4 font-bold",
          titleTone === "brand" ? "text-primary" : "text-ink",
          titleLines === 2 ? "sector-why-card-title--lines-2" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {card.title
          ? card.title.split("\n").map((line, index, lines) => (
              <span key={`${line}-${index}`}>
                {line}
                {index < lines.length - 1 ? <br /> : null}
              </span>
            ))
          : "\u00A0"}
      </h3>

      {card.description ? (
        <p className="mt-4 text-body text-ink sm:mt-5">{card.description}</p>
      ) : null}
    </article>
  );
}
