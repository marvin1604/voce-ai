"use client";

import {
  Bell,
  CircleUserRound,
  FileUp,
  LayoutDashboard,
  Lightbulb,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Search,
  Settings,
  Sparkles,
  Tags,
  X,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import type { DashboardPage } from "@/lib/reviews";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, page: "overview" as const },
  { label: "Recensioni", icon: MessageSquareText, page: "reviews" as const },
  { label: "Argomenti", icon: Tags, page: "topics" as const },
  { label: "Insights", icon: Lightbulb, page: "insights" as const, badge: "3" },
  { label: "Importazioni", icon: FileUp, page: "imports" as const },
];

type DashboardShellProps = {
  activePage: DashboardPage;
  children: ReactNode;
  onNavigate: (page: DashboardPage) => void;
};

export function DashboardShell({
  activePage,
  children,
  onNavigate,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = (page: DashboardPage) => {
    onNavigate(page);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen">
      <button
        className="fixed top-[19px] left-[18px] z-[22] hidden size-[38px] place-items-center rounded-[9px] border border-app-border bg-white text-brand-dark max-[780px]:grid"
        aria-label="Apri navigazione"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={22} />
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-[250px] flex-col bg-[radial-gradient(circle_at_15%_0%,rgba(43,124,184,.45),transparent_28%),linear-gradient(180deg,var(--navy),var(--navy-deep))] text-white shadow-[10px_0_30px_rgba(8,32,51,.08)] transition-transform duration-200 max-[780px]:w-[270px] ${
          sidebarOpen ? "max-[780px]:translate-x-0" : "max-[780px]:-translate-x-[105%]"
        }`}
      >
        <div className="flex h-[76px] items-center gap-[11px] border-b border-white/10 px-[22px]">
          <div className="grid size-[38px] place-items-center rounded-[11px] border border-white/20 bg-white/10">
            <Sparkles size={20} strokeWidth={2.4} />
          </div>
          <div>
            <strong className="block text-lg tracking-[-.02em]">Voce AI</strong>
            <span className="mt-0.5 block text-[10px] tracking-[.04em] text-[#a8c1d5]">
              Customer intelligence
            </span>
          </div>
          <button
            className="ml-auto hidden border-0 bg-transparent text-white max-[780px]:grid"
            aria-label="Chiudi navigazione"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="px-[13px] py-[23px]">
          <p className="mx-[10px] mt-0 mb-[9px] text-[10px] font-bold tracking-[.1em] text-[#829fb5] uppercase">
            Workspace
          </p>
          {navItems.map(({ label, icon: Icon, page, badge }) => (
            <button
              className={`mb-1 flex w-full items-center gap-3 rounded-lg border-0 px-[13px] py-[11px] text-left text-[13px] transition-colors duration-150 ${
                page === activePage
                  ? "bg-white/15 text-white shadow-[inset_3px_0_#65b4f0]"
                  : "bg-transparent text-[#bcd0df] hover:bg-white/10 hover:text-white"
              }`}
              key={label}
              onClick={() => navigate(page)}
            >
              <Icon size={19} />
              <span className="flex-1">{label}</span>
              {badge && (
                <b className="grid h-[21px] min-w-[21px] place-items-center rounded-[7px] bg-[#d75a5a] text-[10px] text-white">
                  {badge}
                </b>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/10 p-[13px]">
          <button className="mb-1 flex w-full items-center gap-3 rounded-lg border-0 bg-transparent px-[13px] py-[11px] text-left text-[13px] text-[#bcd0df] transition-colors duration-150 hover:bg-white/10 hover:text-white">
            <Settings size={19} />
            <span className="flex-1">Impostazioni</span>
          </button>
          <div className="mt-[10px] flex items-center gap-[9px] rounded-[9px] bg-white/10 px-[10px] py-3">
            <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#d8e8f3] text-[10px] font-extrabold text-brand-dark">
              PA
            </div>
            <div className="min-w-0 flex-1">
              <strong className="block overflow-hidden text-[11px] text-ellipsis whitespace-nowrap">
                Pasticceria Aurora
              </strong>
              <span className="mt-[3px] block text-[9px] text-[#8faabd]">
                Demo workspace
              </span>
            </div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="fixed inset-0 z-25 border-0 bg-[rgba(10,31,47,.42)]"
          aria-label="Chiudi navigazione"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="ml-[250px] min-h-screen max-[780px]:ml-0">
        <header className="flex h-[76px] items-center justify-between border-b border-app-border bg-white/90 px-[34px] backdrop-blur-[10px] max-[780px]:pr-[18px] max-[780px]:pl-[70px]">
          <div className="flex w-[min(430px,48vw)] items-center gap-[10px] text-xs text-[#8a98a6] max-[780px]:w-auto">
            <Search size={18} />
            <span className="max-[780px]:hidden">
              Cerca recensioni, argomenti o insights...
            </span>
            <kbd className="ml-auto rounded-[5px] border border-app-border bg-[#f8fafb] px-[7px] py-1 font-sans text-[10px] text-[#7a8793] max-[780px]:hidden">
              ⌘ K
            </kbd>
          </div>
          <div className="flex items-center gap-[14px]">
            <button
              className="relative grid size-[38px] place-items-center rounded-[9px] border border-app-border bg-white text-[#526372]"
              aria-label="Notifiche"
            >
              <Bell size={20} />
              <i className="absolute top-[7px] right-2 size-1.5 rounded-full border border-white bg-danger" />
            </button>
            <div className="grid size-[38px] place-items-center rounded-[10px] bg-[#e5edf3] text-brand-dark">
              <CircleUserRound size={22} />
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
