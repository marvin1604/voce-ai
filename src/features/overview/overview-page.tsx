"use client";

import { FileUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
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
import type { MonthlyRating, OverviewReview } from "./overview-types";

type OverviewPageProps = {
  onNavigate: (page: DashboardPage) => void;
};

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [period, setPeriod] = useState("all");
  const [reviewsData, setReviewsData] = useState<OverviewReview[]>([]);
  const [monthly, setMonthly] = useState<(MonthlyRating & { key: string })[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/overview")
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "Impossibile caricare il riepilogo.");
        setReviewsData(payload.reviews);
        setMonthly(payload.monthly.map((item: { key: string; average: number }) => ({ ...item, label: new Date(`${item.key}-01`).toLocaleDateString("it-IT", { month: "short" }) })));
      })
      .catch((requestError) => setError(requestError instanceof Error ? requestError.message : "Impossibile caricare il riepilogo."));
  }, []);

  const filtered = useMemo(
    () =>
      period === "all"
        ? reviewsData
        : reviewsData.filter((review) => review.publishedAt.slice(0, 7) === period),
    [period, reviewsData],
  );

  const metrics = useMemo(() => {
    const average =
      filtered.reduce((sum, review) => sum + review.rating, 0) /
      Math.max(filtered.length, 1);
    return {
      average,
      positive: 0,
      negative: 0,
      urgent: 0,
    };
  }, [filtered]);

  const recentAttention = [...filtered].filter((review) => review.rating <= 2).slice(-3).reverse();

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
          reviewCount={filtered.length}
          period={period}
          averageChange={percentChange(currentAverage, previousAverage)}
        />
        {error && <p className="mb-4 rounded-lg border border-[#efd9a8] bg-[#fffbf2] px-4 py-3 text-[10px] text-[#8b5d13]">{error}</p>}

        <PriorityInsight />

        <section className="grid grid-cols-1 gap-[17px] xl:grid-cols-[minmax(0,1.25fr)_minmax(310px,.75fr)]">
          <RatingChart
            monthly={monthly}
            currentAverage={currentAverage}
            previousAverage={previousAverage}
          />

          <SentimentSummary />

          <TopicsSummary topics={[]} />
          <AttentionReviews reviews={recentAttention} />
        </section>
      </Page>

    </>
  );
}
