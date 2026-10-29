"use client";

// Scroll-into-view reveal wrapper used on homepage sections.
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "right" | "left";
};

function isPartiallyVisible(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  if (rect.width <= 0 && rect.height <= 0) return false;

  const viewHeight = window.innerHeight || document.documentElement.clientHeight;
  const visibleHeight = Math.min(rect.bottom, viewHeight) - Math.max(rect.top, 0);
  if (visibleHeight <= 0) return false;

  const minVisible = Math.min(Math.max(rect.height * 0.04, 1), 72);
  return visibleHeight >= minVisible;
}

export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setVisible(true);
      return;
    }

    const reveal = () => setVisible(true);

    if (isPartiallyVisible(node)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        reveal();
        observer.disconnect();
      },
      { threshold: [0, 0.06, 0.12], rootMargin: "0px 0px -2% 0px" },
    );

    observer.observe(node);

    const raf = window.requestAnimationFrame(() => {
      if (isPartiallyVisible(node)) {
        reveal();
        observer.disconnect();
      }
    });

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const style: CSSProperties | undefined = delay
    ? { transitionDelay: visible ? `${delay}ms` : "0ms" }
    : undefined;

  return (
    <div
      ref={ref}
      className={[
        "reveal",
        from === "right" ? "reveal-from-right" : "",
        from === "left" ? "reveal-from-left" : "",
        visible ? "is-visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}
