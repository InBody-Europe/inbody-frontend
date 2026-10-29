import type { ButtonHTMLAttributes, HTMLAttributeAnchorTarget, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "light";
type Size = "sm" | "md" | "lg";

const variantClass: Record<Variant, string> = {
  primary:
    "border-primary bg-primary text-white hover:bg-white hover:text-primary",
  secondary:
    "border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
  /** White fill + red text — for heroes with light/white copy. */
  light:
    "border-primary bg-white text-primary hover:bg-primary hover:text-white",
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
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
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
