"use client";

import { useEffect } from "react";

type HeroNavToneProps = {
  /** Top-of-hero color so any seam above the sticky nav isn’t white. */
  fill: string;
};

/** Registers a page hero so the navbar can sit transparent over it. */
export function HeroNavTone({ fill }: HeroNavToneProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.heroNav = "1";
    root.style.setProperty("--hero-seam-fill", fill);
    return () => {
      delete root.dataset.heroNav;
      root.style.removeProperty("--hero-seam-fill");
    };
  }, [fill]);

  return null;
}
