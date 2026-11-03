export type WhyCardData = {
  icon: { src: string; alt: string } | null;
  title: string;
  description: string;
};

type WhyCardProps = {
  card: WhyCardData;
};

/** Shared “Why InBody” / impact card — icon overlaps the top edge. */
export function WhyCard({ card }: WhyCardProps) {
  return (
    <article className="sector-why-card relative flex h-full flex-col items-center px-4 pb-7 pt-[calc(4.2045rem+1.25rem)] text-center sm:px-5 sm:pb-8">
      {card.icon ? (
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
          <img
            src={card.icon.src}
            alt={card.icon.alt || ""}
            width={135}
            height={135}
            className="size-[8.409rem] object-contain"
          />
        </div>
      ) : null}

      <h3 className="sector-why-card-title text-h4 font-bold text-ink">
        {card.title || "\u00A0"}
      </h3>

      {card.description ? (
        <p className="mt-4 text-body text-ink sm:mt-5">{card.description}</p>
      ) : null}
    </article>
  );
}
