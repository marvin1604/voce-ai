import type { Review } from "@/lib/reviews";

export type TopicSort = "mentions" | "negative" | "change";

export type TopicSummary = {
  name: string;
  mentions: number;
  negative: number;
  negativeRate: number;
  currentMentions: number;
  previousMentions: number;
  change: number;
  evidence: Review[];
};

export type MonthlyTopicCount = {
  month: string;
  count: number;
};
