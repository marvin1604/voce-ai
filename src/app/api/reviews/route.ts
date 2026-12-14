import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ORGANIZATION_SLUG = "cosmo";

export async function GET() {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Endpoint non disponibile nella demo." }, { status: 403 });
  const { prisma } = await import("@/lib/prisma");
  const organization = await prisma.organization.findUnique({
    where: { slug: ORGANIZATION_SLUG },
    select: { id: true },
  });

  if (!organization) {
    return NextResponse.json({ error: "Organizzazione Cosmo non trovata." }, { status: 404 });
  }

  const reviews = await prisma.review.findMany({
    where: { organizationId: organization.id },
    orderBy: { publishedAt: "desc" },
    take: 250,
    include: {
      analyses: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: {
          topics: {
            include: { topic: { select: { code: true } } },
          },
        },
      },
    },
  });

  return NextResponse.json({
    reviews: reviews.map((review) => {
      const analysis = review.analyses[0];
      return {
        id: review.id,
        externalId: review.externalId,
        source: review.source.toLowerCase(),
        rating: review.rating,
        comment: review.comment,
        language: review.language.toLowerCase(),
        service_type: review.serviceType.toLowerCase(),
        published_at: review.publishedAt.toISOString(),
        authorName: review.authorName,
        analysisStatus: analysis?.status ?? "PENDING",
        expected_sentiment: analysis?.sentiment?.toLowerCase() ?? "pending",
        expected_urgency: analysis?.urgency?.toLowerCase() ?? "pending",
        expected_topics: analysis?.topics.map(({ topic }) => topic.code) ?? [],
        expected_products: analysis?.products ?? [],
      };
    }),
  });
}
