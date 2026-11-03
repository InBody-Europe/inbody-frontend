import { ModelCtaBlock } from "@/components/ModelCtaBlock";
import type { BodyCompositionDeviceCtaData } from "@/lib/graphql/body-composition";

type BcDeviceCtaProps = BodyCompositionDeviceCtaData;

/** Same ModelCtaBlock as the homepage — shared rotation CSS, brand primary, idle gradient. */
export function BcDeviceCta({
  headingLineStart,
  headingHighlight,
  headingLineEnd,
  cta,
  products,
}: BcDeviceCtaProps) {
  // TODO: cta url is "#" – set the Book a Demo link in WP
  return (
    <ModelCtaBlock
      headingLineStart={headingLineStart}
      headingHighlight={headingHighlight}
      headingLineEnd={headingLineEnd}
      cta={cta}
      products={products}
    />
  );
}
