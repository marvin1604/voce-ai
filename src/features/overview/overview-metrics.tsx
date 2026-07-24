import {
  AlertTriangle,
  MessageSquareText,
  Sparkles,
  Star,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/dashboard-widgets";
import type { Period } from "@/lib/reviews";
import type { OverviewMetrics } from "./overview-types";

type OverviewMetricsGridProps = {
  metrics: OverviewMetrics;
  reviewCount: number;
  period: Period;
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
        label="Recensioni analizzate"
        value={String(reviewCount)}
        hint={period === "all" ? "4 mesi" : "nel periodo"}
        icon={<MessageSquareText size={20} />}
        change={12}
      />
      <MetricCard
        label="Sentiment positivo"
        value={`${metrics.positive}%`}
        hint="delle recensioni"
        icon={<Sparkles size={20} />}
        change={5}
      />
      <MetricCard
        label="Richiedono attenzione"
        value={String(metrics.urgent || metrics.negative)}
        hint="recensioni"
        icon={<AlertTriangle size={20} />}
        change={-18}
        inverse
      />
    </section>
  );
}
