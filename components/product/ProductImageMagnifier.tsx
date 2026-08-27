"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const LENS_SIZE = 180;
const ZOOM = 2.5;
/** Desktop px/s — leisurely DVD bounce */
const SPEED_DESKTOP = 72;
/** Narrow viewports: same px/s feels much faster on a small box */
const SPEED_MOBILE = 28;

function bounceSpeed(width: number) {
  return width < 640 ? SPEED_MOBILE : SPEED_DESKTOP;
}

function withSpeed(vx: number, vy: number, speed: number) {
  return {
    vx: (vx === 0 ? 1 : Math.sign(vx)) * speed,
    vy: (vy === 0 ? 1 : Math.sign(vy)) * speed,
  };
}

type ProductImageMagnifierProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  /** Stretch to fill a tall grid column (desktop parameters). */
  fill?: boolean;
  className?: string;
};

type ContainBox = {
  offsetX: number;
  offsetY: number;
  renderW: number;
  renderH: number;
};

function containBox(
  containerW: number,
  containerH: number,
  naturalW: number,
  naturalH: number,
): ContainBox {
  if (containerW <= 0 || containerH <= 0 || naturalW <= 0 || naturalH <= 0) {
    return { offsetX: 0, offsetY: 0, renderW: 0, renderH: 0 };
  }

  const imageAspect = naturalW / naturalH;
  const containerAspect = containerW / containerH;

  if (imageAspect > containerAspect) {
    const renderW = containerW;
    const renderH = containerW / imageAspect;
    return {
      renderW,
      renderH,
      offsetX: 0,
      offsetY: (containerH - renderH) / 2,
    };
  }

  const renderH = containerH;
  const renderW = containerH * imageAspect;
  return {
    renderW,
    renderH,
    offsetX: (containerW - renderW) / 2,
    offsetY: 0,
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const imageClass = (fill: boolean) =>
  fill
    ? "h-full w-full object-contain object-center select-none"
    : "mx-auto block h-auto w-full object-contain select-none";

export function ProductImageMagnifier({
  src,
  alt,
  width,
  height,
  sizes = "32rem",
  fill = false,
  className = "",
}: ProductImageMagnifierProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const zoomWrapRef = useRef<HTMLDivElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number | null>(null);
  const posRef = useRef({ x: 24, y: 24 });
  const velRef = useRef({
    vx: SPEED_DESKTOP * (Math.random() > 0.5 ? 1 : -1),
    vy: SPEED_DESKTOP * (Math.random() > 0.5 ? 1 : -1),
  });
  const lastTsRef = useRef<number | null>(null);
  const hoveringRef = useRef(false);
  const sizeRef = useRef({ w: 0, h: 0 });

  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);

  function paintLens(x: number, y: number, originX: number, originY: number, w: number, h: number) {
    const lens = lensRef.current;
    const wrap = zoomWrapRef.current;
    const img = zoomImgRef.current;
    if (!lens || !wrap || !img) return;

    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;
    wrap.style.left = `${-x}px`;
    wrap.style.top = `${-y}px`;
    wrap.style.width = `${w}px`;
    wrap.style.height = `${h}px`;
    img.style.transform = `scale(${ZOOM})`;
    img.style.transformOrigin = `${originX}px ${originY}px`;
  }

  function placeAtCenter(centerX: number, centerY: number, keepInBounds: boolean) {
    const { w, h } = sizeRef.current;
    if (w <= LENS_SIZE || h <= LENS_SIZE) return;

    const half = LENS_SIZE / 2;
    let x = centerX - half;
    let y = centerY - half;
    let originX = centerX;
    let originY = centerY;

    if (keepInBounds) {
      x = clamp(x, 0, w - LENS_SIZE);
      y = clamp(y, 0, h - LENS_SIZE);
      originX = x + half;
      originY = y + half;
    }

    posRef.current = { x, y };
    paintLens(x, y, originX, originY, w, h);
  }

  // Enable loupe when motion is allowed; measure container for bounce bounds
  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setActive(!motionMq.matches);
    syncMotion();
    motionMq.addEventListener("change", syncMotion);

    const el = containerRef.current;
    if (!el) {
      return () => motionMq.removeEventListener("change", syncMotion);
    }

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width: w, height: h } = entry.contentRect;
      sizeRef.current = { w, h };
      velRef.current = withSpeed(velRef.current.vx, velRef.current.vy, bounceSpeed(w));
      if (!hoveringRef.current && w > LENS_SIZE && h > LENS_SIZE) {
        placeAtCenter(posRef.current.x + LENS_SIZE / 2, posRef.current.y + LENS_SIZE / 2, true);
      }
    });
    ro.observe(el);

    return () => {
      motionMq.removeEventListener("change", syncMotion);
      ro.disconnect();
    };
  }, []);

  // DVD bounce — DOM paints only, no React setState per frame
  useEffect(() => {
    if (!active) return;

    const tick = (ts: number) => {
      const { w, h } = sizeRef.current;

      if (w > LENS_SIZE && h > LENS_SIZE && !hoveringRef.current) {
        const last = lastTsRef.current ?? ts;
        const dt = Math.min((ts - last) / 1000, 0.05);
        lastTsRef.current = ts;

        const maxX = w - LENS_SIZE;
        const maxY = h - LENS_SIZE;
        let { x, y } = posRef.current;
        let { vx, vy } = velRef.current;
        const speed = bounceSpeed(w);

        x += vx * dt;
        y += vy * dt;

        if (x <= 0) {
          x = 0;
          vx = speed;
        } else if (x >= maxX) {
          x = maxX;
          vx = -speed;
        }

        if (y <= 0) {
          y = 0;
          vy = speed;
        } else if (y >= maxY) {
          y = maxY;
          vy = -speed;
        }

        posRef.current = { x, y };
        velRef.current = { vx, vy };
        placeAtCenter(x + LENS_SIZE / 2, y + LENS_SIZE / 2, true);
      } else {
        lastTsRef.current = ts;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [active]);

  function takeOver(clientX: number, clientY: number) {
    const el = containerRef.current;
    if (!el || !active) return;

    const rect = el.getBoundingClientRect();
    const box = containBox(rect.width, rect.height, width, height);
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const overImage =
      x >= box.offsetX &&
      x <= box.offsetX + box.renderW &&
      y >= box.offsetY &&
      y <= box.offsetY + box.renderH;

    // Left the product pixels but still inside the box — resume DVD
    if (!overImage) {
      if (hoveringRef.current) {
        hoveringRef.current = false;
        setHovering(false);
        lastTsRef.current = null;
      }
      return;
    }

    hoveringRef.current = true;
    setHovering(true);
    lastTsRef.current = null;
    placeAtCenter(x, y, false);
  }

  function release() {
    hoveringRef.current = false;
    setHovering(false);
    lastTsRef.current = null;
  }

  return (
    <div
      ref={containerRef}
      className={[
        "product-image-magnifier relative",
        fill ? "h-full w-full" : "w-full",
        active && hovering ? "cursor-none" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseEnter={(event) => takeOver(event.clientX, event.clientY)}
      onMouseMove={(event) => takeOver(event.clientX, event.clientY)}
      onMouseLeave={release}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        sizes={sizes}
        draggable={false}
        className={imageClass(fill)}
      />

      {active ? (
        <div
          ref={lensRef}
          aria-hidden
          className="pointer-events-none absolute z-10 overflow-hidden rounded-full shadow-[0_10px_32px_rgba(15,15,15,0.2)]"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            left: 0,
            top: 0,
          }}
        >
          <div className="absolute inset-0 bg-white" />
          <div ref={zoomWrapRef} className="absolute" style={{ left: 0, top: 0 }}>
            {/* Native img so we can paint transformOrigin every frame without Next Image remounts */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={zoomImgRef}
              src={src}
              alt=""
              width={width}
              height={height}
              draggable={false}
              className={imageClass(fill)}
              style={{ transform: `scale(${ZOOM})`, transformOrigin: "50% 50%" }}
            />
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/45 via-transparent to-black/10 ring-1 ring-inset ring-white/70" />
          <div className="absolute inset-0 rounded-full border border-white/60" />
        </div>
      ) : null}
    </div>
  );
}
