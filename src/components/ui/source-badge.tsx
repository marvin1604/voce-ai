export function SourceBadge({ source }: { source: string }) {
  const label = source === "google" ? "Google" : source === "tripadvisor" ? "Tripadvisor" : "Manuale";
  return (
    <div
      className="grid size-[29px] shrink-0 place-items-center rounded-lg border border-app-border bg-[#f8fafb] text-[9px] font-extrabold text-brand"
      aria-label={label}
      title={label}
    >
      {source === "google" ? "G" : source === "tripadvisor" ? "TA" : "M"}
    </div>
  );
}
