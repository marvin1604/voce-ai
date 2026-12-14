import { NextResponse } from "next/server";
import { analyzeReviewWithGemini, topicLabels } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

const ORGANIZATION_SLUG = "cosmo";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Analisi non disponibile nella demo." }, { status: 403 });
  const { id } = await params;
  const review = await prisma.review.findFirst({
    where: { id, organization: { slug: ORGANIZATION_SLUG } },
  });
  if (!review) return NextResponse.json({ error: "Recensione non trovata per Cosmo." }, { status: 404 });

  const analysis = await prisma.reviewAnalysis.create({
    data: { reviewId: review.id, status: "PROCESSING", provider: "gemini", model: process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite", promptVersion: "v1", products: [] },
  });

  try {
    const { result, model } = await analyzeReviewWithGemini(review);
    const topics = await Promise.all(result.topics.map((topic) => prisma.topic.upsert({
      where: { organizationId_code: { organizationId: review.organizationId, code: topic.code } },
      update: {},
      create: { organizationId: review.organizationId, code: topic.code, label: topicLabels[topic.code] },
      select: { id: true, code: true },
    })));
    await prisma.reviewTopic.createMany({
      data: result.topics.map((topic) => ({
        reviewAnalysisId: analysis.id,
        topicId: topics.find((item) => item.code === topic.code)!.id,
        sentiment: topic.sentiment.toUpperCase() as "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "MIXED",
        confidence: Math.min(1, Math.max(0, topic.confidence)),
        evidenceText: topic.evidenceText,
      })),
    });
    const completed = await prisma.reviewAnalysis.update({
      where: { id: analysis.id },
      data: {
        status: "COMPLETED", model, sentiment: result.sentiment.toUpperCase() as "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "MIXED", sentimentScore: result.sentimentScore,
        urgency: result.urgency.toUpperCase() as "LOW" | "MEDIUM" | "HIGH", summary: result.summary, suggestedAction: result.suggestedAction, suggestedResponse: result.suggestedResponse, products: result.products, completedAt: new Date(),
      },
      select: { id: true, status: true, sentiment: true, urgency: true, summary: true },
    });
    return NextResponse.json({ analysis: completed });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Errore durante l'analisi Gemini.";
    await prisma.reviewAnalysis.update({ where: { id: analysis.id }, data: { status: "FAILED", errorMessage: message, completedAt: new Date() } });
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
