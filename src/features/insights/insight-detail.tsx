import { Lightbulb, Sparkles, X } from "lucide-react";
import { ReviewRow } from "@/components/dashboard/dashboard-widgets";
import { reviews as reviewsData } from "@/lib/reviews";
import type { Insight } from "./insight-types";

export function InsightDetail({
  insight,
  onClose,
}: {
  insight: Insight;
  onClose: () => void;
}) {
  const evidence = reviewsData
    .filter((review) => review.expected_topics.includes(insight.topic))
    .sort(
      (a, b) =>
        new Date(b.published_at).getTime() -
        new Date(a.published_at).getTime(),
    )
    .slice(0, 6);

  return (
    <div className="fixed inset-0 z-60">
      <button
        className="absolute inset-0 w-full border-0 bg-[rgba(10,32,49,.42)] backdrop-blur-[2px]"
        aria-label="Chiudi analisi"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-[570px] overflow-y-auto bg-white p-[27px] shadow-[-20px_0_50px_rgba(10,31,46,.16)]">
        <header className="flex items-start justify-between gap-5 border-b border-app-border pb-5">
          <div>
            <span className="text-[9px] font-extrabold tracking-[.08em] text-brand uppercase">
              Analisi completa
            </span>
            <h2 className="mt-1.5 mb-0 text-[22px] tracking-[-.03em]">
              {insight.title}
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
        <div className="mt-[19px] flex gap-[11px] rounded-[9px] bg-[var(--blue-soft)] p-[15px] text-brand">
          <Sparkles className="shrink-0" size={19} />
          <div className="text-[#4a6578]">
            <strong className="text-[10px]">Interpretazione Voce AI</strong>
            <p className="mt-[5px] mb-0 text-[10px] leading-[1.55]">
              {insight.description} La conclusione deriva dai pattern ripetuti
              nelle recensioni sottostanti.
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-start gap-[9px] rounded-lg border border-[#f0d9a7] bg-[#fffbf2] p-3 text-[#695f4f]">
          <Lightbulb className="shrink-0 text-warning" size={17} />
          <p className="m-0 text-[9px] leading-normal">
            <strong className="mb-[3px] block text-[#514a3f]">
              Azione raccomandata
            </strong>
            {insight.action}
          </p>
        </div>
        <h3 className="mt-[22px] mb-0 text-[11px]">
          Evidenze ({evidence.length})
        </h3>
        <div>
          {evidence.map((review) => (
            <ReviewRow key={review.id} review={review} expanded />
          ))}
        </div>
      </aside>
    </div>
  );
}
