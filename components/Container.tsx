import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Comp = "div",
  className,
  children,
}: ContainerProps) {
  return (
    <Comp
      className={`site-container${className ? ` ${className}` : ""}`}
    >
      {children}
    </Comp>
  );
}
