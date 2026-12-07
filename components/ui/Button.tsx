import type { ButtonHTMLAttributes, HTMLAttributeAnchorTarget, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  /** Red fill + white text; hover → white fill, red border, red text. */
  primary:
    "border-primary bg-primary text-white hover:border-primary hover:bg-white hover:text-primary",
  /** White fill + red border/text; hover → red fill, white text. */
  secondary:
    "border-primary bg-white text-primary hover:border-primary hover:bg-primary hover:text-white focus-visible:bg-primary focus-visible:text-white",
  /** White border, no fill (dark/overlay surfaces); hover → white fill, dark text. */
  ghost:
    "border-white bg-transparent text-white hover:border-white hover:bg-white hover:text-ink focus-visible:bg-white focus-visible:text-ink",
};

const sizeClass: Record<Size, string> = {
  sm: "px-5 py-2",
  md: "px-6 py-2.5",
  lg: "px-8 py-3",
};

type ButtonClassNameOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className,
}: ButtonClassNameOptions = {}) {
  return [
    "inline-flex items-center justify-center rounded-[var(--button-radius)] border-[3px] text-button whitespace-nowrap",
    "transition-[color,background-color,border-color,transform] duration-[var(--duration-button)] ease-[var(--ease-button)]",
    "active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClass[variant],
    sizeClass[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/i.test(href) || href.startsWith("//");
}

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = buttonClassName({ variant, size, className });

  if (href) {
    const rel = target === "_blank" ? "noopener noreferrer" : undefined;

    if (isExternalHref(href)) {
      return (
        <a href={href} className={classes} target={target} rel={rel}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
