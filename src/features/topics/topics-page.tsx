"use client";

import { useMemo, useState } from "react";
import { Page, PageHeader } from "@/components/ui/page";
import { Select } from "@/components/ui/select";
import {
  percentChange,
  reviews as reviewsData,
  topicLabels,
} from "@/lib/reviews";
import { TopicDetail } from "./topic-detail";
import { TopicEvidence } from "./topic-evidence";
import type { TopicSort, TopicSummary } from "./topic-types";
import { TopicsList } from "./topics-list";

function buildTopicSummaries(): TopicSummary[] {
  const names = Object.keys(topicLabels);
  return names
    .map((name) => {
      const evidence = reviewsData.filter((review) =>
        review.expected_topics.includes(name),
      );
      const negative = evidence.filter(
        (review) => review.expected_sentiment === "negative",
      ).length;
      const currentMentions = evidence.filter(
        (review) => review.period === "2026-06",
      ).length;
      const previousMentions = evidence.filter(
        (review) => review.period === "2026-05",
      ).length;
      return {
        name,
        mentions: evidence.length,
        negative,
        negativeRate: Math.round((negative / Math.max(evidence.length, 1)) * 100),
        currentMentions,
        previousMentions,
        change: percentChange(currentMentions, previousMentions),
        evidence,
      };
    })
    .filter((topic) => topic.mentions > 0);
}

export function TopicsPage() {
  const summaries = useMemo(() => buildTopicSummaries(), []);
  const [sortBy, setSortBy] = useState<TopicSort>("mentions");
  const sorted = useMemo(
    () =>
      [...summaries].sort((a, b) =>
        sortBy === "mentions"
          ? b.mentions - a.mentions
          : sortBy === "negative"
            ? b.negativeRate - a.negativeRate
            : b.change - a.change,
      ),
    [sortBy, summaries],
  );
  const [selectedName, setSelectedName] = useState(
    sorted[0]?.name ?? "waiting_time",
  );
  const selected =
    summaries.find((topic) => topic.name === selectedName) ?? summaries[0];
  const monthly = ["2026-03", "2026-04", "2026-05", "2026-06"].map((month) => ({
    month,
    count: selected.evidence.filter((review) => review.period === month).length,
  }));
  return (
    <Page>
      <PageHeader
        eyebrow="Analisi per argomento"
        title="Argomenti"
        description="Scopri cosa citano i clienti e quali temi stanno peggiorando."
        actions={
          <Select
            label="Ordina argomenti"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as typeof sortBy)
            }
          >
            <option value="mentions">Più menzionati</option>
            <option value="negative">Più negativi</option>
            <option value="change">In aumento</option>
          </Select>
        }
      />

      <section className="grid grid-cols-[minmax(300px,.75fr)_minmax(0,1.45fr)] gap-[17px] max-[780px]:grid-cols-1">
        <TopicsList
          topics={sorted}
          selectedName={selected.name}
          onSelect={setSelectedName}
        />
        <div className="grid gap-[17px]">
          <TopicDetail topic={selected} monthly={monthly} />
          <TopicEvidence reviews={selected.evidence} />
        </div>
      </section>
    </Page>
  );
}
