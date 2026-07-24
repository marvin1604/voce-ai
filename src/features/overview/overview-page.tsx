"use client";

import { FileUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import {
  type DashboardPage,
  type Period,
  percentChange,
  reviews as reviewsData,
} from "@/lib/reviews";
import { AttentionReviews } from "./attention-reviews";
import { EvidencePanel } from "./evidence-panel";
import { OverviewMetricsGrid } from "./overview-metrics";
import { PriorityInsight } from "./priority-insight";
import { RatingChart } from "./rating-chart";
import { SentimentSummary } from "./sentiment-summary";
import { TopicsSummary } from "./topics-summary";

type OverviewPageProps = {
  onNavigate: (page: DashboardPage) => void;
};

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [period, setPeriod] = useState<Period>("all");
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  const filtered = useMemo(
    () =>
      period === "all"
        ? reviewsData
        : reviewsData.filter((review) => review.period === period),
    [period],
  );

  const metrics = useMemo(() => {
    const average =
      filtered.reduce((sum, review) => sum + review.rating, 0) /
      Math.max(filtered.length, 1);
    const positive = filtered.filter(
      (review) => review.expected_sentiment === "positive",
    ).length;
    const negative = filtered.filter(
      (review) => review.expected_sentiment === "negative",
    ).length;
    const urgent = filtered.filter(
      (review) => review.expected_urgency !== "low",
    ).length;

    return {
      average,
      positive: Math.round((positive / Math.max(filtered.length, 1)) * 100),
      negative,
      urgent,
    };
  }, [filtered]);

  const monthly = useMemo(
    () =>
      ["2026-03", "2026-04", "2026-05", "2026-06"].map((month) => {
        const items = reviewsData.filter((review) => review.period === month);
        return {
          label: new Date(`${month}-01`).toLocaleDateString("it-IT", {
            month: "short",
          }),
          average:
            items.reduce((sum, review) => sum + review.rating, 0) / items.length,
        };
      }),
    [],
  );

  const topics = useMemo(() => {
    const map = new Map<string, { count: number; negative: number }>();
    filtered.forEach((review) => {
      review.expected_topics.forEach((topic) => {
        const value = map.get(topic) ?? { count: 0, negative: 0 };
        value.count += 1;
        if (review.expected_sentiment === "negative") value.negative += 1;
        map.set(topic, value);
      });
    });
    return [...map.entries()]
      .map(([name, values]) => ({ name, ...values }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [filtered]);

  const waitingEvidence = reviewsData
    .filter(
      (review) =>
        review.period === "2026-06" &&
        review.service_type === "lunch" &&
        review.expected_topics.includes("waiting_time"),
    )
    .slice(0, 4);

  const recentAttention = filtered
    .filter(
      (review) =>
        review.expected_sentiment === "negative" ||
        review.expected_urgency !== "low",
    )
    .slice(-3)
    .reverse();

  const previousAverage = monthly.at(-2)?.average ?? 0;
  const currentAverage = monthly.at(-1)?.average ?? 0;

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
                onChange={(event) => setPeriod(event.target.value as Period)}
              >
                <option value="all">Ultimi 4 mesi</option>
                <option value="2026-06">Giugno 2026</option>
                <option value="2026-05">Maggio 2026</option>
                <option value="2026-04">Aprile 2026</option>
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

        <PriorityInsight
          evidenceCount={waitingEvidence.length}
          onOpenEvidence={() => setEvidenceOpen(true)}
        />

        <section className="grid grid-cols-1 gap-[17px] xl:grid-cols-[minmax(0,1.25fr)_minmax(310px,.75fr)]">
          <RatingChart
            monthly={monthly}
            currentAverage={currentAverage}
            previousAverage={previousAverage}
          />

          <SentimentSummary reviews={filtered} />

          <TopicsSummary topics={topics} />
          <AttentionReviews reviews={recentAttention} />
        </section>
      </Page>

      {evidenceOpen && (
        <EvidencePanel
          reviews={waitingEvidence}
          onClose={() => setEvidenceOpen(false)}
        />
      )}
    </>
  );
}
