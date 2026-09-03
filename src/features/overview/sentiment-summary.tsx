import { CardHeader } from "@/components/dashboard/dashboard-widgets";

export function SentimentSummary() {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Sentiment dei clienti"
        subtitle="Disponibile dopo l’analisi IA"
      />
      <div className="grid min-h-[210px] place-items-center text-center"><p className="max-w-[210px] text-[10px] leading-[1.6] text-[#8a97a3]">Le recensioni reali sono caricate. Il sentiment verrà calcolato quando attiveremo l’analisi IA.</p></div>
    </article>
  );
}
