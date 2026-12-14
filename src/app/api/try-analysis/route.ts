import { NextResponse } from "next/server";
import { ApiError } from "@google/genai";
import { analyzeReviewWithGemini } from "@/lib/gemini";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 8192;

async function readJsonBody(request: Request): Promise<unknown> {
  if (!request.body) throw new SyntaxError("Missing body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export async function POST(request: Request) {
  // Enable only after verifying the Gemini project's billing and quota settings.
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_PUBLIC_DEMO_ANALYSIS !== "true") {
    return NextResponse.json({ error: "L’analisi pubblica non è ancora disponibile." }, { status: 503 });
  }
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) return NextResponse.json({ error: "Testo troppo lungo." }, { status: 413 });
  let input: unknown;
  try { input = await readJsonBody(request); } catch (error) {
    return NextResponse.json({ error: error instanceof RangeError ? "Testo troppo lungo." : "Richiesta non valida." }, { status: error instanceof RangeError ? 413 : 400 });
  }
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
  } catch (error) {
    if (error instanceof ApiError && error.status === 429) {
      return NextResponse.json({ error: "La quota della demo è stata raggiunta. Riprova più tardi." }, { status: 429 });
    }
    return NextResponse.json({ error: "Analisi non disponibile. Riprova più tardi." }, { status: 502 });
  }
}
