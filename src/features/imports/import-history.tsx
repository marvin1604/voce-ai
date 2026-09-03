import { CheckCircle2, FileUp, MoreHorizontal } from "lucide-react";
import type { ImportSummary } from "./import-types";

export function ImportHistory({ summary }: { summary: ImportSummary | null }) {
  return (
    <section className="mt-[17px] min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)]">
      <div className="flex items-start justify-between gap-3 border-b border-app-border px-[19px] py-[17px]">
        <div><h3>Importazioni recenti</h3><p>Storico dei file elaborati</p></div>
      </div>
      {summary ? <div className="grid grid-cols-[36px_minmax(180px,1fr)_120px_110px_24px] items-center gap-3 px-[19px] py-3.5 text-[8px] text-[#70808c] max-[780px]:grid-cols-[36px_1fr_auto]">
        <span className="grid size-[34px] place-items-center rounded-lg bg-[var(--blue-soft)] text-brand"><FileUp size={17} /></span>
        <div><strong className="block text-[9px] text-[#425462]">{summary.fileName}</strong><small className="mt-[3px] block text-[7px] text-[#98a3ad]">Appena importato</small></div>
        <span className="max-[780px]:hidden">{summary.importedRows ?? summary.validRows} recensioni</span>
        <span className="flex items-center gap-[5px] font-bold text-success max-[780px]:col-start-2"><CheckCircle2 size={14} /> Completata</span>
        <button className="border-0 bg-transparent text-[#8b98a2] max-[780px]:col-start-3 max-[780px]:row-start-1" aria-label="Altre opzioni"><MoreHorizontal size={18} /></button>
      </div> : <p className="px-[19px] py-5 text-[9px] text-[#8b98a2]">Nessuna importazione in questa sessione.</p>}
    </section>
  );
}
