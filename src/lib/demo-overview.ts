import { reviews } from "@/lib/reviews";

export function getDemoOverview(period: string) {
  const filtered = period === "all" ? reviews : reviews.filter((review) => review.period === period);
  const months = new Map<string, { total: number; count: number }>();
  const topics = new Map<string, { count: number; negative: number }>();
  for (const review of reviews) {
    const month = months.get(review.period) ?? { total: 0, count: 0 };
    month.total += review.rating;
    month.count++;
    months.set(review.period, month);
  }
  for (const review of filtered) {
    for (const name of review.expected_topics) {
      const topic = topics.get(name) ?? { count: 0, negative: 0 };
      topic.count++;
      if (review.expected_sentiment === "negative") topic.negative++;
      topics.set(name, topic);
    }
  }
  const count = (sentiment: string) => filtered.filter((review) => review.expected_sentiment === sentiment).length;
  const urgent = filtered.filter((review) => review.expected_urgency === "medium" || review.expected_urgency === "high").length;
  return {
    metrics: {
      average: filtered.reduce((sum, review) => sum + review.rating, 0) / Math.max(filtered.length, 1),
      reviewCount: filtered.length,
      analyzedCount: filtered.length,
      positive: filtered.length ? Math.round(count("positive") / filtered.length * 100) : 0,
      negative: count("negative"),
      urgent,
    },
    sentiment: { total: filtered.length, positive: count("positive"), neutral: count("neutral"), negative: count("negative"), mixed: count("mixed") },
    topics: [...topics.entries()].map(([name, values]) => ({ name, ...values })).sort((a, b) => b.count - a.count).slice(0, 5),
    attention: filtered.filter((review) => review.rating <= 2 || review.expected_urgency === "medium" || review.expected_urgency === "high")
      .sort((a, b) => b.published_at.localeCompare(a.published_at)).slice(0, 3)
      .map((review) => ({ id: review.id, source: review.source, rating: review.rating, comment: review.comment, publishedAt: review.published_at, authorName: null })),
    monthly: [...months.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([key, values]) => ({ key, average: values.total / values.count, label: new Date(`${key}-01T00:00:00`).toLocaleDateString("it-IT", { month: "short" }) })),
  };
}
