import { GoogleGenAI } from "@google/genai";

const model = process.env.GEMINI_MODEL ?? "gemini-3.5-flash-lite";

const topicLabels: Record<string, string> = {
  product_quality: "Qualità dei prodotti",
  customer_service: "Servizio",
  waiting_time: "Tempi di attesa",
  order_error: "Errori negli ordini",
  price: "Prezzi",
  cleanliness: "Pulizia",
  atmosphere: "Ambiente",
  availability: "Disponibilità",
  delivery_takeaway: "Delivery e asporto",
  reservation_events: "Prenotazioni ed eventi",
};

const analysisSchema = {
  type: "object",
  properties: {
    sentiment: { type: "string", enum: ["positive", "neutral", "negative", "mixed"] },
    sentimentScore: { type: "number" },
    urgency: { type: "string", enum: ["low", "medium", "high"] },
    summary: { type: "string" },
    suggestedAction: { type: "string" },
    suggestedResponse: { type: "string" },
    products: { type: "array", items: { type: "string" } },
    topics: {
      type: "array",
      items: {
        type: "object",
        properties: {
          code: { type: "string", enum: Object.keys(topicLabels) },
          sentiment: { type: "string", enum: ["positive", "neutral", "negative", "mixed"] },
          confidence: { type: "number" },
          evidenceText: { type: "string" },
        },
        required: ["code", "sentiment", "confidence", "evidenceText"],
      },
    },
  },
  required: ["sentiment", "sentimentScore", "urgency", "summary", "suggestedAction", "suggestedResponse", "products", "topics"],
} as const;

type AnalysisResult = {
  sentiment: "positive" | "neutral" | "negative" | "mixed";
  sentimentScore: number;
  urgency: "low" | "medium" | "high";
  summary: string;
  suggestedAction: string;
  suggestedResponse: string;
  products: string[];
  topics: Array<{
    code: keyof typeof topicLabels;
    sentiment: "positive" | "neutral" | "negative" | "mixed";
    confidence: number;
    evidenceText: string;
  }>;
};

function parseAnalysis(value: unknown): AnalysisResult {
  if (!value || typeof value !== "object") throw new Error("Gemini non ha restituito un JSON valido.");
  const result = value as Partial<AnalysisResult>;
  const sentiments = ["positive", "neutral", "negative", "mixed"];
  const urgencies = ["low", "medium", "high"];
  if (!sentiments.includes(result.sentiment ?? "") || !urgencies.includes(result.urgency ?? "") || typeof result.summary !== "string" || typeof result.suggestedAction !== "string" || typeof result.suggestedResponse !== "string" || !Array.isArray(result.products) || !Array.isArray(result.topics)) {
    throw new Error("Gemini ha restituito un formato di analisi incompleto.");
  }
  return {
    sentiment: result.sentiment as AnalysisResult["sentiment"],
    sentimentScore: typeof result.sentimentScore === "number" ? Math.min(1, Math.max(0, result.sentimentScore)) : 0,
    urgency: result.urgency as AnalysisResult["urgency"],
    summary: result.summary,
    suggestedAction: result.suggestedAction,
    suggestedResponse: result.suggestedResponse,
    products: result.products.filter((product): product is string => typeof product === "string").slice(0, 8),
    topics: result.topics.filter((topic): topic is AnalysisResult["topics"][number] => Boolean(topic && typeof topic === "object" && "code" in topic && typeof topic.code === "string" && topic.code in topicLabels && "sentiment" in topic && sentiments.includes(String(topic.sentiment)) && "confidence" in topic && typeof topic.confidence === "number" && "evidenceText" in topic && typeof topic.evidenceText === "string")).slice(0, 4),
  };
}

export async function analyzeReviewWithGemini(review: { comment: string; rating: number; language: string; serviceType: string }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY non è configurata.");

  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model,
    contents: `Analizza questa recensione di un'attività di ristorazione. Restituisci solo il JSON richiesto. Non inventare prodotti, argomenti o fatti non supportati dal testo.\n\nValutazione: ${review.rating}/5\nLingua: ${review.language}\nTipo di servizio: ${review.serviceType}\nRecensione: ${review.comment}`,
    config: { responseMimeType: "application/json", responseJsonSchema: analysisSchema },
  });

  if (!response.text) throw new Error("Gemini non ha restituito alcun contenuto.");
  return { result: parseAnalysis(JSON.parse(response.text)), model };
}

export { topicLabels };
