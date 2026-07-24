import type { ReactNode } from "react";

type StatusBadgeProps = {
  children: ReactNode;
  kind: "sentiment" | "urgency";
  status: string;
};

export function StatusBadge({
  children,
  kind,
  status,
}: StatusBadgeProps) {
  const baseClass = kind === "sentiment" ? "sentiment-pill" : "urgency-pill";
  return <span className={`${baseClass} ${status}`}>{children}</span>;
}
