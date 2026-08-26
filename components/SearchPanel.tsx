import { useEffect, useRef } from "react";
import Link from "next/link";
import { SlideDown } from "@/components/SlideDown";
import { filterSearchHits } from "@/lib/navigation";

export function SearchInput({
  id,
  query,
  onQuery,
  onSubmit,
  active,
  className,
}: {
  id: string;
  query: string;
  onQuery: (value: string) => void;
  onSubmit: () => void;
  active: boolean;
  className?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!active) return;
    const input = inputRef.current;
    if (!input || input.offsetParent === null) return;
    input.focus();
  }, [active]);

  return (
    <form
      role="search"
      className={className}
      data-search
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <label htmlFor={id} className="sr-only">
        Search
      </label>
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={query}
        autoComplete="off"
        placeholder="Search"
        className="min-w-0 w-full appearance-none border-0 border-b border-border bg-transparent py-1 text-mega-item text-ink outline-none placeholder:text-ink-muted focus:border-primary [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        onChange={(event) => onQuery(event.target.value)}
      />
    </form>
  );
}

export function SearchResults({
  id,
  open,
  query,
  onNavigate,
  className,
}: {
  id: string;
  open: boolean;
  query: string;
  onNavigate: () => void;
  className?: string;
}) {
  const needle = query.trim();
  const hits = filterSearchHits(query);

  return (
    <div
      className={`pointer-events-none absolute top-full z-50 ${className ?? "inset-x-0"}`}
    >
      <SlideDown open={open} id={id}>
        <div
          className={`pointer-events-auto -mt-px rounded-b-[5px] bg-white px-1 py-5 shadow-mega transition-[transform,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transform-none motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
          data-search
        >
          {!needle ? (
            <p className="text-mega-item text-ink-muted">
              Type to search pages, products, and applications.
            </p>
          ) : hits.length === 0 ? (
            <p className="text-mega-item text-ink-muted">
              No results for “{needle}”.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {hits.map((hit) => (
                <li key={hit.href}>
                  <Link
                    href={hit.href}
                    className="flex min-h-10 flex-col justify-center py-1 text-mega-item transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    onClick={onNavigate}
                  >
                    <span className="min-w-0 text-pretty">{hit.label}</span>
                    {hit.group ? (
                      <span className="text-[0.85em] text-ink-muted">{hit.group}</span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </SlideDown>
    </div>
  );
}
