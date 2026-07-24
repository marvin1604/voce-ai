import { ArrowRight, Tags, TrendingDown, TrendingUp } from "lucide-react";
import { topicLabels } from "@/lib/reviews";
import type { TopicSummary } from "./topic-types";

type TopicsListProps = {
  topics: TopicSummary[];
  selectedName: string;
  onSelect: (name: string) => void;
};

export function TopicsList({
  topics,
  selectedName,
  onSelect,
}: TopicsListProps) {
  return (
    <article className="min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)]">
      <div className="flex items-start justify-between gap-4 border-b border-app-border p-[18px]">
        <div>
          <h3 className="m-0 text-xs">Tutti gli argomenti</h3>
          <p className="mt-1 mb-0 text-[8px] text-[#929da7]">
            Marzo–giugno 2026
          </p>
        </div>
        <span className="grid h-[27px] min-w-[27px] place-items-center rounded-[7px] bg-brand/10 text-[9px] font-extrabold text-brand">
          {topics.length}
        </span>
      </div>

      <div className="p-[7px]">
        {topics.map((topic) => {
          const isSelected = topic.name === selectedName;

          return (
            <button
              key={topic.name}
              className={`grid w-full grid-cols-[34px_1fr_auto_16px] items-center gap-2.5 rounded-lg border-0 px-2.5 py-3 text-left transition-colors ${
                isSelected
                  ? "bg-brand/10 text-brand"
                  : "bg-transparent text-[#758491] hover:bg-[#f6f9fb]"
              }`}
              onClick={() => onSelect(topic.name)}
            >
              <span
                className={`grid h-8 w-8 place-items-center rounded-lg ${
                  isSelected
                    ? "bg-brand text-white"
                    : "bg-[#edf2f5] text-[#63798a]"
                }`}
              >
                <Tags size={16} />
              </span>
              <span>
                <strong className="block text-[10px] text-[#3e5160]">
                  {topicLabels[topic.name]}
                </strong>
                <small className="mt-[3px] block text-[8px] text-[#98a3ad]">
                  {topic.mentions} menzioni
                </small>
              </span>
              <span
                className={`inline-flex items-center gap-[3px] rounded-md px-[7px] py-[5px] text-[8px] font-extrabold ${
                  topic.change > 0
                    ? "bg-[#feecec] text-[#b43e3e]"
                    : "bg-[#e9f7f0] text-[#258158]"
                }`}
              >
                {topic.change > 0 ? (
                  <TrendingUp size={13} />
                ) : (
                  <TrendingDown size={13} />
                )}
                {Math.abs(topic.change)}%
              </span>
              <ArrowRight size={16} />
            </button>
          );
        })}
      </div>
    </article>
  );
}
