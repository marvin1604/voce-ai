import { NextResponse } from "next/server";
import { analyzeReviewWithGemini } from "@/lib/gemini";

export const runtime = "nodejs";

export async function POST(request: Request) {
  // Public deployment requires a shared rate limiter and spending controls first.
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "L’analisi pubblica non è ancora disponibile." }, { status: 503 });
  }
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > 8192) return NextResponse.json({ error: "Testo troppo lungo." }, { status: 413 });
  let input: unknown;
  try { input = await request.json(); } catch { return NextResponse.json({ error: "Richiesta non valida." }, { status: 400 }); }
  if (!input || typeof input !== "object" || !("comment" in input) || !("rating" in input) || typeof input.comment !== "string" || typeof input.rating !== "number") {
    return NextResponse.json({ error: "Inserisci una recensione e una valutazione valide." }, { status: 400 });
  }
  const comment = input.comment.trim();
  if (comment.length < 10 || comment.length > 2000 || !Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    return NextResponse.json({ error: "Inserisci da 10 a 2000 caratteri e una valutazione da 1 a 5." }, { status: 400 });
  }
  try {
    const { result } = await analyzeReviewWithGemini({ comment, rating: input.rating, language: "auto", serviceType: "non specificato" });
    return NextResponse.json({ result });
  } catch {
    return NextResponse.json({ error: "Analisi non disponibile. Riprova più tardi." }, { status: 502 });
  }
}
