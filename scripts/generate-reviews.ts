import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Source = "google" | "tripadvisor";
type Language = "it" | "es" | "en";
type ServiceType = "breakfast" | "lunch" | "aperitivo" | "takeaway";
type Sentiment = "positive" | "neutral" | "negative";
type Urgency = "low" | "medium" | "high";

type Review = {
  id: string;
  source: Source;
  rating: number;
  comment: string;
  language: Language;
  published_at: string;
  period: string;
  service_type: ServiceType;
};

type GroundTruthReview = Review & {
  expected_sentiment: Sentiment;
  expected_topics: string[];
  expected_urgency: Urgency;
  expected_products: string[];
};

const outputDir = path.dirname(fileURLToPath(import.meta.url));

let seed = 16041992;
function random(): number {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(random() * items.length)];
}

const dates = shuffle([
  ...Array.from({ length: 22 }, (_, i) => `2026-03-${String(3 + (i % 27)).padStart(2, "0")}`),
  ...Array.from({ length: 24 }, (_, i) => `2026-04-${String(2 + (i % 28)).padStart(2, "0")}`),
  ...Array.from({ length: 25 }, (_, i) => `2026-05-${String(2 + (i % 29)).padStart(2, "0")}`),
  ...Array.from({ length: 29 }, (_, i) => `2026-06-${String(1 + (i % 29)).padStart(2, "0")}`),
]).sort();

const ratings = [
  ...shuffle([...Array(11).fill(5), ...Array(7).fill(4), ...Array(3).fill(3), 2]),
  ...shuffle([...Array(11).fill(5), ...Array(7).fill(4), ...Array(3).fill(3), ...Array(2).fill(2), 1]),
  ...shuffle([...Array(11).fill(5), ...Array(7).fill(4), ...Array(3).fill(3), ...Array(3).fill(2), 1]),
  ...shuffle([...Array(10).fill(5), ...Array(6).fill(4), ...Array(4).fill(3), ...Array(4).fill(2), ...Array(5).fill(1)]),
] as number[];

const highUrgencyIndices = new Set(
  ratings
    .map((rating, index) => ({ rating, index }))
    .filter(({ rating, index }) => rating === 1 && index >= 71)
    .slice(0, 2)
    .map(({ index }) => index),
);

const sources = shuffle([
  ...Array(75).fill("google"),
  ...Array(25).fill("tripadvisor"),
]) as Source[];

const languages = shuffle([
  ...Array(85).fill("it"),
  ...Array(8).fill("en"),
  ...Array(7).fill("es"),
]) as Language[];

const positiveProducts = [
  { it: "la brioche al pistacchio", es: "el cruasán de pistacho", en: "the pistachio brioche", key: "brioche" },
  { it: "i pasticcini", es: "los pastelitos", en: "the small pastries", key: "pasticcini" },
  { it: "il cappuccino", es: "el capuchino", en: "the cappuccino", key: "cappuccino" },
  { it: "la torta al cioccolato", es: "la tarta de chocolate", en: "the chocolate cake", key: "torta" },
  { it: "il croissant alla crema", es: "el cruasán de crema", en: "the custard croissant", key: "croissant" },
  { it: "il caffè", es: "el café", en: "the coffee", key: "caffe" },
] as const;

const positiveTemplates = {
  it: [
    "Ho trovato {product} di ottima qualità. Presentazione curata, servizio gentile e locale piacevole.",
    "Colazione molto buona: ho apprezzato soprattutto {product} e il personale sorridente. Tornerò sicuramente.",
    "Mi ha colpito soprattutto {product}; qualità eccellente e ambiente curato.",
    "Una bella scoperta: ottima qualità, tavoli puliti e servizio attento. Consiglio {product}.",
    "Tutto molto buono, in particolare {product}. Prezzi corretti per la qualità.",
  ],
  es: [
    "Probé {product} y me encantó. El personal fue amable y el local agradable.",
    "Muy buen desayuno, especialmente {product}. Volvería sin dudarlo.",
  ],
  en: [
    "I really enjoyed {product}. Friendly staff and a very pleasant atmosphere.",
    "Great breakfast, especially {product}. Clean place and attentive service.",
  ],
};

const mixedTemplates = {
  it: [
    "Ho apprezzato {product}, ma il servizio è stato un po' lento.",
    "Prodotti di qualità e locale carino, però i prezzi mi sono sembrati leggermente alti.",
    "Buon pranzo, anche se il piatto è arrivato poco caldo.",
    "Personale gentile, ma al momento di pagare abbiamo aspettato più del previsto.",
    "La {product} mi è piaciuta, però c'erano pochi tavoli disponibili.",
  ],
  es: [
    "Me gustó {product}, aunque el servicio fue un poco lento.",
    "El lugar es bonito y limpio, pero los precios son algo altos.",
  ],
  en: [
    "I enjoyed {product}, although the service was slower than expected.",
    "Nice atmosphere and good quality, but the prices felt a little high.",
  ],
};

const negativeTemplates = {
  it: [
    "Abbiamo aspettato {minutes} minuti per il pranzo e il piatto è arrivato quasi freddo.",
    "Il servizio è stato troppo lento: {minutes} minuti prima di ricevere l'ordine.",
    "Il mio ordine era incompleto e abbiamo dovuto chiedere due volte ciò che mancava.",
    "Mi hanno portato un prodotto diverso da quello ordinato e la correzione ha richiesto molto tempo.",
    "La qualità del pranzo non era quella che mi aspettavo e il prezzo era alto.",
    "Personale poco organizzato nell'ora di punta; lunga attesa anche per pagare.",
  ],
  es: [
    "Esperamos {minutes} minutos para el almuerzo y el plato llegó frío.",
    "El pedido llegó incompleto y tardaron demasiado en corregirlo.",
  ],
  en: [
    "We waited {minutes} minutes for lunch and the food arrived almost cold.",
    "My order was incomplete and it took too long to fix the mistake.",
  ],
};

function sentimentFor(rating: number): Sentiment {
  if (rating >= 4) return "positive";
  if (rating === 3) return "neutral";
  return "negative";
}

function serviceFor(index: number, rating: number, month: string): ServiceType {
  if (rating <= 2 && month === "2026-06") return "lunch";
  const services: ServiceType[] = ["breakfast", "breakfast", "lunch", "lunch", "aperitivo", "takeaway"];
  return services[index % services.length];
}

function buildReview(index: number): GroundTruthReview {
  const id = `REV-${String(index + 1).padStart(3, "0")}`;
  const published_at = dates[index];
  const period = published_at.slice(0, 7);
  const rating = ratings[index];
  const language = languages[index];
  const source = sources[index];
  const sentiment = sentimentFor(rating);
  const service_type = serviceFor(index, rating, period);
  const selectedProduct = pick(positiveProducts);
  const productText = selectedProduct[language];
  const productKey = selectedProduct.key;

  let template: string;
  let topics: string[];
  let urgency: Urgency = "low";
  let products: string[] = [];

  if (sentiment === "positive") {
    template = pick(positiveTemplates[language]);
    topics = index % 3 === 0
      ? ["product_quality", "customer_service"]
      : ["product_quality", "atmosphere"];
    products = [productKey];
  } else if (sentiment === "neutral") {
    template = pick(mixedTemplates[language]);
    topics = template.includes("prezz") || template.includes("prices") || template.includes("precios")
      ? ["product_quality", "price"]
      : ["product_quality", "waiting_time"];
    products = template.includes("{product}") ? [productKey] : [];
  } else {
    template = pick(negativeTemplates[language]);
    const isOrderError =
      template.includes("ordine") || template.includes("pedido") || template.includes("order");
    topics = isOrderError
      ? ["order_error", "waiting_time"]
      : ["waiting_time", service_type === "lunch" ? "product_quality" : "customer_service"];
    urgency = rating === 1 ? "medium" : "low";
  }

  let comment = template
    .replaceAll("{product}", productText)
    .replaceAll("{minutes}", String(25 + Math.floor(random() * 31)));

  // Dos casos de alta urgencia controlados para probar alertas.
  if (index === [...highUrgencyIndices][0]) {
    comment =
      "Dopo aver mangiato un dolce ho avuto una possibile reazione allergica. Non erano chiare le informazioni sugli ingredienti.";
    topics = ["food_safety", "product_information"];
    urgency = "high";
    products = ["dolce"];
  }
  if (index === [...highUrgencyIndices][1]) {
    comment =
      "Il prodotto aveva un odore insolito e sembrava non essere fresco. Ho preferito non finirlo.";
    topics = ["food_safety", "product_quality"];
    urgency = "high";
    products = [];
  }

  return {
    id,
    source,
    rating,
    comment,
    language,
    published_at,
    period,
    service_type,
    expected_sentiment: sentiment,
    expected_topics: topics,
    expected_urgency: urgency,
    expected_products: products,
  };
}

const reviews = Array.from({ length: 100 }, (_, index) => buildReview(index));

const seenComments = new Set<string>();
reviews.forEach((review, index) => {
  if (!seenComments.has(review.comment)) {
    seenComments.add(review.comment);
    return;
  }
  const hourByService: Record<ServiceType, number> = {
    breakfast: 8,
    lunch: 12,
    aperitivo: 18,
    takeaway: 19,
  };
  const time = `${String(hourByService[review.service_type]).padStart(2, "0")}:${String(
    5 + ((index * 7) % 50),
  ).padStart(2, "0")}`;
  const context = {
    it: `Siamo passati verso le ${time}.`,
    es: `Fuimos aproximadamente a las ${time}.`,
    en: `We visited at around ${time}.`,
  }[review.language];
  review.comment = `${review.comment} ${context}`;
  seenComments.add(review.comment);
});

function csvEscape(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

const csvHeaders = [
  "id",
  "source",
  "rating",
  "comment",
  "language",
  "published_at",
  "period",
  "service_type",
] as const;

const csv = [
  csvHeaders.join(","),
  ...reviews.map((review) =>
    csvHeaders.map((header) => csvEscape(review[header])).join(","),
  ),
].join("\n");

const publicReviews: Review[] = reviews.map((review) => ({
  id: review.id,
  source: review.source,
  rating: review.rating,
  comment: review.comment,
  language: review.language,
  published_at: review.published_at,
  period: review.period,
  service_type: review.service_type,
}));

fs.writeFileSync(path.join(outputDir, "reviews-demo.csv"), `${csv}\n`, "utf8");
fs.writeFileSync(
  path.join(outputDir, "reviews-ground-truth.json"),
  `${JSON.stringify(reviews, null, 2)}\n`,
  "utf8",
);

const counts = <T extends string | number>(values: T[]) =>
  Object.fromEntries(
    [...new Set(values)].sort().map((value) => [
      value,
      values.filter((candidate) => candidate === value).length,
    ]),
  );

const validation = {
  total: publicReviews.length,
  rating_distribution: counts(reviews.map((review) => review.rating)),
  source_distribution: counts(reviews.map((review) => review.source)),
  language_distribution: counts(reviews.map((review) => review.language)),
  month_distribution: counts(reviews.map((review) => review.period)),
  high_urgency: reviews.filter((review) => review.expected_urgency === "high").length,
};

console.log(JSON.stringify(validation, null, 2));
