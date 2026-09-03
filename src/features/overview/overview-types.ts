export type OverviewMetrics = {
  average: number;
  reviewCount: number;
  analyzedCount: number;
  positive: number;
  negative: number;
  urgent: number;
};

export type OverviewSentiment = {
  total: number;
  positive: number;
  neutral: number;
  negative: number;
  mixed: number;
};

export type MonthlyRating = {
  label: string;
  average: number;
};

export type OverviewTopic = {
  name: string;
  count: number;
  negative: number;
};

export type OverviewReview = {
  id: string;
  source: string;
  rating: number;
  comment: string;
  publishedAt: string;
  authorName: string | null;
};
