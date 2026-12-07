import type { TextBlock } from "@/lib/text";

type TextBlocksProps = {
  blocks: TextBlock[];
  className?: string;
  /** Desktop text alignment. Lists stay item-left; the list block hugs the right when `right`. */
  align?: "left" | "right";
  /** Mobile text alignment. Default matches `align`, except ContentSlider forces left on small screens. */
  mobileAlign?: "left" | "right" | "center";
};

export function TextBlocks({
  blocks,
  className,
  align = "left",
  mobileAlign,
}: TextBlocksProps) {
  if (blocks.length === 0) return null;

  const mobile = mobileAlign ?? align;
  const mobileText =
    mobile === "center"
      ? "text-center"
      : mobile === "right"
        ? "text-right"
        : "text-left";
  const desktopText = align === "right" ? "lg:text-right" : "lg:text-left";

  return (
    <div
      className={[
        "space-y-4",
        mobileText,
        desktopText,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p key={index} className="text-body text-ink">
              {block.text}
            </p>
          );
        }

        return (
          <ul
            key={index}
            className={[
              "list-disc space-y-1 pl-5 text-left text-body text-ink",
              // Hug the right edge when the column is right-aligned; items stay LTR with bullets.
              align === "right" ? "inline-block lg:ml-auto" : "",
              mobile === "center" ? "mx-auto" : "",
              mobile === "right" && align !== "right" ? "ml-auto" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>{item}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
