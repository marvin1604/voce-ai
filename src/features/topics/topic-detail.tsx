import { TrendingDown, TrendingUp } from "lucide-react";
import { topicLabels } from "@/lib/reviews";
import type { MonthlyTopicCount, TopicSummary } from "./topic-types";

type TopicDetailProps = {
  topic: TopicSummary;
  monthly: MonthlyTopicCount[];
};

export function TopicDetail({ topic, monthly }: TopicDetailProps) {
  const maxMonthly = Math.max(...monthly.map((item) => item.count), 1);

  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[21px] shadow-[0_2px_8px_rgba(24,52,72,.025)]">
      <header className="flex items-start justify-between gap-[15px] max-[520px]:flex-col">
        <div>
          <span className="text-[8px] font-extrabold tracking-[.08em] text-brand uppercase">
            Dettaglio argomento
          </span>
          <h2 className="mt-[5px] mb-0 text-[21px] tracking-[-.03em]">
            {topicLabels[topic.name]}
          </h2>
        </div>
        <span
          className={`inline-flex items-center gap-[3px] rounded-md px-[7px] py-[5px] text-[8px] font-extrabold ${
            topic.change > 0
              ? "bg-[#feecec] text-[#b43e3e]"
              : "bg-[#e9f7f0] text-[#258158]"
          }`}
        >
          {topic.change > 0 ? (
            <TrendingUp size={14} />
          ) : (
            <TrendingDown size={14} />
          )}
          {Math.abs(topic.change)}% vs maggio
        </span>
      </header>

      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {[
          ["Menzioni", topic.mentions],
          ["Negative", `${topic.negativeRate}%`],
          ["Giugno", topic.currentMentions],
        ].map(([label, value]) => (
          <div className="rounded-lg bg-[#f6f9fb] p-[13px]" key={label}>
            <span className="block text-[8px] font-bold text-[#8d9aa5] uppercase">
              {label}
            </span>
            <strong className="mt-[5px] block text-[19px]">{value}</strong>
          </div>
        ))}
      </div>

      <div className="mt-5 grid h-[180px] grid-cols-4 items-end gap-[9%] border-b border-app-border bg-[repeating-linear-gradient(to_bottom,#eef2f5_0,#eef2f5_1px,transparent_1px,transparent_48px)] px-[7%] pt-4">
        {monthly.map((item) => (
          <div
            className="flex h-full flex-col justify-end text-center"
            key={item.month}
          >
            <span
              className={`relative block min-h-3 rounded-t-[7px] rounded-b-sm ${
                item.month === "2026-06" ? "bg-brand" : "bg-[#9fcce9]"
              }`}
              style={{
                height: `${Math.max(10, (item.count / maxMonthly) * 100)}%`,
              }}
            >
              <b className="absolute -top-[18px] left-1/2 -translate-x-1/2 text-[8px] text-[#566774]">
                {item.count}
              </b>
            </span>
            <small className="mt-[7px] -mb-[18px] text-[8px] text-[#82909c] capitalize">
              {new Date(`${item.month}-01`).toLocaleDateString("it-IT", {
                month: "short",
              })}
            </small>
          </div>
        ))}
      </div>
    </article>
  );
}
