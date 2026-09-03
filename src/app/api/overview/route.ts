import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const ORGANIZATION_SLUG = "cosmo";

export async function GET() {
  const organization = await prisma.organization.findUnique({ where: { slug: ORGANIZATION_SLUG }, select: { id: true } });
  if (!organization) return NextResponse.json({ error: "Organizzazione Cosmo non trovata." }, { status: 404 });

  const reviews = await prisma.review.findMany({
    where: { organizationId: organization.id },
    orderBy: { publishedAt: "asc" },
    select: { id: true, source: true, rating: true, comment: true, publishedAt: true, authorName: true },
  });
  const months = new Map<string, { total: number; count: number }>();
  reviews.forEach((review) => {
    const key = review.publishedAt.toISOString().slice(0, 7);
    const current = months.get(key) ?? { total: 0, count: 0 };
    current.total += review.rating;
    current.count += 1;
    months.set(key, current);
  });

  return NextResponse.json({
    reviews: reviews.map((review) => ({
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
