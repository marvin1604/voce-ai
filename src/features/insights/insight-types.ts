export type InsightPriority = "high" | "medium" | "opportunity";

export type Insight = {
  id: string;
  priority: InsightPriority;
  title: string;
  description: string;
  action: string;
  topic: string;
};

export const insightCards = [
  {
    id: "waiting-time",
    priority: "high",
    title: "I tempi di attesa a pranzo stanno aumentando",
    description:
      "A giugno le segnalazioni sulle attese si concentrano nel servizio del pranzo.",
    action:
      "Rivedere la distribuzione del personale tra le 12:00 e le 14:00.",
    topic: "waiting_time",
  },
  {
    id: "order-errors",
    priority: "medium",
    title: "Gli errori negli ordini richiedono un controllo",
    description:
      "Più clienti citano prodotti mancanti o ordini consegnati in modo errato.",
    action: "Aggiungere una conferma visiva prima della consegna dell’ordine.",
    topic: "order_error",
  },
  {
    id: "product-quality",
    priority: "opportunity",
    title: "Brioche e pasticcini sono un punto di forza",
    description:
      "I prodotti da colazione ricevono menzioni positive ricorrenti.",
    action: "Valorizzare questi prodotti nella comunicazione e nelle promozioni.",
    topic: "product_quality",
  },
] satisfies Insight[];
