import {
  AlertTriangle,
  MessageSquareText,
  Sparkles,
  Star,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/dashboard-widgets";
import type { OverviewMetrics } from "./overview-types";

type OverviewMetricsGridProps = {
  metrics: OverviewMetrics;
  reviewCount: number;
  period: string;
  averageChange: number;
};

export function OverviewMetricsGrid({
  metrics,
  reviewCount,
  period,
  averageChange,
}: OverviewMetricsGridProps) {
  return (
    <section className="mb-[17px] grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        label="Valutazione media"
        value={metrics.average.toFixed(2)}
        hint="su 5,0"
        icon={<Star size={20} />}
        change={averageChange}
      />
      <MetricCard
        label="Recensioni caricate"
        value={String(reviewCount)}
        hint={period === "all" ? "4 mesi" : "nel periodo"}
        icon={<MessageSquareText size={20} />}
        change={undefined}
      />
      <MetricCard
        label="Sentiment positivo"
        value="—"
        hint="in attesa IA"
        icon={<Sparkles size={20} />}
        change={undefined}
      />
      <MetricCard
        label="Richiedono attenzione"
        value="—"
        hint="in attesa IA"
        icon={<AlertTriangle size={20} />}
        change={undefined}
        inverse
      />
    </section>
  );
}
