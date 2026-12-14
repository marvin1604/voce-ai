"use client";

import { MessageSquareText, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Page, PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import { type DashboardPage } from "@/lib/reviews";
import { getDemoOverview } from "@/lib/demo-overview";
import { AttentionReviews } from "./attention-reviews";
import { OverviewMetricsGrid } from "./overview-metrics";
import { PriorityInsight } from "./priority-insight";
import { RatingChart } from "./rating-chart";
import { SentimentSummary } from "./sentiment-summary";
import { TopicsSummary } from "./topics-summary";

type OverviewPageProps = {
  onNavigate: (page: DashboardPage) => void;
};

export function OverviewPage({ onNavigate }: OverviewPageProps) {
  const [period, setPeriod] = useState("all");
  const { metrics, sentiment, topics, attention, monthly } = getDemoOverview(period);

  const previousAverage = monthly.at(-2)?.average ?? metrics.average;
  const currentAverage = monthly.at(-1)?.average ?? metrics.average;

  return (
    <>
      <Page>
        <PageHeader
          eyebrow="Workspace dimostrativo"
          title="Benvenuto in Voce AI"
          description="Esplora il feedback di Pasticceria Aurora, un'attività immaginaria."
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
                variant="secondary"
                className="max-[780px]:flex-1"
                onClick={() => onNavigate("reviews")}
              >
                <MessageSquareText size={17} />
                Esplora recensioni
              </Button>
              <Button className="max-[780px]:flex-1" onClick={() => onNavigate("try-analysis")}><Sparkles size={17} />Prova l’analisi</Button>
            </div>
          }
        />

        <OverviewMetricsGrid
          metrics={metrics}
          reviewCount={metrics.reviewCount}
          period={period}
        />
        <PriorityInsight topics={topics} onExploreTopics={() => onNavigate("topics")} />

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
