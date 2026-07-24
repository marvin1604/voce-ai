import {
  CardHeader,
  SentimentBreakdown,
} from "@/components/dashboard/dashboard-widgets";
import type { Review } from "@/lib/reviews";

type SentimentSummaryProps = {
  reviews: Review[];
};

export function SentimentSummary({ reviews }: SentimentSummaryProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Sentiment dei clienti"
        subtitle="Distribuzione complessiva"
        action="Dettagli"
      />
      <SentimentBreakdown reviews={reviews} />
    </article>
  );
}
