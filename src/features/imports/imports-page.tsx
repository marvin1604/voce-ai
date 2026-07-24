"use client";

import { X } from "lucide-react";
import { useState } from "react";
import { Page, PageHeader } from "@/components/ui/page";
import { ImportHistory } from "./import-history";
import { ImportStepper } from "./import-stepper";
import {
  CompleteStep,
  MappingStep,
  ProcessingStep,
  UploadStep,
  ValidationStep,
} from "./import-steps";
import type { ImportStep } from "./import-types";

export function ImportsPage() {
  const [step, setStep] = useState<ImportStep>("upload");
  const [fileName, setFileName] = useState("");
  const [skipInvalid, setSkipInvalid] = useState(true);
  const [progress, setProgress] = useState(0);

  const selectFile = (name: string) => {
    setFileName(name);
    setStep("mapping");
  };

  const runImport = () => {
    setStep("processing");
    setProgress(34);
    window.setTimeout(() => setProgress(72), 450);
    window.setTimeout(() => {
      setProgress(100);
      setStep("complete");
    }, 950);
  };

  const resetImport = () => {
    setFileName("");
    setProgress(0);
    setStep("upload");
  };

  return (
    <Page>
      <PageHeader
        eyebrow="Gestione dei dati"
        title="Importazioni"
        description="Carica recensioni da CSV e lascia che Voce AI le analizzi."
        actions={step !== "upload" ? (
          <button className="flex h-10 items-center gap-1.5 rounded-lg border border-app-border bg-white px-[13px] text-[9px] font-bold text-[#667886]" onClick={resetImport}>
            <X size={15} /> Annulla importazione
          </button>
        ) : undefined}
      />

      <ImportStepper step={step} />
      {step === "upload" && <UploadStep onFile={selectFile} onDemo={() => selectFile("reviews-demo.csv")} />}
      {step === "mapping" && <MappingStep fileName={fileName} setStep={setStep} />}
      {step === "validation" && (
        <ValidationStep
          skipInvalid={skipInvalid}
          onSkipInvalid={setSkipInvalid}
          onRun={runImport}
          setStep={setStep}
        />
      )}
      {step === "processing" && <ProcessingStep progress={progress} />}
      {step === "complete" && <CompleteStep onReset={resetImport} />}
      <ImportHistory />
    </Page>
  );
}
