import { Lightbulb, Sparkles } from "lucide-react";

type PriorityInsightProps = { analyzedCount: number; reviewCount: number; urgent: number };

export function PriorityInsight({ analyzedCount, reviewCount, urgent }: PriorityInsightProps) {
  const hasAnalysis = analyzedCount > 0;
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
            {urgent ? "Alta priorità" : "Prossimo passo"}
          </b>
        </div>
        <h2 className="m-0 text-base leading-tight font-bold tracking-[-.02em]">
          {hasAnalysis ? `Analisi completata per ${analyzedCount} di ${reviewCount} recensioni` : "Le recensioni di Cosmo sono pronte per l’analisi"}
        </h2>
        <p className="my-[6px] mb-[10px] max-w-[850px] text-[11px] leading-[1.55] text-[#5a7081]">
          {hasAnalysis
            ? urgent
              ? `Gemini ha rilevato ${urgent} recensioni con urgenza media o alta. Puoi trovarle nella sezione “Richiedono attenzione”.`
              : "L’Overview ora usa il sentiment e gli argomenti estratti da Gemini. Continua ad analizzare recensioni per un quadro più completo."
            : "Abbiamo caricato i dati reali. Il prossimo passo è analizzarli per rilevare sentiment, argomenti e segnali prioritari."}
        </p>
        <div className="flex items-center gap-2 text-[#456477]">
          <Lightbulb className="text-warning" size={18} />
          <p className="m-0 text-[10px]">
            <strong>Prossima azione:</strong> {hasAnalysis ? "analizzare le recensioni rimanenti." : "attivare l’analisi IA delle recensioni."}
          </p>
        </div>
      </div>
    </section>
  );
}
