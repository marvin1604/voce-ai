import type { HTMLAttributes, ReactNode } from "react";

type PageProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Page({ children, className = "", ...props }: PageProps) {
  return (
    <div
      className={`mx-auto max-w-[1450px] px-[34px] pt-8 pb-12 max-[780px]:px-[18px] max-[780px]:pt-[25px] max-[780px]:pb-10 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

type PageHeaderProps = HTMLAttributes<HTMLElement> & {
  eyebrow: string;
  title: string;
  description: ReactNode;
  actions?: ReactNode;
  align?: "end" | "center";
};

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  align = "end",
  className = "",
  ...props
}: PageHeaderProps) {
  return (
    <header
      className={`mb-[26px] flex justify-between gap-6 max-[780px]:flex-col max-[780px]:items-start ${
        align === "center" ? "items-center" : "items-end"
      } ${className}`.trim()}
      {...props}
    >
      <div>
        <p className="mt-0 mb-[7px] text-[10px] font-extrabold tracking-[.08em] text-brand uppercase">
          {eyebrow}
        </p>
        <h1 className="m-0 text-[clamp(25px,2.4vw,34px)] leading-[1.1] tracking-[-.035em]">
          {title}
        </h1>
        <p className="mt-2 mb-0 text-[13px] text-app-muted">{description}</p>
      </div>
      {actions}
    </header>
  );
}
