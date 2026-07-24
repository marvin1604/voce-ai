import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "flex h-10 items-center justify-center gap-2 rounded-lg border-0 bg-brand px-4 text-[11px] font-bold text-white shadow-[0_5px_14px_rgba(20,108,180,.18)]",
  secondary:
    "flex h-10 items-center justify-center gap-2 rounded-lg border border-app-border bg-white px-4 text-[11px] font-bold text-[#425364]",
  ghost:
    "flex h-10 items-center justify-center gap-2 rounded-lg border-0 bg-transparent px-4 text-[11px] font-bold text-brand",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
