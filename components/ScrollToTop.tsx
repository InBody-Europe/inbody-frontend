"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

/** Keep route changes pinned to the top — hero layout shifts can otherwise leave a stale offset. */
export function ScrollToTop() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    scrollToTop();
    // HeroNavTone + navbar spacer toggle after paint — reset again once layout settles.
    const raf = requestAnimationFrame(scrollToTop);
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    scrollToTop();
  }, [pathname]);

  return null;
}
