import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Star,
} from "lucide-react";
import type { ReactNode } from "react";
import { SourceBadge } from "@/components/ui/source-badge";
import { type Review, topicLabels } from "@/lib/reviews";

export function MetricCard({
  label,
  value,
  hint,
  icon,
  change,
  inverse = false,
}: {
  label: string;
  value: string;
  hint: string;
  icon: ReactNode;
  change?: number;
  inverse?: boolean;
}) {
  const positive = inverse ? (change ?? 0) < 0 : (change ?? 0) >= 0;

  return (
    <article className="rounded-[11px] border border-app-border bg-app-surface px-[18px] pt-[17px] pb-[15px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:px-4 max-[520px]:py-[15px]">
      <div className="flex items-center justify-between text-[11px] font-semibold text-app-muted">
        <span>{label}</span>
        <i className="grid size-[34px] place-items-center rounded-[9px] bg-[#eaf3fb] text-brand">
          {icon}
        </i>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <strong className="text-[28px] tracking-[-.04em] max-[520px]:text-[25px]">
          {value}
        </strong>
        <span className="text-[10px] text-[#98a3ad]">{hint}</span>
      </div>
      {change === undefined ? <div className="mt-[9px] text-[9px] text-[#98a3ad]">Dati reali disponibili</div> : <div
        className={`mt-[9px] flex items-center gap-[3px] text-[9px] ${
          positive ? "text-success" : "text-danger"
        }`}
      >
        {change >= 0 ? (
          <ArrowUpRight size={15} />
        ) : (
          <ArrowDownRight size={15} />
        )}
        <strong>{Math.abs(change)}%</strong>
        <span className="ml-[3px] text-[#98a3ad]">
          rispetto al periodo precedente
        </span>
      </div>}
    </article>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: string;
}) {
  return (
    <header className="flex items-start justify-between gap-3">
      <div>
        <h3 className="m-0 text-[13px] tracking-[-.015em]">{title}</h3>
        <p className="mt-1 mb-0 text-[9px] text-[#8a97a3]">{subtitle}</p>
      </div>
      {action && (
        <button className="flex items-center gap-1 border-0 bg-transparent text-[9px] font-bold text-brand">
          {action} <ArrowRight size={15} />
        </button>
      )}
    </header>
  );
}

export function SentimentBreakdown({ reviews }: { reviews: Review[] }) {
  const data = ["positive", "neutral", "negative"].map((sentiment) => {
    const count = reviews.filter(
      (review) => review.expected_sentiment === sentiment,
    ).length;

    return {
      sentiment,
      count,
      percent: Math.round((count / Math.max(reviews.length, 1)) * 100),
    };
  });

  return (
    <div className="flex min-h-[210px] items-center justify-center gap-[30px] max-[520px]:gap-[18px]">
      <div
        className="grid size-[126px] shrink-0 place-items-center rounded-full max-[520px]:size-[108px]"
        style={{
          background: `conic-gradient(#30a46c 0 ${data[0].percent}%, #f5a524 ${data[0].percent}% ${data[0].percent + data[1].percent}%, #d64545 ${data[0].percent + data[1].percent}% 100%)`,
        }}
      >
        <div className="grid size-[88px] place-items-center content-center rounded-full bg-white max-[520px]:size-[76px]">
          <strong className="block text-[21px]">{reviews.length}</strong>
          <span className="block text-[8px] text-app-muted">recensioni</span>
        </div>
      </div>
      <div className="w-[130px]">
        {data.map((item) => (
          <div
            key={item.sentiment}
            className="grid grid-cols-[8px_1fr_auto] items-center gap-[7px] border-b border-[#edf1f4] py-2 text-[9px]"
          >
            <i
              className={`size-[7px] rounded-full ${
                item.sentiment === "positive"
                  ? "bg-success"
                  : item.sentiment === "neutral"
                    ? "bg-warning"
                    : "bg-danger"
              }`}
            />
            <span>
              {item.sentiment === "positive"
                ? "Positivo"
                : item.sentiment === "neutral"
                  ? "Neutrale"
                  : "Negativo"}
            </span>
            <strong className="text-[10px]">{item.percent}%</strong>
            <small className="col-start-2 text-[8px] text-[#a0aab3]">
              {item.count}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewRow({
  review,
  expanded = false,
}: {
  review: Review;
  expanded?: boolean;
}) {
  return (
    <div
      className={`review-row relative flex items-start gap-[10px] border-b border-[#edf1f4] py-[13px] last:border-b-0 ${
        expanded ? "expanded" : ""
      }`}
    >
      <SourceBadge source={review.source} />
      <div className="review-copy min-w-0 flex-1">
        <div className="flex items-center gap-[5px] pr-[62px] text-[8px] text-[#94a0aa]">
          <strong className="text-[9px] text-[#425362]">
            {review.source === "google" ? "Utente Google" : "Utente Tripadvisor"}
          </strong>
          <span>•</span>
          <span>
            {new Date(review.published_at).toLocaleDateString("it-IT", {
              day: "2-digit",
              month: "short",
            })}
          </span>
        </div>
        <div className="mt-1 flex gap-px text-warning">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={13}
              fill={index < review.rating ? "currentColor" : "none"}
            />
          ))}
        </div>
        <p
          className={`mt-1.5 mb-0 overflow-hidden text-[#657582] ${
            expanded
              ? "block text-[10px] leading-[1.45]"
              : "line-clamp-2 text-[9px] leading-[1.45]"
          }`}
        >
          {review.comment}
        </p>
        {expanded && (
          <div className="mt-[9px] flex flex-wrap gap-[5px]">
            {review.expected_topics.map((topic) => (
              <span
                className="rounded-[5px] bg-[#eef3f6] px-[7px] py-1 text-[8px] text-[#617687]"
                key={topic}
              >
                {topicLabels[topic] ?? topic}
              </span>
            ))}
          </div>
        )}
      </div>
      <span
        className={`absolute top-[13px] right-0 rounded-[5px] px-[7px] py-1 text-[7px] font-bold ${
          review.expected_sentiment === "negative"
            ? "bg-[#feecec] text-[#b63a3a]"
            : review.expected_sentiment === "neutral"
              ? "bg-[#fff4dc] text-[#a76a09]"
              : "bg-[#e7f7ef] text-[#238052]"
        }`}
      >
        {review.expected_sentiment === "negative"
          ? "Negativa"
          : review.expected_sentiment === "neutral"
            ? "Neutrale"
            : "Positiva"}
      </span>
    </div>
  );
}
