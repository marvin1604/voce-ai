import { ArrowRight, Sparkles } from "lucide-react";
import { topicLabels } from "@/lib/reviews";
import type { OverviewTopic } from "./overview-types";

type PriorityInsightProps = { topics: OverviewTopic[]; onExploreTopics: () => void };

export function PriorityInsight({ topics, onExploreTopics }: PriorityInsightProps) {
  const topic = topics[0];
  return (
    <section className="mb-[17px] flex flex-wrap items-start gap-[15px] rounded-[11px] border border-[#bad9ef] bg-[radial-gradient(circle_at_100%_0%,rgba(92,175,230,.13),transparent_35%)] bg-[#f4faff] p-[15px] sm:flex-nowrap sm:p-[18px]">
      <div className="grid size-[42px] shrink-0 place-items-center rounded-[10px] bg-brand text-white"><Sparkles size={22} /></div>
      <div className="min-w-0 flex-1">
        <span className="text-[9px] font-extrabold tracking-[.08em] text-brand uppercase">In evidenza · esempio</span>
        <h2 className="mt-1 mb-0 text-base leading-tight font-bold tracking-[-.02em]">{topic ? `${topicLabels[topic.name] ?? topic.name}: l’argomento più citato` : "Nessun argomento nel periodo selezionato"}</h2>
        <p className="my-2 text-[11px] leading-[1.55] text-[#5a7081]">{topic ? `Compare in ${topic.count} recensioni di esempio; ${topic.negative} hanno sentiment complessivo negativo.` : "Seleziona un altro periodo per esplorare i dati dimostrativi."}</p>
        {topic && <button className="flex items-center gap-1 border-0 bg-transparent p-0 text-[10px] font-bold text-brand" onClick={onExploreTopics}>Esplora gli argomenti <ArrowRight size={14} /></button>}
      </div>
    </section>
  );
}
