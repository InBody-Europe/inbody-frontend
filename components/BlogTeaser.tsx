"use client";

// Homepage blog block — card grid on desktop, carousel below lg.
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AboutInlineHeading } from "@/components/about/AboutInlineHeading";
import { Container } from "@/components/Container";
import { HeadingWordSpace } from "@/components/HeadingHighlight";
import { Reveal } from "@/components/Reveal";
import { SectorUpIcon } from "@/components/icons";
import type { BlogTeaserPost } from "@/lib/graphql/blog-teaser";
import type { HeadingParts } from "@/lib/text";

export type BlogTeaserProps = {
  posts: BlogTeaserPost[];
  /** Homepage: trailing words after the InBody brand prefix. */
  heading?: string;
  /** Homepage: bold line under the h2. */
  subheading?: string;
  /** Homepage: optional body copy under the subheading. */
  description?: string;
  /**
   * Optional 3-part title (Body Composition). When set, replaces the homepage
   * InBody + heading + subheading + description block.
   */
  titleParts?: HeadingParts;
};

export function BlogTeaser({
  heading = "",
  subheading = "",
  description = "",
  posts,
  titleParts,
}: BlogTeaserProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 768) {
        setVisibleCount(3);
        return;
      }
      if (window.innerWidth >= 640) {
        setVisibleCount(2);
        return;
      }
      setVisibleCount(1);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  if (posts.length === 0) return null;

  const useTitleParts = Boolean(
    titleParts?.start || titleParts?.highlight || titleParts?.end,
  );
  const maxStartIndex = Math.max(0, posts.length - visibleCount);
  const currentIndex = Math.min(activeIndex, maxStartIndex);
  const pageCount = maxStartIndex + 1;

  const step = (delta: number) => {
    setActiveIndex((current) => {
      const next = current + delta;
      if (next < 0) return 0;
      if (next > maxStartIndex) return maxStartIndex;
      return next;
    });
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="blog-teaser-heading">
      <Container>
        <Reveal className="mx-auto max-w-4xl text-center">
          {useTitleParts && titleParts ? (
            <AboutInlineHeading
              as="h2"
              id="blog-teaser-heading"
              parts={titleParts}
              className="text-balance text-h2"
            />
          ) : (
            <>
              <h2 id="blog-teaser-heading" className="text-h2">
                <span className="text-primary">
                  InBody
                  <HeadingWordSpace />
                </span>
                <span className="font-[300] text-ink">{heading}</span>
              </h2>

              {subheading ? (
                <h3 className="mt-4 text-body !font-[700] text-ink sm:mt-5">
                  {subheading}
                </h3>
              ) : null}

              {description ? (
                <div className="mx-auto mt-4 max-w-3xl space-y-4 text-body text-ink-muted sm:mt-5">
                  {description
                    .split(/\n+/)
                    .map((paragraph) => paragraph.trim())
                    .filter(Boolean)
                    .map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
              ) : null}
            </>
          )}
        </Reveal>

        <div className="mt-12 lg:hidden">
          <Reveal>
            <div className="overflow-hidden px-2 pb-4">
              <ul
                className="m-0 flex list-none p-0 transition-transform duration-[var(--duration-button)] ease-[var(--ease-out)] motion-reduce:transition-none"
                style={{ transform: `translateX(-${(currentIndex * 100) / visibleCount}%)` }}
              >
                {posts.map((post) => (
                  <li
                    key={post.id}
                    className="box-border w-full shrink-0 px-3 sm:w-1/2 md:w-1/3"
                  >
                    <BlogTeaserCard post={post} />
                  </li>
                ))}
              </ul>
            </div>

            {pageCount > 1 ? (
              <div className="mt-7 flex flex-col items-center gap-3">
                <div className="flex items-center justify-center gap-5 text-ink">
                  <button
                    type="button"
                    aria-label="Previous blog post"
                    onClick={() => step(-1)}
                    disabled={currentIndex === 0}
                    className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
                  >
                    <SectorUpIcon className="size-9 -rotate-90" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next blog post"
                    onClick={() => step(1)}
                    disabled={currentIndex >= maxStartIndex}
                    className="cursor-pointer rounded-full transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100 motion-reduce:transform-none"
                  >
                    <SectorUpIcon className="size-9 rotate-90" />
                  </button>
                </div>

                <div
                  className="flex items-center justify-center gap-2.5"
                  role="tablist"
                  aria-label="Blog posts"
                >
                  {Array.from({ length: pageCount }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      role="tab"
                      aria-label={`Show blog slide ${index + 1}`}
                      aria-selected={currentIndex === index}
                      onClick={() => setActiveIndex(index)}
                      className={[
                        "size-2 cursor-pointer rounded-full transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                        currentIndex === index ? "bg-primary" : "bg-ink/25",
                      ].join(" ")}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </Reveal>
        </div>

        <ul className="mt-16 hidden list-none grid-cols-4 gap-8 p-0 lg:grid">
          {posts.map((post, index) => (
            <li key={post.id} className="min-w-0">
              <Reveal delay={index * 80} className="h-full">
                <BlogTeaserCard post={post} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function BlogTeaserCard({ post }: { post: BlogTeaserPost }) {
  return (
    <article className="h-full">
      <Link
        href={post.uri}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_0_10px_0_rgba(37,37,37,0.1)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface-muted">
          {post.image ? (
            <Image
              src={post.image.src}
              alt={post.image.alt}
              fill
              unoptimized
              sizes="(max-width: 1023px) 78vw, 25vw"
              className="object-cover transition-transform duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : null}
        </div>

        <div className="flex flex-1 flex-col bg-white px-5 py-5 transition-[background-color,color] duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:bg-primary group-hover:text-white sm:px-6 sm:py-6">
          <h3 className="text-h4 text-primary transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:text-white">
            {post.title}
          </h3>

          {post.excerptHtml ? (
            <div
              className="blog-teaser-excerpt mt-3 line-clamp-3 flex-1 text-body text-ink transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:text-white"
              dangerouslySetInnerHTML={{ __html: post.excerptHtml }}
            />
          ) : null}

          <span className="mt-5 inline-block text-body font-[400] text-ink underline underline-offset-4 transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] group-hover:text-white">
            Read more
          </span>
        </div>
      </Link>
    </article>
  );
}
