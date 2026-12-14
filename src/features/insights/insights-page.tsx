"use client";

import { useState } from "react";
import { Page, PageHeader } from "@/components/ui/page";
import { InsightDetail } from "./insight-detail";
import { InsightList } from "./insight-list";
import { insightCards, type Insight } from "./insight-types";

export function InsightsPage() {
  const [reviewed, setReviewed] = useState<string[]>([]);
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);

  function toggleReviewed(id: string) {
    setReviewed((current) =>
      current.includes(id)
        ? current.filter((reviewedId) => reviewedId !== id)
        : [...current, id],
    );
  }

  return (
    <Page>
      <PageHeader
        eyebrow="Intelligenza operativa"
        title="Insights"
        description="Esempi di problemi, opportunità e possibili azioni per il team."
        actions={
          <div className="flex items-center gap-3.5 text-[9px] text-[#7d8b97]">
            <span className="flex items-center gap-1.5">
              <i className="size-[7px] rounded-full bg-brand shadow-[0_0_0_4px_var(--blue-soft)]" />
              {insightCards.length} esempi
            </span>
            <span className="flex items-center gap-1.5">
              {reviewed.length} revisionati
            </span>
          </div>
        }
      />

      <p className="mb-4 text-[10px] text-app-muted">Le revisioni sono temporanee e si azzerano quando lasci questa pagina.</p>
      <InsightList
        insights={insightCards}
        reviewed={reviewed}
        onSelect={setSelectedInsight}
        onToggleReviewed={toggleReviewed}
      />

      {selectedInsight && (
        <InsightDetail
          insight={selectedInsight}
          onClose={() => setSelectedInsight(null)}
        />
      )}
    </Page>
  );
}
