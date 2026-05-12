"use client";

import {
    Clock3,
    FileText,
    Plus,
    Settings,
    Sparkles,
} from "lucide-react";

type ActiveView = "research" | "history" | "reports" | "settings";

type SidebarProps = {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onNewResearch: () => void;
  historyCount: number;
};

export default function Sidebar({
  activeView,
  setActiveView,
  onNewResearch,
  historyCount,
}: SidebarProps) {
  return (
    <aside className="hidden min-h-screen w-72 flex-col justify-between border-r border-white/10 bg-black/25 p-6 backdrop-blur-xl lg:flex">

      <div>

        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300 text-sm font-black text-zinc-950">
            RA
          </div>

          <div>
            <h1 className="text-lg font-semibold">
              Research Agent
            </h1>

            <p className="text-sm text-zinc-500">
              Focused research workspace
            </p>
          </div>
        </div>

        <button
          onClick={onNewResearch}
          className="mb-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white text-sm font-medium text-zinc-950 transition hover:bg-cyan-100"
        >
          <Plus size={16} />
          New Research
        </button>

        <div className="space-y-2">
          <SidebarItem
            icon={<Sparkles size={18} />}
            label="Workspace"
            active={activeView === "research"}
            onClick={() => setActiveView("research")}
          />

          <SidebarItem
            icon={<Clock3 size={18} />}
            label="History"
            count={historyCount}
            active={activeView === "history"}
            onClick={() => setActiveView("history")}
          />

          <SidebarItem
            icon={<FileText size={18} />}
            label="Reports"
            active={activeView === "reports"}
            onClick={() => setActiveView("reports")}
          />

          <SidebarItem
            icon={<Settings size={18} />}
            label="Settings"
            active={activeView === "settings"}
            onClick={() => setActiveView("settings")}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/80">
          Live pipeline
        </p>

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Search, synthesis, and report generation stream into a single readable workspace.
        </p>
      </div>
    </aside>
  );
}

function SidebarItem({
  icon,
  label,
  active,
  count,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  count?: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition-all ${
        active
          ? "border border-cyan-300/30 bg-cyan-300/10 text-cyan-50"
          : "text-zinc-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <span className="flex items-center gap-3">
        {icon}

        <span>{label}</span>
      </span>

      {typeof count === "number" && count > 0 ? (
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-300">
          {count}
        </span>
      ) : null}
    </button>
  );
}
