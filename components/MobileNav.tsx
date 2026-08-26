import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ChevronIcon, ColumnIcon } from "@/components/icons";
import { MegaMenuLinks } from "@/components/MegaMenu";
import { SlideDown } from "@/components/SlideDown";
import {
  isItemActive,
  navGroups,
  type NavItem,
} from "@/lib/navigation";

function navItemClass(active: boolean) {
  return [
    "group relative inline-flex w-full items-center justify-between gap-1.5 text-button text-ink",
    "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
    "hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
    "motion-reduce:transition-none",
    active ? "text-primary" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function MobileNav({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openColumn, setOpenColumn] = useState<string | null>(null);

  return (
    <nav aria-label="Mobile" className="flex flex-col gap-1 py-6">
      {items.map((item) => {
        const active = isItemActive(pathname, item);
        const groupOpen = openGroup === item.label;

        if (!item.columns) {
          return (
            <Link
              key={item.label}
              href={item.href ?? "/"}
              className={`${navItemClass(active)} min-h-11 py-2`}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
            >
              <span>{item.label}</span>
              {item.hasDropdown ? (
                <ChevronIcon className="size-[10px] w-[18px] shrink-0 text-icon" />
              ) : null}
            </Link>
          );
        }

        return (
          <div key={item.label}>
            <button
              type="button"
              className={`${navItemClass(active)} min-h-11 py-2`}
              aria-expanded={groupOpen}
              onClick={() => {
                setOpenGroup(groupOpen ? null : item.label);
                setOpenColumn(null);
              }}
            >
              <span className="relative">
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-px origin-left bg-primary transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                    active || groupOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </span>
              <ChevronIcon
                className={`size-[10px] w-[18px] shrink-0 text-icon transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                  groupOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <SlideDown open={groupOpen}>
              <ul className="flex flex-col gap-1 pb-2 pl-1">
                {navGroups(item).map((group) => {
                  const columnOpen = openColumn === group.heading;

                  return (
                    <li key={group.heading}>
                      <button
                        type="button"
                        className="flex min-h-11 w-full items-center justify-between gap-2 py-2 text-mega-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        aria-expanded={columnOpen}
                        onClick={() =>
                          setOpenColumn(columnOpen ? null : group.heading)
                        }
                      >
                        <span className="flex items-center gap-2.5">
                          <ColumnIcon name={group.icon} size={24} />
                          {group.heading}
                        </span>
                        <ChevronIcon
                          className={`size-[10px] w-[18px] shrink-0 text-icon transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none ${
                            columnOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <SlideDown open={columnOpen}>
                        <div className="pb-3 pl-2">
                          <MegaMenuLinks
                            links={group.links}
                            pathname={pathname}
                            onNavigate={onNavigate}
                          />
                        </div>
                      </SlideDown>
                    </li>
                  );
                })}
              </ul>
            </SlideDown>
          </div>
        );
      })}
      <Button href="/contact" variant="secondary" size="sm" className="mt-4 w-full">
        Contact
      </Button>
    </nav>
  );
}
