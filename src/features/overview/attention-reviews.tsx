import {
  CardHeader,
  ReviewRow,
} from "@/components/dashboard/dashboard-widgets";
import type { Review } from "@/lib/reviews";

type AttentionReviewsProps = {
  reviews: Review[];
};

export function AttentionReviews({ reviews }: AttentionReviewsProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Da non perdere"
        subtitle="Recensioni che meritano attenzione"
        action="Vedi tutte"
      />
      <div className="mt-[9px]">
        {reviews.map((review) => (
          <ReviewRow key={review.id} review={review} />
        ))}
      </div>
    </article>
  );
}
