"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/Container";
import { InBodyLogo } from "@/components/InBodyLogo";
import { Button } from "@/components/ui/Button";
import { MegaMenu } from "@/components/MegaMenu";
import { MobileNav } from "@/components/MobileNav";
import { SearchInput, SearchResults } from "@/components/SearchPanel";
import { SlideDown } from "@/components/SlideDown";
import { ChevronIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import {
  filterSearchHits,
  isActivePath,
  isItemActive,
  navigation,
  type NavItem,
} from "@/lib/navigation";

function navItemClass(active: boolean, lightNav = false) {
  if (lightNav) {
    return [
      "group relative inline-flex items-center gap-1.5 whitespace-nowrap text-button text-white",
      "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
      "hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
      "motion-reduce:transition-none",
      active ? "text-white" : "",
    ]
      .filter(Boolean)
      .join(" ");
  }

  return [
    "group relative inline-flex items-center gap-1.5 whitespace-nowrap text-button text-ink",
    "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
    "hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
    "motion-reduce:transition-none",
    active ? "text-primary" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

function navIconButtonClass(lightNav = false) {
  return [
    "inline-flex size-[44px] items-center justify-center rounded-[4px] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none",
    lightNav
      ? "text-white hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      : "text-icon hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  ].join(" ");
}

function navContactButtonClass(lightNav = false) {
  return lightNav
    ? "max-lg:hidden border-white bg-transparent text-white hover:border-white hover:bg-white hover:text-ink"
    : "max-lg:hidden";
}

type HeroNavSnapshot = {
  overHero: boolean;
  heroNavStyle: "default" | "light";
  scrolled: boolean;
};

const heroNavServerSnapshot: HeroNavSnapshot = {
  overHero: false,
  heroNavStyle: "default",
  scrolled: false,
};

let heroNavCachedSnapshot: HeroNavSnapshot = heroNavServerSnapshot;

function getHeroNavSnapshot(): HeroNavSnapshot {
  const root = document.documentElement;
  const next: HeroNavSnapshot = {
    overHero: root.dataset.heroNav === "1",
    heroNavStyle: root.dataset.heroNavStyle === "light" ? "light" : "default",
    scrolled: window.scrollY > 8,
  };

  if (
    next.overHero === heroNavCachedSnapshot.overHero &&
    next.heroNavStyle === heroNavCachedSnapshot.heroNavStyle &&
    next.scrolled === heroNavCachedSnapshot.scrolled
  ) {
    return heroNavCachedSnapshot;
  }

  heroNavCachedSnapshot = next;
  return heroNavCachedSnapshot;
}

function subscribeHeroNav(onStoreChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onStoreChange);
  observer.observe(root, {
    attributes: true,
    attributeFilter: ["data-hero-nav", "data-hero-nav-style"],
  });
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onStoreChange);
  };
}

function NavLabel({
  item,
  open,
  lightNav = false,
}: {
  item: NavItem;
  open?: boolean;
  lightNav?: boolean;
}) {
  return (
    <>
      <span>{item.label}</span>
      {item.hasDropdown ? (
        <ChevronIcon
          className={`mt-px size-[10px] w-[18px] shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] motion-reduce:transition-none ${
            lightNav ? "text-white" : "text-icon"
          } ${open ? "rotate-180" : "group-hover:translate-y-px"}`}
        />
      ) : null}
    </>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const megaId = useId();
  const searchId = useId();
  const searchResultsId = useId();
  const closeMegaTimerRef = useRef<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaLabel, setMegaLabel] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuPath, setMenuPath] = useState(pathname);
  const [bgTransition, setBgTransition] = useState(false);
  const heroNav = useSyncExternalStore(
    subscribeHeroNav,
    getHeroNavSnapshot,
    () => heroNavServerSnapshot,
  );

  function clearCloseMegaTimer() {
    if (closeMegaTimerRef.current != null) {
      window.clearTimeout(closeMegaTimerRef.current);
      closeMegaTimerRef.current = null;
    }
  }

  function openMega(label: string) {
    clearCloseMegaTimer();
    setMegaLabel(label);
  }

  function scheduleCloseMega() {
    clearCloseMegaTimer();
    closeMegaTimerRef.current = window.setTimeout(() => setMegaLabel(null), 120);
  }

  function closeMega() {
    clearCloseMegaTimer();
    setMegaLabel(null);
  }

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMenuOpen(false);
    setMegaLabel(null);
    setSearchOpen(false);
    setQuery("");
  }

  const activeMega = navigation.find(
    (item) => item.label === megaLabel && item.columns,
  );
  const megaOpen = Boolean(!searchOpen && activeMega);

  const overlayOpen = megaOpen || searchOpen || menuOpen;
  const transparent = heroNav.overHero && !heroNav.scrolled && !overlayOpen;
  const lightNav = transparent && heroNav.heroNavStyle === "light";
  const navbarSolid = !transparent;

  function closeSearch() {
    setSearchOpen(false);
    setQuery("");
  }

  function openSearch() {
    closeMega();
    setMenuOpen(false);
    setSearchOpen(true);
  }

  function submitSearch() {
    const first = filterSearchHits(query)[0];
    if (!first) return;
    closeSearch();
    router.push(first.href);
  }

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const syncHeight = () => {
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${Math.ceil(header.getBoundingClientRect().height)}px`,
      );
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(header);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--navbar-height");
    };
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (heroNav.overHero && !navbarSolid) {
      delete root.dataset.navbarSolid;
    } else if (heroNav.overHero) {
      root.dataset.navbarSolid = "";
    } else {
      delete root.dataset.navbarSolid;
    }
  }, [heroNav.overHero, navbarSolid]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    delete root.dataset.navbarTransition;
    setBgTransition(false);
    const raf = window.requestAnimationFrame(() => {
      root.dataset.navbarTransition = "";
      setBgTransition(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    return () => clearCloseMegaTimer();
  }, []);

  useEffect(() => {
    if (!megaOpen && !searchOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (target?.closest("[data-mega], [data-mega-trigger], [data-search], [data-search-trigger]")) {
        return;
      }
      closeMega();
      setSearchOpen(false);
      setQuery("");
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
        setQuery("");
        return;
      }
      closeMega();
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [megaOpen, searchOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
      else setMegaLabel(null);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        data-site-navbar
        onMouseLeave={() => {
          if (megaLabel) scheduleCloseMega();
        }}
        className={[
          "fixed inset-x-0 top-0 z-50 overflow-visible pt-[env(safe-area-inset-top,0px)]",
          bgTransition
            ? "transition-[background-color,box-shadow] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transition-none"
            : "",
          transparent ? "bg-transparent shadow-none" : "bg-white",
          !transparent && (megaOpen || searchOpen) ? "shadow-none" : "",
          !transparent && !(megaOpen || searchOpen) ? "shadow-navbar" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
      <Container className="relative">
        <div
          className={`relative flex min-w-0 items-center justify-between gap-2 py-[var(--navbar-pad-y)] lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] ${
            searchOpen ? "lg:gap-x-6 xl:gap-x-8" : "lg:gap-x-4 xl:gap-x-8"
          }`}
        >
          <Link
            href="/"
            className={`shrink-0 justify-self-start rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 ${
              lightNav ? "focus-visible:outline-white" : "focus-visible:outline-primary"
            }`}
            onClick={() => {
              closeMega();
              closeSearch();
            }}
          >
            <InBodyLogo
              className={`h-[var(--logo-height)] w-[var(--logo-width)] ${
                lightNav ? "text-white" : "text-primary"
              }`}
            />
            <span className="sr-only">InBody home</span>
          </Link>

          {searchOpen ? (
            <div className="relative min-w-0 flex-1 px-2 sm:px-3 lg:hidden">
              <SearchInput
                id={`${searchId}-mobile`}
                query={query}
                onQuery={setQuery}
                onSubmit={submitSearch}
                active={searchOpen}
                className="w-full min-w-0"
              />
              <SearchResults
                id={`${searchResultsId}-mobile`}
                open={searchOpen}
                query={query}
                onNavigate={closeSearch}
                className="inset-x-0"
              />
            </div>
          ) : null}

          <nav
            aria-label="Primary"
            className={`relative hidden min-w-0 lg:block ${searchOpen ? "w-full" : "justify-self-center"}`}
          >
            <ul
              className={`flex items-center justify-center whitespace-nowrap gap-[var(--nav-gap)] transition-[opacity,transform] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transform-none motion-reduce:transition-none ${
                searchOpen
                  ? "pointer-events-none -translate-y-1.5 opacity-0"
                  : "translate-y-0 opacity-100"
              }`}
              aria-hidden={searchOpen}
              inert={searchOpen}
            >
              {navigation.map((item) => {
                const active = isItemActive(pathname, item);
                const open = megaLabel === item.label;
                const itemMegaId = item.columns ? megaId : undefined;

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (item.columns) openMega(item.label);
                    }}
                  >
                    {item.columns ? (
                      item.href ? (
                        <Link
                          href={item.href}
                          className={navItemClass(active || open, lightNav)}
                          aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                          aria-haspopup="true"
                          aria-expanded={open}
                          aria-controls={itemMegaId}
                          data-mega-trigger
                          onFocus={() => openMega(item.label)}
                          onClick={closeMega}
                        >
                          <NavLabel item={item} open={open} lightNav={lightNav} />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className={navItemClass(active || open, lightNav)}
                          aria-expanded={open}
                          aria-controls={itemMegaId}
                          data-mega-trigger
                          onFocus={() => openMega(item.label)}
                        >
                          <NavLabel item={item} open={open} lightNav={lightNav} />
                        </button>
                      )
                    ) : (
                      <Link
                        href={item.href ?? "/"}
                        className={navItemClass(active, lightNav)}
                        aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                        onClick={closeMega}
                      >
                        <NavLabel item={item} lightNav={lightNav} />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
            <div
              className={`absolute inset-0 flex min-w-0 items-center transition-[opacity,transform] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transform-none motion-reduce:transition-none ${
                searchOpen
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1.5 opacity-0"
              }`}
              inert={!searchOpen}
            >
              <SearchInput
                id={searchId}
                query={query}
                onQuery={setQuery}
                onSubmit={submitSearch}
                active={searchOpen}
                className="w-full min-w-0"
              />
            </div>
            <SearchResults
              id={searchResultsId}
              open={searchOpen}
              query={query}
              onNavigate={closeSearch}
              className="inset-x-0"
            />
          </nav>

          <div className="flex shrink-0 items-center justify-self-end gap-2 sm:gap-3 xl:gap-4">
            <button
              type="button"
              aria-label={searchOpen ? "Close search" : "Search"}
              aria-expanded={searchOpen}
              aria-controls={searchResultsId}
              data-search-trigger
              className={navIconButtonClass(lightNav)}
              onClick={() => (searchOpen ? closeSearch() : openSearch())}
            >
              {searchOpen ? (
                <CloseIcon className="size-[26px]" />
              ) : (
                <SearchIcon className="size-[26px]" />
              )}
            </button>

            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              className={navContactButtonClass(lightNav)}
            >
              Contact
            </Button>

            {searchOpen ? null : (
              <button
                type="button"
                className={`${navIconButtonClass(lightNav)} lg:hidden`}
                aria-expanded={menuOpen}
                aria-controls={menuId}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <CloseIcon className="size-[26px]" /> : <MenuIcon className="size-[26px]" />}
              </button>
            )}
          </div>
        </div>
      </Container>

      <MegaMenu
        id={megaId}
        open={megaOpen}
        activeLabel={activeMega?.label ?? null}
        columns={activeMega?.columns ?? []}
        pathname={pathname}
        onNavigate={closeMega}
      />

      <div className="absolute inset-x-0 top-full z-50 lg:hidden">
        <SlideDown
          open={menuOpen}
          id={menuId}
          className={menuOpen ? "bg-white shadow-navbar" : ""}
        >
          <div className="max-h-[calc(100dvh-var(--navbar-height))] overflow-y-auto overscroll-y-contain">
            <Container>
              <div
                className={`transition-[transform,opacity] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transform-none motion-reduce:transition-none ${
                  menuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                }`}
              >
                <MobileNav
                  key={pathname}
                  items={navigation}
                  pathname={pathname}
                  onNavigate={() => setMenuOpen(false)}
                />
              </div>
            </Container>
          </div>
        </SlideDown>
      </div>
    </header>
      <div className="navbar-spacer" aria-hidden />
    </>
  );
}
