"use client";

import { FileUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import { ReviewDetail } from "./review-detail";
import { ReviewFilters } from "./review-filters";
import { ReviewsList } from "./reviews-list";
import type { Review } from "./review-types";

export function ReviewsPage() {
  const [query, setQuery] = useState("");
  const [sentiment, setSentiment] = useState("all");
  const [source, setSource] = useState("all");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [reviewsData, setReviewsData] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/reviews")
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "Impossibile caricare le recensioni.");
        if (active) setReviewsData(payload.reviews);
      })
      .catch((requestError) => {
        if (active) setError(requestError instanceof Error ? requestError.message : "Impossibile caricare le recensioni.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => { active = false; };
  }, []);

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
      {error && <p className="mb-4 rounded-lg border border-[#efd9a8] bg-[#fffbf2] px-4 py-3 text-[10px] text-[#8b5d13]">{error}</p>}
      <ReviewsList
        reviews={reviews}
        isLoading={isLoading}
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
