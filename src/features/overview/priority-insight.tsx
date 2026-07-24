import { ArrowRight, Lightbulb, Sparkles } from "lucide-react";

type PriorityInsightProps = {
  evidenceCount: number;
  onOpenEvidence: () => void;
};

export function PriorityInsight({
  evidenceCount,
  onOpenEvidence,
}: PriorityInsightProps) {
  return (
    <section className="mb-[17px] flex flex-wrap items-start gap-[15px] rounded-[11px] border border-[#bad9ef] bg-[radial-gradient(circle_at_100%_0%,rgba(92,175,230,.13),transparent_35%)] bg-[#f4faff] p-[15px] sm:flex-nowrap sm:p-[18px]">
      <div className="grid size-[42px] shrink-0 place-items-center rounded-[10px] bg-brand text-white">
        <Sparkles size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-[5px] flex items-center gap-[9px]">
          <span className="text-[9px] font-extrabold tracking-[.08em] text-brand uppercase">
            Insight prioritario
          </span>
          <b className="rounded-[5px] bg-[#feeaea] px-[7px] py-[3px] text-[8px] text-[#b43b3b]">
            Alta priorità
          </b>
        </div>
        <h2 className="m-0 text-base leading-tight font-bold tracking-[-.02em]">
          I tempi di attesa a pranzo stanno aumentando
        </h2>
        <p className="my-[6px] mb-[10px] max-w-[850px] text-[11px] leading-[1.55] text-[#5a7081]">
          A giugno le segnalazioni negative sui tempi di attesa sono aumentate e
          si concentrano tra le 12:00 e le 14:00. La tendenza è supportata da{" "}
          {evidenceCount} recensioni recenti.
        </p>
        <div className="flex items-center gap-2 text-[#456477]">
          <Lightbulb className="text-warning" size={18} />
          <p className="m-0 text-[10px]">
            <strong>Azione suggerita:</strong> rivedere la distribuzione del
            personale e il processo di pagamento durante il pranzo.
          </p>
        </div>
      </div>
      <button
        className="flex w-full items-center justify-center gap-2 self-center rounded-lg border-0 bg-white px-[13px] py-[10px] text-[11px] font-bold text-brand shadow-[0_3px_12px_rgba(29,83,120,.08)] sm:w-auto"
        onClick={onOpenEvidence}
      >
        Vedi evidenze <ArrowRight size={17} />
      </button>
    </section>
  );
}
