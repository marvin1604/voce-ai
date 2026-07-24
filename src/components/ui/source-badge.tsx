import type { Review } from "@/lib/reviews";

export function SourceBadge({ source }: { source: Review["source"] }) {
  return (
    <div
      className="grid size-[29px] shrink-0 place-items-center rounded-lg border border-app-border bg-[#f8fafb] text-[9px] font-extrabold text-brand"
      aria-label={source === "google" ? "Google" : "Tripadvisor"}
      title={source === "google" ? "Google" : "Tripadvisor"}
    >
      {source === "google" ? "G" : "TA"}
    </div>
  );
}
