"use client";

import { useMemo, useState } from "react";
import { Page, PageHeader } from "@/components/ui/page";
import { reviews as demoReviews } from "@/lib/reviews";
import { ReviewDetail } from "./review-detail";
import { ReviewFilters } from "./review-filters";
import { ReviewsList } from "./reviews-list";
import type { Review } from "./review-types";

export function ReviewsPage() {
  const [query, setQuery] = useState("");
  const [sentiment, setSentiment] = useState("all");
  const [source, setSource] = useState("all");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const reviewsData = useMemo<Review[]>(() => demoReviews.map((review) => ({
    ...review,
    source: review.source as Review["source"],
    expected_sentiment: review.expected_sentiment as Review["expected_sentiment"],
    expected_urgency: review.expected_urgency as Review["expected_urgency"],
    externalId: null,
    authorName: null,
    analysisStatus: "COMPLETED",
  })), []);

  const reviews = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return [...reviewsData]
      .filter(
        (review) =>
          sentiment === "all" || review.expected_sentiment === sentiment,
      )
      .filter((review) => source === "all" || review.source === source)
      .filter(
        (review) =>
          !normalizedQuery ||
          review.comment.toLocaleLowerCase().includes(normalizedQuery) ||
          review.authorName?.toLocaleLowerCase().includes(normalizedQuery) ||
          review.expected_products.some((product) =>
            product.toLocaleLowerCase().includes(normalizedQuery),
          ),
      )
      .sort(
        (a, b) =>
          new Date(b.published_at).getTime() -
          new Date(a.published_at).getTime(),
      );
  }, [query, reviewsData, sentiment, source]);

  const resetFilters = () => {
    setQuery("");
    setSentiment("all");
    setSource("all");
  };

  return (
    <Page>
      <PageHeader
        eyebrow="Feedback dei clienti"
        title="Recensioni"
        description="Esplora ogni commento e verifica come Voce AI lo ha interpretato."
        align="center"
      />

      <ReviewFilters
        query={query}
        sentiment={sentiment}
        source={source}
        onQueryChange={setQuery}
        onSentimentChange={setSentiment}
        onSourceChange={setSource}
        onReset={resetFilters}
      />
      <ReviewsList
        reviews={reviews}
        isLoading={false}
        onSelect={setSelectedReview}
        onReset={resetFilters}
      />

      {selectedReview && (
        <ReviewDetail
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
          onAnalyzed={async () => setSelectedReview(null)}
        />
      )}
    </Page>
  );
}
