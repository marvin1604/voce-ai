"use client";

import { FileUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import { type DashboardPage, percentChange } from "@/lib/reviews";
import { AttentionReviews } from "./attention-reviews";
import { OverviewMetricsGrid } from "./overview-metrics";
import { PriorityInsight } from "./priority-insight";
import { RatingChart } from "./rating-chart";
import { SentimentSummary } from "./sentiment-summary";
import { TopicsSummary } from "./topics-summary";
import type { MonthlyRating, OverviewMetrics, OverviewReview, OverviewSentiment, OverviewTopic } from "./overview-types";

type OverviewPageProps = {
  onNavigate: (page: DashboardPage) => void;
};

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [period, setPeriod] = useState("all");
  const [metrics, setMetrics] = useState<OverviewMetrics>({ average: 0, reviewCount: 0, analyzedCount: 0, positive: 0, negative: 0, urgent: 0 });
  const [sentiment, setSentiment] = useState<OverviewSentiment>({ total: 0, positive: 0, neutral: 0, negative: 0, mixed: 0 });
  const [topics, setTopics] = useState<OverviewTopic[]>([]);
  const [attention, setAttention] = useState<OverviewReview[]>([]);
  const [monthly, setMonthly] = useState<(MonthlyRating & { key: string })[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/overview?period=${period}`)
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "Impossibile caricare il riepilogo.");
        setMetrics(payload.metrics);
        setSentiment(payload.sentiment);
        setTopics(payload.topics);
        setAttention(payload.attention);
        setMonthly(payload.monthly.map((item: { key: string; average: number }) => ({ ...item, label: new Date(`${item.key}-01`).toLocaleDateString("it-IT", { month: "short" }) })));
      })
      .catch((requestError) => setError(requestError instanceof Error ? requestError.message : "Impossibile caricare il riepilogo."));
  }, [period]);

  const previousAverage = monthly.at(-2)?.average ?? metrics.average;
  const currentAverage = monthly.at(-1)?.average ?? metrics.average;

  return (
    <>
      <Page>
        <PageHeader
          eyebrow="Venerdì, 24 luglio"
          title="Buon pomeriggio, Walter"
          description="Ecco cosa dicono i tuoi clienti e dove puoi intervenire."
          actions={
            <div className="flex gap-2.5 max-[780px]:w-full max-[520px]:flex-col">
              <Select
                label="Periodo"
                value={period}
                onChange={(event) => setPeriod(event.target.value)}
              >
                <option value="all">Tutti i periodi</option>
                {monthly.map((item) => <option key={item.key} value={item.key}>{new Date(`${item.key}-01`).toLocaleDateString("it-IT", { month: "long", year: "numeric" })}</option>)}
              </Select>
              <Button
                className="max-[780px]:flex-1"
                onClick={() => onNavigate("imports")}
              >
                <FileUp size={17} />
                Importa recensioni
              </Button>
            </div>
          }
        />

        <OverviewMetricsGrid
          metrics={metrics}
          reviewCount={metrics.reviewCount}
          period={period}
          averageChange={percentChange(currentAverage, previousAverage)}
        />
        {error && <p className="mb-4 rounded-lg border border-[#efd9a8] bg-[#fffbf2] px-4 py-3 text-[10px] text-[#8b5d13]">{error}</p>}

        <PriorityInsight analyzedCount={metrics.analyzedCount} reviewCount={metrics.reviewCount} urgent={metrics.urgent} />

        <section className="grid grid-cols-1 gap-[17px] xl:grid-cols-[minmax(0,1.25fr)_minmax(310px,.75fr)]">
          <RatingChart
            monthly={monthly}
            currentAverage={currentAverage}
            previousAverage={previousAverage}
          />

          <SentimentSummary sentiment={sentiment} />

          <TopicsSummary topics={topics} />
          <AttentionReviews reviews={attention} />
        </section>
      </Page>

    </>
  );
}
