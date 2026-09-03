import { Filter, MessageSquareText, Search, X } from "lucide-react";

type ReviewFiltersProps = {
  query: string;
  sentiment: string;
  source: string;
  onQueryChange: (value: string) => void;
  onSentimentChange: (value: string) => void;
  onSourceChange: (value: string) => void;
  onReset: () => void;
};

export function ReviewFilters({
  query,
  sentiment,
  source,
  onQueryChange,
  onSentimentChange,
  onSourceChange,
  onReset,
}: ReviewFiltersProps) {
  const hasFilters = query || sentiment !== "all" || source !== "all";

  return (
    <section className="mb-4 flex min-w-0 items-center gap-2.5 rounded-[11px] border border-app-border bg-app-surface p-3 shadow-[0_2px_8px_rgba(24,52,72,.025)] max-[780px]:flex-wrap">
      <label className="flex h-10 min-w-[260px] flex-1 items-center gap-2.5 rounded-lg border border-app-border bg-[#fafcfd] px-3 text-[#8a98a6] transition focus-within:border-[#8bbce0] focus-within:ring-3 focus-within:ring-brand/8 max-[780px]:min-w-full">
        <Search size={18} />
        <input
          className="w-full border-0 bg-transparent text-[11px] text-app-text outline-none placeholder:text-[#98a4af]"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Cerca nel testo o per prodotto..."
        />
      </label>
      <FilterSelect
        icon={<Filter size={16} />}
        value={sentiment}
        onChange={onSentimentChange}
        label="Filtra per sentiment"
        options={[
          ["all", "Tutti i sentiment"],
          ["positive", "Positivo"],
          ["neutral", "Neutrale"],
          ["negative", "Negativo"],
          ["pending", "In attesa di analisi"],
        ]}
      />
      <FilterSelect
        icon={<MessageSquareText size={16} />}
        value={source}
        onChange={onSourceChange}
        label="Filtra per fonte"
        options={[
          ["all", "Tutte le fonti"],
          ["google", "Google"],
          ["tripadvisor", "Tripadvisor"],
        ]}
      />
      {hasFilters && (
        <button
          className="flex h-10 items-center gap-1 border-0 bg-transparent px-2.5 text-[10px] font-bold text-brand"
          onClick={onReset}
        >
          <X size={15} /> Azzera
        </button>
      )}
    </section>
  );
}

function FilterSelect({
  icon,
  value,
  onChange,
  label,
  options,
}: {
  icon: React.ReactNode;
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: [string, string][];
}) {
  return (
    <div className="relative flex h-10 items-center gap-2 rounded-lg border border-app-border bg-white pl-3 text-[#70808e] after:pointer-events-none after:absolute after:right-2.5 after:content-['⌄'] max-[780px]:flex-1">
      {icon}
      <select
        className="h-full min-w-[135px] appearance-none border-0 bg-transparent pr-7 text-[10px] text-[#4e5f6e] outline-none max-[780px]:w-full"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
