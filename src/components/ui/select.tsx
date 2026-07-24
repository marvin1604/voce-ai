import { ChevronDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
};

export function Select({ label, className = "", children, ...props }: SelectProps) {
  return (
    <label className="relative flex flex-1 items-center sm:flex-none">
      <span className="sr-only">{label}</span>
      <select
        className={`h-10 min-w-[158px] flex-1 appearance-none rounded-lg border border-[#d9e1e8] bg-white pr-[35px] pl-[13px] text-[11px] text-[#425364] outline-none focus:border-brand focus:ring-3 focus:ring-brand/10 ${className}`.trim()}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-[11px]"
        size={17}
      />
    </label>
  );
}
