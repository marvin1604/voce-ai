export type OverviewMetrics = {
  average: number;
  positive: number;
  negative: number;
  urgent: number;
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
