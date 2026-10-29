import { Container } from "@/components/Container";
import { HeadingHighlight } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { ProductImageMagnifier } from "@/components/product/ProductImageMagnifier";
import type {
  ProductParameter,
  ProductParametersData,
} from "@/lib/graphql/product";

function ParameterItem({ item }: { item: ProductParameter }) {
  return (
    <li className="min-w-0">
      {item.title ? (
        <h3 className="text-h4 font-bold text-primary">{item.title}</h3>
      ) : null}
      {item.description ? (
        <p className="mt-2 text-body text-ink sm:mt-2.5">{item.description}</p>
      ) : null}
      {item.note ? (
        <p className="mt-2 whitespace-pre-line text-[13px] italic leading-[150%] text-ink-muted sm:mt-2.5">
          {item.note.replace(/\*\*/g, "\n*")}
        </p>
      ) : null}
    </li>
  );
}

function ParameterColumn({
  items,
  align,
}: {
  items: ProductParameter[];
  align: "left" | "right" | "center";
}) {
  if (items.length === 0) return null;

  const alignClass =
    align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";

  return (
    <ul
      className={`m-0 flex h-full list-none flex-col justify-between gap-10 p-0 sm:gap-12 lg:gap-14 xl:gap-16 ${alignClass}`}
    >
      {items.map((item, index) => (
        <ParameterItem key={item.title || index} item={item} />
      ))}
    </ul>
  );
}

export function ProductParameters({
  headingStart,
  headingHighlight,
  image,
  parameters,
}: ProductParametersData) {
  if (parameters.length === 0 && !headingStart && !headingHighlight && !image) {
    return null;
  }

  const left = parameters.slice(0, 3);
  const right = parameters.slice(3, 6);

  return (
    <section
      className="product-parameters relative bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="product-parameters-heading"
    >
      <Container>
        <Reveal>
          <h2
            id="product-parameters-heading"
            className="text-center text-h2 text-ink"
          >
            <span className="!font-[300]">{headingStart}</span>
            <HeadingHighlight className="font-[700] text-primary">
              {headingHighlight}
            </HeadingHighlight>
          </h2>
        </Reveal>

        {/* Desktop: left params | center image (matches items height) | right params */}
        <div className="mt-12 hidden lg:mt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)_minmax(0,1fr)] lg:items-stretch lg:gap-x-8 xl:mt-20 xl:gap-x-10 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)_minmax(0,1fr)]">
          <Reveal delay={80} className="min-w-0 self-stretch">
            <ParameterColumn items={left} align="left" />
          </Reveal>

          <Reveal delay={120} className="relative min-h-[28rem] self-stretch">
            {image ? (
              <div className="absolute inset-0">
                <ProductImageMagnifier
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  fill
                  sizes="32rem"
                />
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={160} className="min-w-0 self-stretch">
            <ParameterColumn items={right} align="right" />
          </Reveal>
        </div>

        {/* Mobile / tablet: image then all 6 in array order */}
        <div className="mt-10 sm:mt-12 lg:hidden">
          {image ? (
            <Reveal delay={80} className="mx-auto w-full max-w-[16rem] sm:max-w-[18rem]">
              <ProductImageMagnifier
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 16rem, 18rem"
              />
            </Reveal>
          ) : null}

          {parameters.length > 0 ? (
            <Reveal delay={120}>
              <ul className="m-0 mt-10 flex list-none flex-col gap-9 p-0 text-center sm:mt-12 sm:gap-10">
                {parameters.map((item, index) => (
                  <ParameterItem key={item.title || index} item={item} />
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
