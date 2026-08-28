import Link from "next/link";
import { ColumnIcon, ItemIcon, PlaceholderIcon } from "@/components/icons";
import { Container } from "@/components/Container";
import { SlideDown } from "@/components/SlideDown";
import {
  isActivePath,
  type NavColumn,
  type NavGroup,
  type NavLink,
} from "@/lib/navigation";

function MegaAnchor({
  link,
  pathname,
  onNavigate,
}: {
  link: NavLink;
  pathname: string;
  onNavigate?: () => void;
}) {
  const classes = [
    "flex min-h-10 items-center gap-2 text-mega-item",
    "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "motion-reduce:transition-none",
    link.indent ? "pl-5" : "",
    isActivePath(pathname, link.href) ? "text-primary" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {link.icon ? (
        <ItemIcon name={link.icon} />
      ) : link.hasIcon ? (
        <PlaceholderIcon size={18} className="shrink-0" />
      ) : null}
      <span className="min-w-0 text-pretty">{link.label}</span>
    </>
  );

  if (!link.href) {
    return (
      <span className="flex min-h-10 items-center text-mega-label">{link.label}</span>
    );
  }

  if (link.href === "#" || link.href.startsWith("http")) {
    return (
      <a
        href={link.href}
        className={classes}
        onClick={(event) => {
          if (link.href === "#") event.preventDefault();
          onNavigate?.();
        }}
        {...(link.href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      className={classes}
      aria-current={isActivePath(pathname, link.href) ? "page" : undefined}
      onClick={onNavigate}
    >
      {content}
    </Link>
  );
}

export function MegaMenuLinks({
  links,
  pathname,
  onNavigate,
}: {
  links: NavLink[];
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {links.map((link) => (
        <li key={link.label}>
          <MegaAnchor link={link} pathname={pathname} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

function MegaGroup({
  id,
  group,
  pathname,
  onNavigate,
}: {
  id: string;
  group: NavGroup;
  pathname: string;
  onNavigate?: () => void;
}) {
  const headingId = `${id}-${group.heading.replace(/\s+/g, "-")}`;

  return (
    <section className="min-w-0" aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="mb-4 flex min-w-0 items-center gap-2.5 text-mega-heading"
      >
        <ColumnIcon name={group.icon} size={28} />
        {group.heading}
      </h2>
      <MegaMenuLinks
        links={group.links}
        pathname={pathname}
        onNavigate={onNavigate}
      />
    </section>
  );
}

export function MegaMenu({
  id,
  open,
  activeLabel,
  columns,
  pathname,
  onNavigate,
}: {
  id: string;
  open: boolean;
  activeLabel: string | null;
  columns: NavColumn[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-full z-50 hidden lg:block">
      <SlideDown open={open} id={id}>
        <div
          className={`pointer-events-auto -mt-px w-full rounded-b-[20px] bg-white shadow-mega transition-[transform,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transform-none motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
          }`}
          data-mega
        >
          <Container className="py-6 xl:py-8">
            <div
              key={activeLabel ?? "closed"}
              className={`mega-menu-content grid gap-x-8 gap-y-10 xl:gap-x-12 ${
                columns.length === 2 ? "grid-cols-2" : "grid-cols-2 xl:grid-cols-4"
              }`}
            >
              {columns.map((column, index) => (
                <div key={index} className="flex min-w-0 flex-col gap-10">
                  {column.groups.map((group) => (
                    <MegaGroup
                      key={group.heading}
                      id={id}
                      group={group}
                      pathname={pathname}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              ))}
            </div>
          </Container>
        </div>
      </SlideDown>
    </div>
  );
}
