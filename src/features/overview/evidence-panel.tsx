import { Sparkles, X } from "lucide-react";
import { ReviewRow } from "@/components/dashboard/dashboard-widgets";
import type { Review } from "@/lib/reviews";

type EvidencePanelProps = {
  reviews: Review[];
  onClose: () => void;
};

export function EvidencePanel({ reviews, onClose }: EvidencePanelProps) {
  return (
    <div className="fixed inset-0 z-60">
      <button
        className="absolute inset-0 w-full border-0 bg-[rgba(10,32,49,.42)] backdrop-blur-[2px]"
        aria-label="Chiudi evidenze"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-[500px] overflow-y-auto bg-white p-[27px] shadow-[-20px_0_50px_rgba(10,31,46,.16)]">
        <header className="flex items-start justify-between gap-5 border-b border-app-border pb-5">
          <div>
            <span className="text-[9px] font-extrabold tracking-[.08em] text-brand uppercase">
              Evidenze dell’insight
            </span>
            <h2 className="mt-1.5 mb-0 text-[22px] tracking-[-.03em]">
              Tempi di attesa a pranzo
            </h2>
          </div>
          <button
            className="grid size-[38px] shrink-0 place-items-center rounded-[9px] border border-app-border bg-white text-[#526372]"
            onClick={onClose}
            aria-label="Chiudi"
          >
            <X size={20} />
          </button>
        </header>
        <div className="mt-[19px] mb-1.5 flex gap-[10px] rounded-[9px] bg-[#eaf3fb] p-[13px] text-[#4b687c]">
          <Sparkles className="shrink-0 text-brand" size={19} />
          <p className="m-0 text-[10px] leading-normal">
            Queste recensioni collegano direttamente le attese al servizio del
            pranzo di giugno.
          </p>
        </div>
        <div className="[&>div]:py-[17px]">
          {reviews.map((review) => (
            <ReviewRow key={review.id} review={review} expanded />
          ))}
        </div>
      </aside>
    </div>
  );
}
