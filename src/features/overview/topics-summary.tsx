import { CardHeader } from "@/components/dashboard/dashboard-widgets";
import { topicLabels } from "@/lib/reviews";
import type { OverviewTopic } from "./overview-types";

type TopicsSummaryProps = {
  topics: OverviewTopic[];
};

export function TopicsSummary({ topics }: TopicsSummaryProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Argomenti più citati"
        subtitle="Menzioni nel periodo selezionato"
        action="Tutti gli argomenti"
      />
      <div className="mt-[18px]">
        {!topics.length && <p className="py-8 text-center text-[10px] leading-[1.6] text-[#8a97a3]">Gli argomenti verranno rilevati dopo l’analisi IA delle recensioni.</p>}
        {topics.map((topic) => {
          const negativePercent = Math.round(
            (topic.negative / topic.count) * 100,
          );
          return (
            <div
              className="grid grid-cols-[minmax(125px,1fr)_54px] items-center gap-[15px] border-b border-[#edf1f4] py-[11px] last:border-b-0 sm:grid-cols-[minmax(125px,1fr)_minmax(100px,1.1fr)_54px]"
              key={topic.name}
            >
              <div>
                <strong className="block text-[10px]">
                  {topicLabels[topic.name] ?? topic.name}
                </strong>
                <span className="mt-[3px] block text-[8px] text-[#98a3ad]">
                  {topic.count} menzioni
                </span>
              </div>
              <div className="hidden h-[5px] overflow-hidden rounded bg-[#edf1f4] sm:block">
                <i
                  className="block h-full rounded-[inherit] bg-[#e68484]"
                  style={{ width: `${Math.max(8, negativePercent)}%` }}
                />
              </div>
              <b className="text-right text-[8px] text-danger">
                {negativePercent}% neg.
              </b>
            </div>
          );
        })}
      </div>
    </article>
  );
}
