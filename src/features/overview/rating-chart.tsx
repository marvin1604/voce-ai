import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { CardHeader } from "@/components/dashboard/dashboard-widgets";
import { percentChange } from "@/lib/reviews";
import type { MonthlyRating } from "./overview-types";

type RatingChartProps = {
  monthly: MonthlyRating[];
  currentAverage: number;
  previousAverage: number;
};

export function RatingChart({
  monthly,
  currentAverage,
  previousAverage,
}: RatingChartProps) {
  const change = percentChange(currentAverage, previousAverage);
  return (
    <article className="min-w-0 rounded-[11px] border border-app-border bg-app-surface p-[19px] shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4">
      <CardHeader
        title="Andamento della valutazione"
        subtitle="Media mensile · tutti i periodi"
      />
      <div className="mt-5 flex items-center gap-[10px]">
        <strong className="text-[26px] tracking-[-.04em]">
          {currentAverage.toFixed(2)}
        </strong>
        <span className={`flex items-center text-[9px] font-bold ${change < 0 ? "text-danger" : "text-success"}`}>
          {change < 0 ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}
          {Math.abs(change)}% vs mese precedente
        </span>
      </div>
      <div className="mt-1.5 flex h-[170px]">
        <div className="flex flex-col justify-between pr-[9px] pb-[22px] text-[8px] text-[#9aa6b1]">
          <span>5</span>
          <span>2,5</span>
          <span>0</span>
        </div>
        <div className="grid flex-1 grid-cols-4 items-end gap-[12%] border-b border-app-border bg-[repeating-linear-gradient(to_bottom,#edf1f4_0,#edf1f4_1px,transparent_1px,transparent_50px)] px-[5%] pt-3.5">
          {monthly.map((item, index) => (
            <div
              className="flex h-full flex-col justify-end text-center"
              key={item.label}
            >
              <span
                className={`relative block min-h-[35px] rounded-t-[7px] rounded-b-[2px] transition-[height] duration-250 ${
                  index === monthly.length - 1 ? "bg-brand" : "bg-[#b8d7ed]"
                }`}
                style={{ height: `${(item.average / 5) * 100}%` }}
              >
                <b className="absolute -top-[18px] left-1/2 -translate-x-1/2 text-[8px] text-[#52616e]">
                  {item.average.toFixed(1)}
                </b>
              </span>
              <small className="mt-[7px] mb-[-18px] text-[8px] text-[#7e8c98] capitalize">
                {item.label}
              </small>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
