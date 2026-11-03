import type { ReactNode } from "react";

/** Remounts on sector navigation so page content eases in between medical apps / sectors. */
export default function SectorTemplate({ children }: { children: ReactNode }) {
  return <div className="sector-page-enter">{children}</div>;
}
