export type Review = {
  id: string;
  externalId: string | null;
  source: "google" | "tripadvisor" | "manual";
  rating: number;
  comment: string;
  language: string;
  service_type: string;
  published_at: string;
  authorName: string | null;
  analysisStatus: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
  expected_sentiment: "positive" | "neutral" | "negative" | "mixed" | "pending";
  expected_urgency: "low" | "medium" | "high" | "pending";
  expected_topics: string[];
  expected_products: string[];
};
