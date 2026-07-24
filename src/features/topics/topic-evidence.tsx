import { CardHeader, ReviewRow } from "@/components/dashboard/dashboard-widgets";
import type { Review } from "@/lib/reviews";

type TopicEvidenceProps = {
  reviews: Review[];
};

export function TopicEvidence({ reviews }: TopicEvidenceProps) {
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Recensioni di evidenza"
        subtitle={`${reviews.length} recensioni collegate`}
      />
      <div className="mt-[9px] [&_.review-copy>p]:line-clamp-2">
        {reviews
          .filter((review) => review.expected_sentiment !== "positive")
          .slice(-4)
          .reverse()
          .map((review) => (
            <ReviewRow key={review.id} review={review} expanded />
          ))}
      </div>
    </article>
  );
}
