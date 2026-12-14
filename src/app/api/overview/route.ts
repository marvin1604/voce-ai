import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ORGANIZATION_SLUG = "cosmo";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Endpoint non disponibile nella demo." }, { status: 403 });
  const { prisma } = await import("@/lib/prisma");
  const organization = await prisma.organization.findUnique({ where: { slug: ORGANIZATION_SLUG }, select: { id: true } });
  if (!organization) return NextResponse.json({ error: "Organizzazione Cosmo non trovata." }, { status: 404 });

  const reviews = await prisma.review.findMany({
    where: { organizationId: organization.id },
    orderBy: { publishedAt: "asc" },
    select: {
      id: true,
      source: true,
      rating: true,
      comment: true,
      publishedAt: true,
      authorName: true,
      analyses: {
        where: { status: "COMPLETED" },
        orderBy: { createdAt: "desc" },
        take: 1,
        select: {
          sentiment: true,
          urgency: true,
          topics: {
            select: {
              sentiment: true,
              topic: { select: { code: true } },
            },
          },
        },
      },
    },
  });
  const period = new URL(request.url).searchParams.get("period") ?? "all";
  const filteredReviews = period === "all"
    ? reviews
    : reviews.filter((review) => review.publishedAt.toISOString().slice(0, 7) === period);
  const months = new Map<string, { total: number; count: number }>();
  reviews.forEach((review) => {
    const key = review.publishedAt.toISOString().slice(0, 7);
    const current = months.get(key) ?? { total: 0, count: 0 };
    current.total += review.rating;
    current.count += 1;
    months.set(key, current);
  });

  const analyzedReviews = filteredReviews.flatMap((review) => {
    const analysis = review.analyses[0];
    return analysis ? [{ review, analysis }] : [];
  });
  const sentimentCount = (sentiment: string) =>
    analyzedReviews.filter(({ analysis }) => analysis.sentiment === sentiment).length;
  const topicSummary = new Map<string, { count: number; negative: number }>();
  analyzedReviews.forEach(({ analysis }) => {
    analysis.topics.forEach(({ topic, sentiment }) => {
      const current = topicSummary.get(topic.code) ?? { count: 0, negative: 0 };
      current.count += 1;
      if (sentiment === "NEGATIVE") current.negative += 1;
      topicSummary.set(topic.code, current);
    });
  });
  const attention = filteredReviews
    .filter((review) => {
      const analysis = review.analyses[0];
      return review.rating <= 2 || analysis?.urgency === "MEDIUM" || analysis?.urgency === "HIGH";
    })
    .sort((left, right) => right.publishedAt.getTime() - left.publishedAt.getTime())
    .slice(0, 3);
  const average = filteredReviews.reduce((sum, review) => sum + review.rating, 0) / Math.max(filteredReviews.length, 1);

  return NextResponse.json({
    metrics: {
      average,
      reviewCount: filteredReviews.length,
      analyzedCount: analyzedReviews.length,
      positive: analyzedReviews.length ? Math.round((sentimentCount("POSITIVE") / analyzedReviews.length) * 100) : 0,
      negative: sentimentCount("NEGATIVE"),
      urgent: analyzedReviews.filter(({ analysis }) => analysis.urgency === "MEDIUM" || analysis.urgency === "HIGH").length,
    },
    sentiment: {
      total: analyzedReviews.length,
      positive: sentimentCount("POSITIVE"),
      neutral: sentimentCount("NEUTRAL"),
      negative: sentimentCount("NEGATIVE"),
      mixed: sentimentCount("MIXED"),
    },
    topics: [...topicSummary.entries()]
      .map(([name, values]) => ({ name, ...values }))
      .sort((left, right) => right.count - left.count)
      .slice(0, 5),
    attention: attention.map((review) => ({
      id: review.id,
      source: review.source.toLowerCase(),
      rating: review.rating,
      comment: review.comment,
      publishedAt: review.publishedAt.toISOString(),
      authorName: review.authorName,
    })),
    monthly: [...months.entries()].map(([key, values]) => ({ key, average: values.total / values.count })),
  });
}
