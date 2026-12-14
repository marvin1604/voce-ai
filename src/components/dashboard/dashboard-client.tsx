"use client";

import { useState } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ImportsPage } from "@/features/imports/imports-page";
import { InsightsPage } from "@/features/insights/insights-page";
import { OverviewPage } from "@/features/overview/overview-page";
import { ReviewsPage } from "@/features/reviews/reviews-page";
import { TopicsPage } from "@/features/topics/topics-page";
import { TryAnalysisPage } from "@/features/try-analysis/try-analysis-page";
import type { DashboardPage } from "@/lib/reviews";

export function DashboardClient() {
  const [activePage, setActivePage] = useState<DashboardPage>("overview");

  return (
    <DashboardShell activePage={activePage} onNavigate={setActivePage}>
      {activePage === "overview" ? (
        <OverviewPage onNavigate={setActivePage} />
      ) : activePage === "reviews" ? (
        <ReviewsPage />
      ) : activePage === "topics" ? (
        <TopicsPage />
      ) : activePage === "insights" ? (
        <InsightsPage />
      ) : activePage === "try-analysis" ? (
        <TryAnalysisPage />
      ) : (
        <ImportsPage />
      )}
    </DashboardShell>
  );
}
