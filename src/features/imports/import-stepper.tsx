import { CheckCircle2 } from "lucide-react";
import { importSteps, type ImportStep } from "./import-types";

const stepOrder: ImportStep[] = [
  "upload",
  "mapping",
  "validation",
  "processing",
  "complete",
];

export function ImportStepper({ step }: { step: ImportStep }) {
  const activeIndex = stepOrder.indexOf(step);

  return (
    <div className="mb-[18px] grid grid-cols-4 rounded-[11px] border border-app-border bg-white px-5 py-[15px] max-[780px]:p-3" aria-label="Avanzamento importazione">
      {importSteps.map(([value, number, label], index) => (
        <div
          className={`relative flex items-center gap-2 text-[#98a4ae] max-[780px]:justify-center ${
            index <= activeIndex ? "text-brand" : ""
          } ${index < activeIndex ? "text-success after:!bg-[#a9d8c2]" : ""} ${
            index < 3
              ? "after:absolute after:top-[15px] after:right-[10px] after:z-0 after:h-px after:w-[calc(100%-70px)] after:translate-x-1/2 after:bg-[#dfe6eb] after:content-[''] max-[780px]:after:-right-1/2 max-[780px]:after:w-full max-[780px]:after:translate-x-0"
              : ""
          }`}
          key={value}
        >
          <span className={`relative z-1 grid size-[30px] shrink-0 place-items-center rounded-full border border-[#dce4ea] bg-white text-[9px] font-extrabold ${
            index <= activeIndex ? "border-brand bg-brand text-white" : ""
          } ${index < activeIndex ? "!border-success !bg-success" : ""}`}>
            {index < activeIndex ? <CheckCircle2 size={15} /> : number}
          </span>
          <b className="relative z-1 bg-white pr-[5px] text-[9px] max-[780px]:hidden">{label}</b>
        </div>
      ))}
    </div>
  );
}
