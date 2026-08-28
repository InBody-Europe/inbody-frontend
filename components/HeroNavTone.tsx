"use client";

import { useLayoutEffect } from "react";
import type { HeroNavStyle } from "@/lib/hero-nav-style";

type HeroNavToneProps = {
  /** Top-of-hero color so any seam above the sticky nav isn’t white. */
  fill: string;
  /** Transparent navbar colors over the hero. Defaults to ink/red logo + links. */
  navStyle?: HeroNavStyle;
};

/** Registers a page hero so the navbar can sit transparent over it. */
export function HeroNavTone({ fill, navStyle = "default" }: HeroNavToneProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.heroNav = "1";
    root.style.setProperty("--hero-seam-fill", fill);

    if (navStyle === "light") {
      root.dataset.heroNavStyle = "light";
    } else {
      delete root.dataset.heroNavStyle;
    }

    // Spacer removal shifts layout — keep the viewport at the hero top.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      delete root.dataset.heroNav;
      delete root.dataset.heroNavStyle;
      root.style.removeProperty("--hero-seam-fill");
    };
  }, [fill, navStyle]);

  return null;
}
