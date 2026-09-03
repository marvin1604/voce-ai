export type ImportStep =
  | "upload"
  | "mapping"
  | "validation"
  | "processing"
  | "complete";

export type ImportProblem = {
  row: number;
  message: string;
  value: string;
};

export type ImportSummary = {
  fileName: string;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  duplicateRows: number;
  importedRows?: number;
  problems: ImportProblem[];
  batch?: {
    id: string;
    createdAt: string;
    status: string;
  };
};

export const importSteps = [
  ["upload", "1", "Carica file"],
  ["mapping", "2", "Collega colonne"],
  ["validation", "3", "Verifica dati"],
  ["processing", "4", "Analisi AI"],
] as const;

export const requiredMappings = [
  { target: "comment", label: "Testo recensione", source: "comment", required: true },
  { target: "rating", label: "Valutazione", source: "rating", required: true },
  { target: "published_at", label: "Data pubblicazione", source: "published_at", required: true },
  { target: "source", label: "Fonte", source: "source", required: false },
  { target: "language", label: "Lingua", source: "language", required: false },
] as const;
