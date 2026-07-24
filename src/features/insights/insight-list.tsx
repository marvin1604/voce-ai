import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { reviews as reviewsData } from "@/lib/reviews";
import type { Insight, InsightPriority } from "./insight-types";

const priorityStyles: Record<
  InsightPriority,
  { accent: string; icon: string; badge: string }
> = {
  high: {
    accent: "before:bg-danger",
    icon: "bg-[#feecec] text-danger",
    badge: "bg-[#feecec] text-[#b43e3e]",
  },
  medium: {
    accent: "before:bg-warning",
    icon: "bg-[#fff4dc] text-[#ad7419]",
    badge: "bg-[#fff4dc] text-[#a66c0e]",
  },
  opportunity: {
    accent: "before:bg-success",
    icon: "bg-[#e7f7ef] text-success",
    badge: "bg-[#e7f7ef] text-[#278057]",
  },
};

const priorityLabels: Record<InsightPriority, string> = {
  high: "Alta priorità",
  medium: "Da monitorare",
  opportunity: "Opportunità",
};

type InsightListProps = {
  insights: Insight[];
  reviewed: string[];
  onSelect: (insight: Insight) => void;
  onToggleReviewed: (id: string) => void;
};

export function InsightList({
  insights,
  reviewed,
  onSelect,
  onToggleReviewed,
}: InsightListProps) {
  return (
    <section className="grid grid-cols-3 items-start gap-4 max-[1100px]:grid-cols-2 max-[780px]:grid-cols-1">
      {insights.map((insight) => (
        <InsightCard
          insight={insight}
          isReviewed={reviewed.includes(insight.id)}
          key={insight.id}
          onSelect={onSelect}
          onToggleReviewed={onToggleReviewed}
        />
      ))}
    </section>
  );
}

function InsightCard({
  insight,
  isReviewed,
  onSelect,
  onToggleReviewed,
}: {
  insight: Insight;
  isReviewed: boolean;
  onSelect: (insight: Insight) => void;
  onToggleReviewed: (id: string) => void;
}) {
  const evidence = reviewsData.filter((review) =>
    review.expected_topics.includes(insight.topic),
  );
  const styles = priorityStyles[insight.priority];

  return (
    <article
      className={`relative min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface p-5 shadow-[0_2px_8px_rgba(24,52,72,.025)] before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:content-[''] ${styles.accent}`}
    >
      <header className="flex items-center gap-2">
        <div
          className={`grid size-[35px] shrink-0 place-items-center rounded-[9px] ${styles.icon}`}
        >
          {insight.priority === "opportunity" ? (
            <TrendingUp size={19} />
          ) : (
            <AlertTriangle size={19} />
          )}
        </div>
        <span
          className={`rounded-md px-[7px] py-[5px] text-[7px] font-extrabold ${styles.badge}`}
        >
          {priorityLabels[insight.priority]}
        </span>
        {isReviewed && (
          <span className="ml-auto flex items-center gap-1 rounded-md bg-[#e7f7ef] px-[7px] py-[5px] text-[7px] font-extrabold text-[#278057]">
            <CheckCircle2 size={13} /> Revisionato
          </span>
        )}
      </header>
      <h2 className="mt-[18px] mb-[7px] text-base leading-[1.3] tracking-[-.025em]">
        {insight.title}
      </h2>
      <p className="m-0 min-h-[46px] text-[10px] leading-[1.55] text-[#657684]">
        {insight.description}
      </p>
      <div className="mt-[17px] flex items-center gap-[7px] rounded-lg bg-[#f6f9fb] p-[11px] text-[8px] text-[#71818e]">
        <BarChart3 className="text-brand" size={16} />
        <span>
          <strong>{evidence.length}</strong> recensioni collegate
        </span>
        <span className="ml-auto">
          <strong>
            {
              evidence.filter(
                (item) => item.expected_sentiment === "negative",
              ).length
            }
          </strong>{" "}
          negative
        </span>
      </div>
      <div className="mt-3 flex items-start gap-[9px] rounded-lg border border-[#f0d9a7] bg-[#fffbf2] p-3 text-[#695f4f]">
        <Lightbulb className="shrink-0 text-warning" size={17} />
        <p className="m-0 text-[9px] leading-normal">
          <strong className="mb-[3px] block text-[#514a3f]">
            Azione suggerita
          </strong>
          {insight.action}
        </p>
      </div>
      <footer className="mt-4 flex items-center justify-between gap-2 max-[520px]:flex-col max-[520px]:items-start">
        <button
          className="flex items-center gap-[5px] border-0 bg-transparent text-[8px] font-extrabold text-brand"
          onClick={() => onSelect(insight)}
        >
          Vedi analisi <ArrowRight size={15} />
        </button>
        <button
          className="flex items-center gap-[5px] border-0 bg-transparent text-[8px] font-extrabold text-[#71818e]"
          onClick={() => onToggleReviewed(insight.id)}
        >
          <CheckCircle2 size={15} />
          {isReviewed ? "Annulla revisione" : "Segna revisionato"}
        </button>
      </footer>
    </article>
  );
}
