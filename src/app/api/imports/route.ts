import { createHash } from "node:crypto";
import { parse } from "csv-parse/sync";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ORGANIZATION_SLUG = "cosmo";

type CsvRow = Record<string, string>;
type ReviewSource = "GOOGLE" | "TRIPADVISOR" | "MANUAL";
type ReviewLanguage = "IT" | "ES" | "EN" | "OTHER";
type ServiceType = "BREAKFAST" | "LUNCH" | "APERITIVO" | "TAKEAWAY" | "OTHER";

type ValidReview = {
  row: number;
  externalId: string | null;
  source: ReviewSource;
  rating: number;
  comment: string;
  language: ReviewLanguage;
  serviceType: ServiceType;
  publishedAt: Date;
  authorName: string | null;
  contentFingerprint: string;
};

type ImportProblem = { row: number; message: string; value: string };

function normalizeHeader(value: string) {
  const header = value.trim().toLowerCase().replace(/[\s-]+/g, "_");
  const aliases: Record<string, string> = {
    review: "comment",
    review_text: "comment",
    text: "comment",
    score: "rating",
    stars: "rating",
    date: "published_at",
    publishedat: "published_at",
    published_date: "published_at",
    platform: "source",
    review_id: "id",
    author: "author_name",
    service: "service_type",
  };

  return aliases[header] ?? header;
}

function value(row: CsvRow, field: string) {
  return row[field]?.trim() ?? "";
}

function mapSource(input: string): ReviewSource | null {
  const source = input.toLowerCase();
  if (!source) return "MANUAL";
  if (source === "google" || source === "google_maps") return "GOOGLE";
  if (source === "tripadvisor" || source === "trip_advisor") return "TRIPADVISOR";
  if (source === "manual") return "MANUAL";
  return null;
}

function mapLanguage(input: string): ReviewLanguage | null {
  if (!input) return "OTHER";
  const language = input.toLowerCase();
  if (language === "it" || language === "italian" || language === "italiano") return "IT";
  if (language === "es" || language === "spanish" || language === "español") return "ES";
  if (language === "en" || language === "english" || language === "inglese") return "EN";
  if (language === "other" || language === "altro") return "OTHER";
  return null;
}

function mapServiceType(input: string): ServiceType | null {
  if (!input) return "OTHER";
  const serviceType = input.toLowerCase().replace(/[\s-]+/g, "_");
  if (["breakfast", "colazione"].includes(serviceType)) return "BREAKFAST";
  if (["lunch", "pranzo"].includes(serviceType)) return "LUNCH";
  if (["aperitivo", "aperitif"].includes(serviceType)) return "APERITIVO";
  if (["takeaway", "take_away", "asporto"].includes(serviceType)) return "TAKEAWAY";
  if (["other", "altro"].includes(serviceType)) return "OTHER";
  return null;
}

function fingerprint(source: ReviewSource, rating: number, comment: string, publishedAt: Date) {
  return createHash("sha256")
    .update(`${source}|${rating}|${comment.trim().toLowerCase()}|${publishedAt.toISOString().slice(0, 10)}`)
    .digest("hex");
}

function parseFile(text: string) {
  return parse(text, {
    bom: true,
    columns: (headers: string[]) => headers.map(normalizeHeader),
    skip_empty_lines: true,
    trim: true,
    relax_column_count: true,
  }) as CsvRow[];
}

function validateRows(rows: CsvRow[]) {
  const problems: ImportProblem[] = [];
  const validReviews: ValidReview[] = [];

  rows.forEach((row, index) => {
    const rowNumber = index + 2;
    const comment = value(row, "comment");
    const ratingValue = value(row, "rating");
    const publishedAtValue = value(row, "published_at");
    const rating = Number(ratingValue);
    const publishedAt = new Date(publishedAtValue);
    const source = mapSource(value(row, "source"));
    const language = mapLanguage(value(row, "language"));
    const serviceType = mapServiceType(value(row, "service_type"));

    if (!comment) problems.push({ row: rowNumber, message: "Testo recensione mancante", value: "—" });
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) problems.push({ row: rowNumber, message: "Valutazione non valida (usa un numero da 1 a 5)", value: ratingValue || "—" });
    if (!publishedAtValue || Number.isNaN(publishedAt.getTime())) problems.push({ row: rowNumber, message: "Data non riconosciuta", value: publishedAtValue || "—" });
    if (!source) problems.push({ row: rowNumber, message: "Fonte non supportata", value: value(row, "source") });
    if (!language) problems.push({ row: rowNumber, message: "Lingua non supportata", value: value(row, "language") });
    if (!serviceType) problems.push({ row: rowNumber, message: "Tipo di servizio non supportato", value: value(row, "service_type") });

    if (comment && Number.isInteger(rating) && rating >= 1 && rating <= 5 && publishedAtValue && !Number.isNaN(publishedAt.getTime()) && source && language && serviceType) {
      validReviews.push({
        row: rowNumber,
        externalId: value(row, "id") || null,
        source,
        rating,
        comment,
        language,
        serviceType,
        publishedAt,
        authorName: value(row, "author_name") || null,
        contentFingerprint: fingerprint(source, rating, comment, publishedAt),
      });
    }
  });

  return { validReviews, problems };
}

async function getImportSummary(file: File) {
  if (!file.name.toLowerCase().endsWith(".csv")) throw new Error("Carica un file CSV.");
  if (file.size === 0) throw new Error("Il file CSV è vuoto.");
  if (file.size > MAX_FILE_SIZE) throw new Error("Il file supera il limite di 10 MB.");

  const rows = parseFile(await file.text());
  const { validReviews, problems } = validateRows(rows);
  const organization = await prisma.organization.findUnique({ where: { slug: ORGANIZATION_SLUG } });

  if (!organization) throw new Error("Organizzazione Cosmo non trovata.");

  const keysInFile = new Set<string>();
  const duplicateRows: ImportProblem[] = [];
  const uniqueReviews = validReviews.filter((review) => {
    const key = review.externalId
      ? `${review.source}:${review.externalId}`
      : review.contentFingerprint;
    if (keysInFile.has(key)) {
      duplicateRows.push({ row: review.row, message: "Duplicato nel file", value: review.externalId ?? review.comment.slice(0, 40) });
      return false;
    }
    keysInFile.add(key);
    return true;
  });

  const existing = await prisma.review.findMany({
    where: {
      organizationId: organization.id,
      OR: [
        ...uniqueReviews.filter((review) => review.externalId).map((review) => ({ source: review.source, externalId: review.externalId! })),
        ...(uniqueReviews.length ? [{ contentFingerprint: { in: uniqueReviews.map((review) => review.contentFingerprint) } }] : []),
      ],
    },
    select: { source: true, externalId: true, contentFingerprint: true },
  });
  const existingKeys = new Set(existing.flatMap((review) => [
    review.externalId ? `${review.source}:${review.externalId}` : "",
    review.contentFingerprint ?? "",
  ]));
  const importableReviews = uniqueReviews.filter((review) => {
    const key = review.externalId ? `${review.source}:${review.externalId}` : review.contentFingerprint;
    if (!existingKeys.has(key)) return true;
    duplicateRows.push({ row: review.row, message: "Già importata per Cosmo", value: review.externalId ?? review.comment.slice(0, 40) });
    return false;
  });

  return {
    organization,
    importableReviews,
    summary: {
      fileName: file.name,
      totalRows: rows.length,
      validRows: importableReviews.length,
      invalidRows: problems.length,
      duplicateRows: duplicateRows.length,
      problems: [...problems, ...duplicateRows].slice(0, 20),
    },
  };
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") return NextResponse.json({ error: "Importazione non disponibile nella demo." }, { status: 403 });
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const mode = formData.get("mode");

    if (!(file instanceof File)) return NextResponse.json({ error: "Seleziona un file CSV." }, { status: 400 });

    const { organization, importableReviews, summary } = await getImportSummary(file);
    if (mode === "validate") return NextResponse.json(summary);
    if (mode !== "import") return NextResponse.json({ error: "Operazione di importazione non valida." }, { status: 400 });

    const batch = await prisma.importBatch.create({
      data: {
        organizationId: organization.id,
        fileName: summary.fileName,
        status: "PROCESSING",
        totalRows: summary.totalRows,
        validRows: summary.validRows,
        invalidRows: summary.invalidRows,
        duplicateRows: summary.duplicateRows,
        errorSummary: summary.problems,
        startedAt: new Date(),
      },
    });

    const result = await prisma.review.createMany({
      data: importableReviews.map((review) => ({
        externalId: review.externalId,
        source: review.source,
        rating: review.rating,
        comment: review.comment,
        language: review.language,
        serviceType: review.serviceType,
        publishedAt: review.publishedAt,
        authorName: review.authorName,
        contentFingerprint: review.contentFingerprint,
        organizationId: organization.id,
        importBatchId: batch.id,
      })),
      skipDuplicates: true,
    });
    const status = summary.invalidRows || summary.duplicateRows ? "COMPLETED_WITH_ERRORS" : "COMPLETED";
    const completedBatch = await prisma.importBatch.update({
      where: { id: batch.id },
      data: { status, processedRows: result.count, validRows: result.count, completedAt: new Date() },
      select: { id: true, createdAt: true, status: true },
    });

    return NextResponse.json({ ...summary, importedRows: result.count, batch: completedBatch });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Impossibile elaborare il file CSV.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
