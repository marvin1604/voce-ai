"use client";

import { FileUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import {
  type Review,
  reviews as reviewsData,
} from "@/lib/reviews";
import { ReviewDetail } from "./review-detail";
import { ReviewFilters } from "./review-filters";
import { ReviewsList } from "./reviews-list";

export function ReviewsPage() {
  const [query, setQuery] = useState("");
  const [sentiment, setSentiment] = useState("all");
  const [source, setSource] = useState("all");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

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
          review.expected_products.some((product) =>
            product.toLocaleLowerCase().includes(normalizedQuery),
          ),
      )
      .sort(
        (a, b) =>
          new Date(b.published_at).getTime() -
          new Date(a.published_at).getTime(),
      );
  }, [query, sentiment, source]);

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
        actions={
          <Button>
            <FileUp size={17} />
            Importa recensioni
          </Button>
        }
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
        onSelect={setSelectedReview}
        onReset={resetFilters}
      />

      {selectedReview && (
        <ReviewDetail
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
        />
      )}
    </Page>
  );
}
