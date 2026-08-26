import type { ReactNode } from "react";

type SlideDownProps = {
  open: boolean;
  children: ReactNode;
  className?: string;
  id?: string;
};

export function SlideDown({ open, children, className, id }: SlideDownProps) {
  return (
    <div
      id={id}
      className={`grid transition-[grid-template-rows] duration-[var(--duration-ui)] ease-[var(--ease-out)] motion-reduce:transition-none ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
      aria-hidden={!open}
      inert={!open}
    >
      <div className={`min-h-0 overflow-hidden ${className ?? ""}`}>{children}</div>
    </div>
  );
}
