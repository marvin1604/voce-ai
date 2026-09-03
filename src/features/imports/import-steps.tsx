import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileUp,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { requiredMappings, type ImportStep, type ImportSummary } from "./import-types";
import { ImportPreview } from "./import-preview";

type SetStep = (step: ImportStep) => void;

export function UploadStep({ onFile }: { onFile: (file: File) => void }) {
  return (
    <section className="grid min-h-[390px] min-w-0 place-items-center content-center rounded-[11px] border border-[#b9cfdf] bg-app-surface p-[42px] text-center shadow-[0_2px_8px_rgba(24,52,72,.025)] [border-style:dashed] max-[520px]:p-4">
      <div className="mb-3.5 grid size-[58px] place-items-center rounded-[15px] bg-[var(--blue-soft)] text-brand"><FileUp size={27} /></div>
      <h2 className="m-0 text-xl tracking-[-.025em]">Carica il tuo file CSV</h2>
      <p className="mt-2 mb-5 max-w-[490px] text-[10px] leading-[1.6] text-app-muted">Trascina qui il file oppure selezionalo dal computer. Potrai controllare le colonne prima di importare.</p>
      <label className="relative flex h-10 w-auto cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[11px] font-bold text-white shadow-[0_5px_14px_rgba(20,108,180,.18)]">
        <FileUp size={16} /> Seleziona file
        <input type="file" accept=".csv,text/csv" className="absolute size-px opacity-0" onChange={(event) => {
          const selected = event.target.files?.[0];
          if (selected) onFile(selected);
        }} />
      </label>
      <div className="mt-[25px] flex gap-5 border-t border-app-border pt-[18px] text-[8px] text-[#85929d] max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-2">
        {["Formato CSV", "Massimo 10 MB", "Intestazioni nella prima riga"].map((label) => (
          <span className="flex items-center gap-[5px] [&_svg]:text-success" key={label}><CheckCircle2 size={13} /> {label}</span>
        ))}
      </div>
    </section>
  );
}

export function MappingStep({ fileName, fileSize, setStep, onValidate }: { fileName: string; fileSize: number; setStep: SetStep; onValidate: () => void }) {
  return (
    <section className="grid grid-cols-[minmax(0,1.45fr)_minmax(260px,.55fr)] items-start gap-[17px] max-[1100px]:grid-cols-1">
      <article className="min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)]">
        <header className="flex items-start justify-between gap-[15px] border-b border-app-border p-5">
          <div><span className="text-[8px] font-extrabold tracking-[.08em] text-brand uppercase">File selezionato</span><h2 className="mt-[5px] mb-0 text-[17px]">{fileName}</h2><p className="mt-[5px] mb-0 text-[8px] text-[#8d99a4]">CSV · {(fileSize / 1024).toFixed(1)} KB</p></div>
          <span className="flex items-center gap-[5px] rounded-md bg-[#e9f7f0] px-2 py-1.5 text-[8px] font-extrabold text-[#258158]"><CheckCircle2 size={15} /> File valido</span>
        </header>
        <div className="px-5 pt-[18px] pb-2.5"><h3 className="m-0 text-[11px]">Collega le colonne</h3><p className="mt-1 mb-0 text-[8px] text-[#8e9aa5]">Abbiamo riconosciuto automaticamente la struttura del file.</p></div>
        <div className="px-5">
          <div className="grid grid-cols-[1fr_1fr_100px] items-center gap-3.5 py-[9px] text-[7px] font-extrabold tracking-[.05em] text-[#929da7] uppercase max-[520px]:hidden"><span>Campo Voce AI</span><span>Colonna CSV</span><span>Stato</span></div>
          {requiredMappings.map((mapping) => (
            <div className="grid grid-cols-[1fr_1fr_100px] items-center gap-3.5 border-t border-[#edf1f4] py-[11px] max-[520px]:grid-cols-1 max-[520px]:gap-2" key={mapping.target}>
              <div><strong className="block text-[9px]">{mapping.label}</strong>{mapping.required && <small className="mt-[3px] block text-[7px] text-danger">Obbligatorio</small>}</div>
              <label className="relative flex items-center"><select className="h-[34px] w-full appearance-none rounded-[7px] border border-app-border bg-[#fafcfd] px-[10px] pr-[30px] text-[8px] text-[#536573] outline-0" defaultValue={mapping.source}><option value={mapping.source}>{mapping.source}</option><option value="">Non importare</option></select><ChevronDown className="pointer-events-none absolute right-[9px] text-[#87949e]" size={15} /></label>
              <span className="flex items-center gap-[5px] text-[8px] font-bold text-success max-[520px]:hidden"><CheckCircle2 size={15} /> Collegato</span>
            </div>
          ))}
        </div>
        <StepFooter back={() => setStep("upload")} next={onValidate} label="Verifica dati" />
      </article>
      <ImportPreview />
    </section>
  );
}

export function ValidationStep({ summary, skipInvalid, onSkipInvalid, onRun, setStep }: { summary: ImportSummary | null; skipInvalid: boolean; onSkipInvalid: (value: boolean) => void; onRun: () => void; setStep: SetStep }) {
  if (!summary) return null;

  return (
    <section className="grid grid-cols-[minmax(0,1.45fr)_minmax(260px,.55fr)] items-start gap-[17px] max-[1100px]:grid-cols-1">
      <article className="min-w-0 overflow-hidden rounded-[11px] border border-app-border bg-app-surface shadow-[0_2px_8px_rgba(24,52,72,.025)]">
        <header className="flex items-start justify-between gap-[15px] border-b border-app-border p-5"><div><span className="text-[8px] font-extrabold tracking-[.08em] text-brand uppercase">Risultato della verifica</span><h2 className="mt-[5px] mb-0 text-[17px]">I dati sono quasi pronti</h2><p className="mt-[5px] mb-0 text-[8px] text-[#8d99a4]">Controlla le righe segnalate prima di avviare l’analisi.</p></div></header>
        <div className="grid grid-cols-3 gap-2.5 p-5 max-[520px]:grid-cols-1">
          <ValidationMetric icon={<CheckCircle2 size={19} />} value={String(summary.validRows)} label="righe importabili" className="bg-[#eaf7f1] text-success" />
          <ValidationMetric icon={<AlertTriangle size={19} />} value={String(summary.invalidRows)} label="non valide" className="bg-[#fff5df] text-[#ad7419]" />
          <ValidationMetric icon={<MessageSquareText size={19} />} value={String(summary.totalRows)} label="righe totali" className="bg-[var(--blue-soft)] text-brand" />
        </div>
        <div className="mx-5 overflow-hidden rounded-lg border border-app-border"><h3 className="m-0 bg-[#f8fafb] p-3 text-[11px]">Problemi rilevati</h3>{summary.problems.length ? summary.problems.map((problem) => <Problem key={`${problem.row}-${problem.message}`} row={String(problem.row)} message={problem.message} value={problem.value} />) : <p className="p-3 text-[9px] text-[#697a87]">Nessun problema rilevato.</p>}</div>
        {(summary.invalidRows > 0 || summary.duplicateRows > 0) && <label className="mx-5 mt-4 flex cursor-pointer gap-2.5 rounded-lg border border-[#efd9a8] bg-[#fffbf2] p-[13px]"><input type="checkbox" checked={skipInvalid} onChange={(event) => onSkipInvalid(event.target.checked)} /><span><strong className="block text-[9px] text-[#554d40]">Ignora {summary.invalidRows + summary.duplicateRows} righe non importabili</strong><small className="mt-1 block text-[8px] text-[#847a69]">Importeremo le altre {summary.validRows} recensioni.</small></span></label>}
        <footer className="mt-4 flex items-center justify-between gap-2.5 border-t border-app-border bg-[#fafcfd] px-5 py-[15px]"><BackButton onClick={() => setStep("mapping")} /><Button className="max-[520px]:w-full disabled:cursor-not-allowed disabled:opacity-50" disabled={summary.validRows === 0 || (!skipInvalid && (summary.invalidRows > 0 || summary.duplicateRows > 0))} onClick={onRun}><Sparkles size={15} /> Importa {summary.validRows} recensioni</Button></footer>
      </article>
      <ImportPreview />
    </section>
  );
}

export function ProcessingStep({ progress }: { progress: number }) {
  return <StatusStep icon={<Sparkles size={25} />} eyebrow="Analisi in corso" title="Voce AI sta leggendo le recensioni" description="Identifichiamo sentiment, argomenti, urgenza, prodotti ed evidenze."><div className="h-[7px] w-[min(430px,80%)] overflow-hidden rounded-[10px] bg-[#e8edf1]"><i className="block h-full rounded-[inherit] bg-brand transition-[width] duration-300" style={{ width: `${progress}%` }} /></div><strong className="mt-[9px] text-[9px] text-brand">{progress}% completato</strong></StatusStep>;
}

export function CompleteStep({ summary, onReset }: { summary: ImportSummary; onReset: () => void }) {
  const importedRows = summary.importedRows ?? summary.validRows;
  return <StatusStep complete icon={<CheckCircle2 size={30} />} eyebrow="Importazione completata" title={`${importedRows} recensioni sono pronte`} description="Le recensioni sono state salvate in Cosmo e sono pronte per l’analisi."><div className="my-[5px] mb-[22px] grid w-[min(600px,90%)] grid-cols-4 overflow-hidden rounded-[9px] border border-app-border max-[520px]:grid-cols-2">{[[String(importedRows),"Importate"],[String(summary.duplicateRows),"Duplicate"],[String(summary.invalidRows),"Non valide"],[String(importedRows),"In attesa di analisi"]].map(([value,label], index) => <div className={`p-3.5 ${index < 3 ? "border-r border-app-border" : ""} ${index < 2 ? "max-[520px]:border-b" : ""} ${index === 1 ? "max-[520px]:border-r-0" : ""}`} key={label}><strong className="block text-[19px]">{value}</strong><span className="mt-[3px] block text-[7px] text-[#8d99a4]">{label}</span></div>)}</div><Button className="max-[520px]:w-full" onClick={onReset}>Importa un altro file</Button></StatusStep>;
}

function StepFooter({ back, next, label }: { back: () => void; next: () => void; label: string }) {
  return <footer className="mt-4 flex items-center justify-between gap-2.5 border-t border-app-border bg-[#fafcfd] px-5 py-[15px]"><BackButton onClick={back} /><Button className="max-[520px]:w-full" onClick={next}>{label} <ArrowRight size={15} /></Button></footer>;
}

function BackButton({ onClick }: { onClick: () => void }) {
  return <button className="h-[38px] border-0 bg-transparent px-3 text-[9px] font-bold text-[#6e7e8a]" onClick={onClick}>Indietro</button>;
}

function ValidationMetric({ icon, value, label, className }: { icon: React.ReactNode; value: string; label: string; className: string }) {
  return <div className={`flex items-center gap-[9px] rounded-lg p-[13px] ${className}`}>{icon}<span className="block text-[7px] text-[#637482]"><strong className="mb-0.5 block text-base">{value}</strong>{label}</span></div>;
}

function Problem({ row, message, value }: { row: string; message: string; value: string }) {
  return <div className="grid grid-cols-[65px_1fr_90px] gap-3 border-t border-app-border px-3 py-[11px] text-[8px] max-[520px]:grid-cols-[55px_1fr]"><b className="text-danger">Riga {row}</b><span className="text-[#697a87]">{message}</span><code className="text-right text-[#8b5d13] max-[520px]:col-start-2 max-[520px]:text-left">{value}</code></div>;
}

function StatusStep({ icon, eyebrow, title, description, complete = false, children }: { icon: React.ReactNode; eyebrow: string; title: string; description: string; complete?: boolean; children: React.ReactNode }) {
  return <section className="grid min-h-[350px] min-w-0 place-items-center content-center rounded-[11px] border border-app-border bg-app-surface p-[19px] text-center shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[520px]:p-4"><div className={`mb-3.5 grid size-[60px] place-items-center rounded-full text-white ${complete ? "bg-success shadow-[0_0_0_10px_#e7f7ef]" : "bg-brand shadow-[0_0_0_10px_var(--blue-soft)]"}`}>{icon}</div><span className="text-[8px] font-extrabold tracking-[.08em] text-brand uppercase">{eyebrow}</span><h2 className="m-0 text-xl tracking-[-.025em]">{title}</h2><p className="mt-2 mb-5 max-w-[490px] text-[10px] leading-[1.6] text-app-muted">{description}</p>{children}</section>;
}
