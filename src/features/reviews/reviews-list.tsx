import { ArrowRight, Search, Star } from "lucide-react";
import { SourceBadge } from "@/components/ui/source-badge";
import {
  sentimentLabel,
  topicLabels,
  urgencyLabel,
} from "@/lib/reviews";
import { sentimentClasses, urgencyClasses } from "./review-styles";
import type { Review } from "./review-types";

export function ReviewsList({
  reviews,
  isLoading,
  onSelect,
  onReset,
}: {
  reviews: Review[];
  isLoading: boolean;
  onSelect: (review: Review) => void;
  onReset: () => void;
}) {
  return (
    <section className="min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)]">
      <header className="flex items-center justify-between border-b border-app-border px-[19px] py-[17px]">
        <div>
          <strong className="block text-xs">{reviews.length} recensioni</strong>
          <span className="mt-0.5 block text-[8px] text-[#929da7]">
            Ordinate dalla più recente
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-[9px] font-bold text-[#63798a]">
          <i className="h-[7px] w-[7px] rounded-full bg-[#9ba8b1] shadow-[0_0_0_4px_rgba(155,168,177,.1)]" />
          Analisi in attesa
        </span>
      </header>
      <div className="grid grid-cols-[minmax(360px,1fr)_100px_100px_90px_18px] gap-3.5 bg-[#f8fafb] px-[19px] py-2.5 text-[8px] font-bold tracking-[.05em] text-[#8d99a4] uppercase max-[1100px]:hidden">
        <span>Recensione</span><span>Valutazione</span>
        <span>Sentiment</span><span>Urgenza</span>
      </div>
      <div>
        {isLoading && <div className="p-6 text-center text-[10px] text-[#8d99a4]">Caricamento recensioni reali…</div>}
        {!isLoading && reviews.map((review) => (
          <ReviewListItem key={review.id} review={review} onSelect={onSelect} />
        ))}
        {!isLoading && !reviews.length && <EmptyReviews onReset={onReset} />}
      </div>
    </section>
  );
}

function ReviewListItem({
  review,
  onSelect,
}: {
  review: Review;
  onSelect: (review: Review) => void;
}) {
  return (
    <button
      className="grid w-full grid-cols-[minmax(360px,1fr)_100px_100px_90px_18px] items-center gap-3.5 border-0 border-b border-[#edf1f4] bg-white px-[19px] py-[15px] text-left text-inherit transition-colors last:border-b-0 hover:bg-[#f8fbfd] max-[1100px]:grid-cols-[minmax(300px,1fr)_70px_85px_75px_18px] max-[780px]:grid-cols-[1fr_auto] max-[780px]:gap-2"
      onClick={() => onSelect(review)}
    >
      <div className="flex min-w-0 items-start gap-3 max-[780px]:col-span-full">
        <SourceBadge source={review.source} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <strong className="text-[10px]">
              {review.authorName || (review.source === "google" ? "Utente Google" : review.source === "tripadvisor" ? "Utente Tripadvisor" : "Importazione manuale")}
            </strong>
            <span className="text-[8px] text-[#98a3ad]">
              {new Date(review.published_at).toLocaleDateString("it-IT", {
                day: "2-digit", month: "short", year: "numeric",
              })}
            </span>
          </div>
          <p className="mt-1 overflow-hidden text-ellipsis whitespace-nowrap text-[9px] leading-[1.45] text-[#61717e] max-[780px]:whitespace-normal">
            {review.comment}
          </p>
          <div className="mt-[7px] flex gap-1">
            {review.expected_topics.slice(0, 2).map((topic) => (
              <span className="rounded-[5px] bg-[#eef3f6] px-1.5 py-[3px] text-[7px] text-[#63798a]" key={topic}>
                {topicLabels[topic] ?? topic}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 text-[10px] text-warning max-[780px]:hidden">
        <strong>{review.rating}.0</strong><Star size={14} fill="currentColor" />
      </div>
      <span className={`justify-self-start rounded-[5px] px-2 py-1 text-[8px] font-bold ${sentimentClasses[review.expected_sentiment]}`}>
        {sentimentLabel(review.expected_sentiment)}
      </span>
      <span className={`justify-self-start rounded-[5px] px-2 py-1 text-[8px] font-bold max-[780px]:hidden ${urgencyClasses[review.expected_urgency]}`}>
        {urgencyLabel(review.expected_urgency)}
      </span>
      <ArrowRight className="text-[#98a5af] max-[780px]:col-start-2 max-[780px]:row-start-2" size={17} />
    </button>
  );
}

function EmptyReviews({ onReset }: { onReset: () => void }) {
  return (
    <div className="grid min-h-[280px] content-center place-items-center text-center text-[#94a1ab]">
      <Search size={24} />
      <strong className="mt-2.5 text-xs text-[#4e5f6d]">Nessuna recensione trovata</strong>
      <p className="mt-1 mb-3 text-[9px]">Modifica la ricerca o azzera i filtri.</p>
      <button className="border-0 bg-transparent text-[10px] font-bold text-brand" onClick={onReset}>
        Azzera filtri
      </button>
    </div>
  );
}
