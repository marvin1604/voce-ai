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
import type { ImportSummary } from "./import-types";

export function ImportsPage() {
  const [step, setStep] = useState<ImportStep>("upload");
  const [fileName, setFileName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<ImportSummary | null>(null);
  const [skipInvalid, setSkipInvalid] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const selectFile = (selectedFile: File) => {
    setFile(selectedFile);
    setFileName(selectedFile.name);
    setSummary(null);
    setError("");
    setStep("mapping");
  };

  const requestImport = async (mode: "validate" | "import") => {
    if (!file) throw new Error("Seleziona un file CSV.");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mode", mode);
    const response = await fetch("/api/imports", { method: "POST", body: formData });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error ?? "Impossibile elaborare il file.");
    return payload as ImportSummary;
  };

  const validateFile = async () => {
    try {
      setError("");
      const result = await requestImport("validate");
      setSummary(result);
      setStep("validation");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Impossibile verificare il file.");
    }
  };

  const runImport = async () => {
    setStep("processing");
    setProgress(34);
    try {
      const result = await requestImport("import");
      setSummary(result);
      setProgress(100);
      setStep("complete");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Impossibile importare il file.");
      setStep("validation");
    }
  };

  const resetImport = () => {
    setFileName("");
    setFile(null);
    setSummary(null);
    setError("");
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
      {error && <p className="mb-4 rounded-lg border border-[#efd9a8] bg-[#fffbf2] px-4 py-3 text-[10px] text-[#8b5d13]">{error}</p>}
      {step === "upload" && <UploadStep onFile={selectFile} />}
      {step === "mapping" && <MappingStep fileName={fileName} fileSize={file?.size ?? 0} setStep={setStep} onValidate={validateFile} />}
      {step === "validation" && (
        <ValidationStep
          summary={summary}
          skipInvalid={skipInvalid}
          onSkipInvalid={setSkipInvalid}
          onRun={runImport}
          setStep={setStep}
        />
      )}
      {step === "processing" && <ProcessingStep progress={progress} />}
      {step === "complete" && summary && <CompleteStep summary={summary} onReset={resetImport} />}
      <ImportHistory summary={summary?.batch ? summary : null} />
    </Page>
  );
}
