import { CardHeader } from "@/components/dashboard/dashboard-widgets";
import { SourceBadge } from "@/components/ui/source-badge";
import { Star } from "lucide-react";
import type { OverviewReview } from "./overview-types";

type AttentionReviewsProps = {
  reviews: OverviewReview[];
};

export function AttentionReviews({ reviews }: AttentionReviewsProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Da non perdere"
        subtitle="Valutazione di 1 o 2 stelle"
        action="Vedi tutte"
      />
      <div className="mt-[9px]">
        {reviews.length ? reviews.map((review) => <div className="flex items-start gap-2 border-b border-[#edf1f4] py-3 last:border-b-0" key={review.id}><SourceBadge source={review.source} /><div className="min-w-0 flex-1"><div className="flex items-center gap-1 text-warning"><Star size={13} fill="currentColor" /> <b className="text-[9px]">{review.rating}.0</b></div><p className="mt-1 mb-0 line-clamp-2 text-[9px] leading-[1.45] text-[#657582]">{review.comment}</p></div></div>) : <p className="py-8 text-center text-[10px] text-[#8a97a3]">Nessuna recensione da 1 o 2 stelle nel periodo.</p>}
      </div>
    </article>
  );
}
