"use client";

import { useState, type FormEvent } from "react";
import { Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import { sentimentLabel, topicLabels, urgencyLabel } from "@/lib/reviews";

type Analysis = {
  sentiment: string;
  urgency: string;
  summary: string;
  suggestedAction: string;
  suggestedResponse: string;
  topics: { code: string }[];
};

export function TryAnalysisPage() {
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("5");
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const response = await fetch("/api/try-analysis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ comment, rating: Number(rating) }) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Analisi non disponibile.");
      setResult(payload.result);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Analisi non disponibile.");
    } finally { setLoading(false); }
  }

  return (
    <Page>
      <PageHeader eyebrow="Prova Voce AI" title="Analizza una recensione" description="Scrivi una recensione e scopri come Voce AI può interpretarla." />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <form onSubmit={submit} className="grid gap-4 rounded-xl border border-app-border bg-white p-5">
          <label className="grid gap-2 text-sm font-semibold text-[#334654]">Recensione
            <textarea required minLength={10} maxLength={2000} disabled={loading} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Per esempio: Ottima colazione, ma abbiamo aspettato molto tempo." className="min-h-40 w-full resize-y rounded-lg border border-app-border p-3 text-sm font-normal outline-none focus:border-brand disabled:opacity-70" />
          </label>
          <span className="text-xs text-app-muted">{comment.length}/2000 caratteri · minimo 10</span>
          <fieldset disabled={loading} className="m-0 border-0 p-0 disabled:opacity-70">
            <legend className="mb-2 text-sm font-semibold text-[#334654]">Valutazione</legend>
            <div className="flex flex-wrap items-center gap-1">
              {[1, 2, 3, 4, 5].map((value) => (
                <label key={value} className="relative grid size-10 cursor-pointer place-items-center rounded-lg text-[#e2a123] transition-colors hover:bg-[#fff7e6] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand">
                  <input className="sr-only" type="radio" name="rating" value={value} checked={Number(rating) === value} onChange={(event) => setRating(event.target.value)} aria-label={`${value} ${value === 1 ? "stella" : "stelle"}`} />
                  <Star size={25} fill={value <= Number(rating) ? "currentColor" : "none"} aria-hidden="true" />
                </label>
              ))}
              <span className="ml-2 text-sm text-app-muted" aria-live="polite">{rating} {rating === "1" ? "stella" : "stelle"} su 5</span>
            </div>
          </fieldset>
          <p className="m-0 text-xs leading-relaxed text-app-muted">Il testo viene inviato a Gemini per l’analisi. Non inserire dati personali o sensibili. Il risultato non modifica i dati della demo.</p>
          <Button type="submit" disabled={loading || comment.trim().length < 10} className="disabled:cursor-not-allowed disabled:opacity-50"><Sparkles size={16} />{loading ? "Analisi in corso…" : "Analizza recensione"}</Button>
          {error && <p role="alert" className="m-0 rounded-lg bg-[#fff4ee] p-3 text-sm text-[#9b4228]">{error}</p>}
        </form>
        <section aria-live="polite" aria-busy={loading} className="rounded-xl border border-app-border bg-white p-5">
          <h2 className="mt-0 text-base">Risultato dell’analisi</h2>
          {result ? <div className="grid gap-4 text-sm text-[#526372]">
            <div className="flex flex-wrap gap-2"><span className="rounded-md bg-[#eef6fc] px-3 py-1">Sentiment: <strong>{sentimentLabel(result.sentiment)}</strong></span><span className="rounded-md bg-[#fff5de] px-3 py-1">Urgenza: <strong>{urgencyLabel(result.urgency)}</strong></span></div>
            <div><strong>Riassunto</strong><p className="mb-0 mt-1">{result.summary}</p></div>
            <div><strong>Argomenti</strong><p className="mb-0 mt-1">{result.topics.length ? result.topics.map((topic) => topicLabels[topic.code] ?? topic.code).join(", ") : "Nessun argomento rilevato"}</p></div>
            <div><strong>Azione suggerita</strong><p className="mb-0 mt-1">{result.suggestedAction}</p></div>
            <div><strong>Risposta suggerita</strong><p className="mb-0 mt-1">{result.suggestedResponse}</p></div>
          </div> : <p className="text-sm leading-relaxed text-app-muted">{loading ? "Stiamo analizzando la recensione…" : "Il risultato apparirà qui dopo l’analisi."}</p>}
        </section>
      </div>
    </Page>
  );
}
