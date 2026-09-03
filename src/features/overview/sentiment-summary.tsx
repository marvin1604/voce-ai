import { CardHeader } from "@/components/dashboard/dashboard-widgets";
import type { OverviewSentiment } from "./overview-types";

type SentimentSummaryProps = { sentiment: OverviewSentiment };

const rows = [
  { key: "positive", label: "Positivo", color: "bg-[#46a37b]" },
  { key: "neutral", label: "Neutro", color: "bg-[#9aa9b5]" },
  { key: "mixed", label: "Misto", color: "bg-[#d2a348]" },
  { key: "negative", label: "Negativo", color: "bg-[#df7575]" },
] as const;

export function SentimentSummary({ sentiment }: SentimentSummaryProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Sentiment dei clienti"
        subtitle={sentiment.total ? `${sentiment.total} recensioni analizzate` : "Disponibile dopo l’analisi IA"}
      />
      {!sentiment.total ? (
        <div className="grid min-h-[210px] place-items-center text-center"><p className="max-w-[210px] text-[10px] leading-[1.6] text-[#8a97a3]">Il sentiment verrà calcolato quando analizzerai le recensioni con Gemini.</p></div>
      ) : (
        <div className="mt-7 space-y-4">
          {rows.map((row) => {
            const value = sentiment[row.key];
            const percentage = Math.round((value / sentiment.total) * 100);
            return <div key={row.key}>
              <div className="mb-1.5 flex justify-between text-[10px]"><span>{row.label}</span><b>{percentage}%</b></div>
              <div className="h-2 overflow-hidden rounded-full bg-[#edf1f4]"><i className={`block h-full rounded-full ${row.color}`} style={{ width: `${percentage}%` }} /></div>
            </div>;
          })}
        </div>
      )}
    </article>
  );
}
