"use client";

import {
  Lightbulb,
  MessageSquareText,
  Send,
  Sparkles,
  Star,
  LoaderCircle,
  X,
} from "lucide-react";
import { useState } from "react";
import { SourceBadge } from "@/components/ui/source-badge";
import {
  sentimentLabel,
  serviceLabel,
  topicLabels,
  urgencyLabel,
} from "@/lib/reviews";
import { analysisValueClasses } from "./review-styles";
import type { Review } from "./review-types";

type ReviewDetailProps = {
  review: Review;
  onClose: () => void;
  onAnalyzed: () => Promise<void>;
};

function getSuggestedResponse(review: Review) {
  if (review.expected_sentiment === "pending") return "";
  return review.expected_sentiment === "negative"
    ? "Grazie per aver condiviso la tua esperienza. Ci dispiace che il servizio non abbia soddisfatto le tue aspettative. Stiamo verificando quanto segnalato per migliorare e speriamo di poterti accogliere nuovamente."
    : "Grazie per la tua recensione e per aver condiviso la tua esperienza. Siamo felici che tu abbia apprezzato la visita e speriamo di rivederti presto.";
}

function getSuggestedAction(review: Review) {
  if (review.expected_sentiment === "pending") {
    return "Questa recensione verrà arricchita con un suggerimento operativo quando l’analisi IA sarà disponibile.";
  }
  if (review.expected_topics.includes("waiting_time")) {
    return "Verificare il flusso di servizio nella fascia oraria indicata e confrontarlo con le altre segnalazioni recenti.";
  }

  if (review.expected_topics.includes("order_error")) {
    return "Controllare il processo di conferma dell’ordine e verificare se il problema si ripete.";
  }

  return "Condividere il feedback con il team e monitorare le prossime recensioni sullo stesso argomento.";
}

export function ReviewDetail({ review, onClose, onAnalyzed }: ReviewDetailProps) {
  const [copied, setCopied] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [responseText, setResponseText] = useState(() =>
    getSuggestedResponse(review),
  );
  const action = getSuggestedAction(review);
  const hasAnalysis = review.expected_sentiment !== "pending";

  return (
    <div className="fixed inset-0 z-60">
      <button
        className="absolute inset-0 w-full border-0 bg-[rgba(10,32,49,.42)] backdrop-blur-[2px]"
        aria-label="Chiudi dettaglio"
        onClick={onClose}
      />
      <aside className="absolute inset-y-0 right-0 w-full max-w-[570px] overflow-y-auto bg-[#f8fafb] px-[27px] pt-[25px] pb-8 shadow-[-20px_0_50px_rgba(10,31,46,.16)]">
        <header className="-mx-[27px] -mt-[25px] mb-[18px] flex items-start justify-between border-b border-app-border bg-white px-[27px] pt-[22px] pb-[17px]">
          <div>
            <span className="text-[8px] font-extrabold tracking-[.08em] text-brand uppercase">
              Analisi della recensione
            </span>
            <h2 className="mt-1 mb-0 text-[21px] tracking-[-.03em]">
              {review.id}
            </h2>
          </div>
          <button
            className="grid size-[38px] shrink-0 place-items-center rounded-[9px] border border-app-border bg-white text-[#526372]"
            onClick={onClose}
            aria-label="Chiudi"
          >
            <X size={20} />
          </button>
        </header>

        <section className="mb-[13px] rounded-[10px] border border-app-border bg-white p-[17px]">
          <div className="flex items-center gap-2.5">
            <SourceBadge source={review.source} />
            <div className="min-w-0 flex-1">
              <strong className="block text-[10px]">
                {review.authorName || (review.source === "google" ? "Utente Google" : review.source === "tripadvisor" ? "Utente Tripadvisor" : "Importazione manuale")}
              </strong>
              <span className="mt-[3px] block text-[8px] text-[#929faa]">
                {new Date(review.published_at).toLocaleDateString("it-IT", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-warning">
              <Star size={15} fill="currentColor" /> {review.rating}.0
            </div>
          </div>
          <p className="mt-3.5 mb-0.5 text-[11px] leading-[1.65] text-[#4e6170]">
            “{review.comment}”
          </p>
        </section>

        <section className="mb-[13px] rounded-[10px] border border-app-border bg-white p-[17px]">
          <div className="flex items-center gap-2 text-brand">
            <Sparkles size={17} />
            <strong className="text-[10px] text-[#334654]">
              Analisi Voce AI
            </strong>
            <span className="ml-auto rounded-[5px] bg-[#e7f7ef] px-[7px] py-1 text-[7px] font-bold text-[#238052]">
              {hasAnalysis ? "Confidenza alta" : "In attesa"}
            </span>
          </div>
          {!hasAnalysis && <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-[#f6f8fa] p-3 max-[520px]:items-start max-[520px]:flex-col"><p className="m-0 text-[9px] leading-[1.45] text-[#667887]">Esegui Gemini per rilevare sentiment, urgenza, argomenti e suggerimenti.</p><button className="flex h-[34px] shrink-0 items-center gap-1.5 rounded-[7px] border-0 bg-brand px-[11px] text-[9px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60" disabled={isAnalyzing} onClick={async () => { setIsAnalyzing(true); setAnalysisError(""); try { const response = await fetch(`/api/reviews/${review.id}/analyze`, { method: "POST" }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? "Impossibile completare l’analisi."); await onAnalyzed(); } catch (error) { setAnalysisError(error instanceof Error ? error.message : "Impossibile completare l’analisi."); setIsAnalyzing(false); } }}><LoaderCircle className={isAnalyzing ? "animate-spin" : "hidden"} size={14} />{isAnalyzing ? "Analisi in corso" : "Analizza con Gemini"}</button></div>}
          {analysisError && <p className="mt-2 mb-0 text-[8px] text-danger">{analysisError}</p>}
          <div className="mt-3.5 grid grid-cols-4 gap-2 max-[780px]:grid-cols-2">
            <div className="rounded-[7px] bg-[#f6f8fa] p-2.5">
              <span className="block text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
                Sentiment
              </span>
              <b
                className={`mt-1 block text-[9px] ${analysisValueClasses[review.expected_sentiment]}`}
              >
                {sentimentLabel(review.expected_sentiment)}
              </b>
            </div>
            <div className="rounded-[7px] bg-[#f6f8fa] p-2.5">
              <span className="block text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
                Urgenza
              </span>
              <b
                className={`mt-1 block text-[9px] ${analysisValueClasses[review.expected_urgency]}`}
              >
                {urgencyLabel(review.expected_urgency)}
              </b>
            </div>
            <div className="rounded-[7px] bg-[#f6f8fa] p-2.5">
              <span className="block text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
                Servizio
              </span>
              <b className="mt-1 block text-[9px] text-[#415463]">
                {serviceLabel(review.service_type)}
              </b>
            </div>
            <div className="rounded-[7px] bg-[#f6f8fa] p-2.5">
              <span className="block text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
                Lingua
              </span>
              <b className="mt-1 block text-[9px] text-[#415463]">
                {review.language.toUpperCase()}
              </b>
            </div>
          </div>

          {hasAnalysis && <div className="mt-[15px]">
            <span className="text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
              Argomenti rilevati
            </span>
            <div className="mt-[7px] flex flex-wrap gap-1.5">
              {review.expected_topics.map((topic) => (
                <b
                  className="rounded-md bg-[var(--blue-soft)] px-2 py-[5px] text-[8px] text-[#4d6b7f]"
                  key={topic}
                >
                  {topicLabels[topic] ?? topic}
                </b>
              ))}
            </div>
          </div>}

          {!!review.expected_products.length && (
            <div className="mt-[15px]">
              <span className="text-[7px] font-bold tracking-[.04em] text-[#8d99a3] uppercase">
                Prodotti menzionati
              </span>
              <div className="mt-[7px] flex flex-wrap gap-1.5">
                {review.expected_products.map((product) => (
                  <b
                    className="rounded-md bg-[#fff5de] px-2 py-[5px] text-[8px] text-[#805f20] capitalize"
                    key={product}
                  >
                    {product}
                  </b>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="mb-[13px] rounded-[10px] border border-[#f0d9a7] bg-[#fffbf2] p-[17px]">
          <div className="flex items-center gap-2 text-brand">
            <Lightbulb className="text-warning" size={17} />
            <strong className="text-[10px] text-[#334654]">
              Azione suggerita
            </strong>
          </div>
          <p className="mt-2.5 mb-0 text-[10px] leading-[1.55] text-[#665d4e]">
            {action}
          </p>
        </section>

        {hasAnalysis && <section className="mb-[13px] rounded-[10px] border border-app-border bg-white p-[17px]">
          <div className="flex items-center gap-2 text-brand">
            <MessageSquareText size={17} />
            <strong className="text-[10px] text-[#334654]">
              Risposta suggerita
            </strong>
          </div>
          <textarea
            className="mt-[13px] min-h-[108px] w-full resize-y rounded-lg border border-app-border bg-[#fafcfd] p-[11px] text-[10px] leading-[1.55] text-[#4c5e6c] outline-none focus:border-[#8bbce0] focus:ring-3 focus:ring-brand/8"
            value={responseText}
            onChange={(event) => setResponseText(event.target.value)}
            aria-label="Risposta suggerita"
          />
          <div className="mt-2 flex items-center justify-between gap-2.5 max-[520px]:items-start max-[520px]:flex-col">
            <small className="text-[8px] text-[#929da7]">
              Modifica il testo prima di utilizzarlo.
            </small>
            <button
              className="flex h-[34px] items-center gap-1.5 rounded-[7px] border-0 bg-brand px-[11px] text-[9px] font-bold text-white"
              onClick={async () => {
                await navigator.clipboard.writeText(responseText);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              }}
            >
              <Send size={15} /> {copied ? "Copiata" : "Copia risposta"}
            </button>
          </div>
        </section>}
      </aside>
    </div>
  );
}
