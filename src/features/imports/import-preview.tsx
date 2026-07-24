import { Star } from "lucide-react";
import { reviews as reviewsData } from "@/lib/reviews";

export function ImportPreview() {
  return (
    <aside className="min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[1100px]:hidden">
      <div className="flex items-start justify-between gap-3 border-b border-app-border p-[17px]">
        <div><h3>Anteprima</h3><p>Prime 3 righe del file</p></div>
      </div>
      {reviewsData.slice(0, 3).map((review) => (
        <div className="border-b border-[#edf1f4] px-[17px] py-[15px] last:border-b-0" key={review.id}>
          <div className="flex items-center justify-between">
            <b className="text-[8px] text-brand capitalize">{review.source}</b>
            <span className="flex items-center gap-[3px] text-[8px] font-extrabold text-warning">
              <Star size={12} fill="currentColor" /> {review.rating}
            </span>
          </div>
          <p className="my-[7px] line-clamp-3 text-[9px] leading-normal text-[#60717e]">{review.comment}</p>
          <small className="text-[7px] text-[#99a4ad]">{new Date(review.published_at).toLocaleDateString("it-IT")}</small>
        </div>
      ))}
    </aside>
  );
}
