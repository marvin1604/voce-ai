import reviewsData from "../../data/reviews-ground-truth.json";

export type Review = (typeof reviewsData)[number];
export type Period = "all" | "2026-04" | "2026-05" | "2026-06";
export type DashboardPage =
  | "overview"
  | "reviews"
  | "topics"
  | "insights"
  | "try-analysis"
  | "imports";

export const reviews: Review[] = reviewsData;

export const topicLabels: Record<string, string> = {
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

export function percentChange(current: number, previous: number) {
  if (!previous) return 0;
  return Math.round(((current - previous) / previous) * 100);
}

export function sentimentLabel(sentiment: string) {
  return sentiment === "positive"
    ? "Positivo"
    : sentiment === "neutral"
      ? "Neutrale"
      : sentiment === "negative"
        ? "Negativo"
        : sentiment === "mixed"
          ? "Misto"
          : "In attesa";
}

export function urgencyLabel(urgency: string) {
  return urgency === "high"
    ? "Alta"
    : urgency === "medium"
      ? "Media"
      : urgency === "low"
        ? "Bassa"
        : "In attesa";
}

export function serviceLabel(service: string) {
  const labels: Record<string, string> = {
    breakfast: "Colazione",
    lunch: "Pranzo",
    aperitivo: "Aperitivo",
    takeaway: "Asporto",
  };
  return labels[service] ?? service;
}
