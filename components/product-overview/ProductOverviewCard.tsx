import Image from "next/image";
import Link from "next/link";
import type { ProductOverviewCard as ProductOverviewCardData } from "@/lib/graphql/product-overview";

function ProductOverviewArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="43"
      height="43"
      viewBox="0 0 43 43"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M39.7145 0H7.63446C6.12539 0 4.89824 1.22715 4.89824 2.73622C4.89824 4.24528 6.12539 5.47243 7.63446 5.47243H33.0979L0.802209 37.7764C-0.267403 38.846 -0.267403 40.5789 0.802209 41.6485C1.87182 42.7181 3.60476 42.7181 4.67437 41.6485L36.97 9.34459V34.808C36.97 36.3171 38.1972 37.5442 39.7062 37.5442C41.2153 37.5442 42.4424 36.3171 42.4424 34.808V2.73622C42.4507 1.22715 41.2236 0 39.7145 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ProductOverviewCard({
  title,
  href,
  description,
  image,
}: ProductOverviewCardData) {
  return (
    <article className="product-overview-card-shell w-full">
      <Link
        href={href}
        className="product-overview-card group relative grid w-full grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[20px] bg-white shadow-[0_0_13px_0_rgba(37,37,37,0.25)] outline-none transition-[background-color,box-shadow] duration-[var(--duration-button)] ease-[var(--ease-button)] hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
      >
        <ProductOverviewArrowIcon className="absolute right-4 top-4 z-10 size-8 translate-x-1 -translate-y-1 text-white opacity-0 transition-[opacity,transform] duration-[var(--duration-button)] ease-[var(--ease-out)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:transition-none sm:right-5 sm:top-5 sm:size-9" />

        <div className="product-overview-card-copy px-5 pb-3 pt-5 sm:px-6 sm:pb-4 sm:pt-6">
          <h3 className="pr-8 text-h4 font-[700] text-primary transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:text-white group-focus-visible:text-white">
            {title}
          </h3>

          {description ? (
            <p className="mt-1.5 line-clamp-3 text-body font-[400] leading-snug text-ink transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:text-white group-focus-visible:text-white sm:mt-2">
              {description}
            </p>
          ) : null}
        </div>

        {image ? (
          <div className="product-overview-card-media">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              unoptimized
              sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 22vw"
              className="object-contain object-bottom transition-transform duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        ) : null}
      </Link>
    </article>
  );
}
