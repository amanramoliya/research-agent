"use client";

import { Check, ClipboardList, FilePenLine, Search } from "lucide-react";

type ResearchPhase = "idle" | "collecting" | "distilling" | "composing" | "complete" | "error";

type Step = {
  id: Exclude<ResearchPhase, "idle" | "error">;
  title: string;
  detail: string;
  icon: React.ReactNode;
};

const steps: Step[] = [
  {
    id: "collecting",
    title: "Gather",
    detail: "Find relevant sources",
    icon: <Search className="size-4" />,
  },
  {
    id: "distilling",
    title: "Review",
    detail: "Extract useful evidence",
    icon: <ClipboardList className="size-4" />,
  },
  {
    id: "composing",
    title: "Write",
    detail: "Shape the final brief",
    icon: <FilePenLine className="size-4" />,
  },
  {
    id: "complete",
    title: "Ready",
    detail: "Report is available",
    icon: <Check className="size-4" />,
  },
];

const stepIndex: Record<ResearchPhase, number> = {
  idle: -1,
  collecting: 0,
  distilling: 1,
  composing: 2,
  complete: 3,
  error: -1,
};

const phaseCopy: Record<ResearchPhase, string> = {
  idle: "Choose a question to start a new research run.",
  collecting: "Building a source set for the topic.",
  distilling: "Reading source material and extracting useful notes.",
  composing: "Turning the evidence into a structured report.",
  complete: "The report is ready for review.",
  error: "The stream stopped before the report was completed.",
};

export default function AgentPanel({
  phase,
  loading,
  latestLog,
}: {
  phase: ResearchPhase;
  loading: boolean;
  latestLog?: string;
}) {
  const currentIndex = stepIndex[phase];
  const progress = currentIndex < 0 ? 0 : ((currentIndex + 1) / steps.length) * 100;

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-200/80">
            Research flow
          </p>
          <h2 className="mt-2 text-xl font-semibold">Brief progress</h2>
        </div>

        {loading ? (
          <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs text-amber-100">
            Live
          </span>
        ) : null}
      </div>

      <p className="mt-4 min-h-12 text-sm leading-6 text-zinc-400">
        {latestLog ?? phaseCopy[phase]}
      </p>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-cyan-300 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-6 space-y-3">
        {steps.map((step, index) => {
          const isDone = currentIndex > index || phase === "complete";
          const isActive = currentIndex === index && phase !== "complete";

          return (
            <div
              key={step.id}
              className={`flex items-center gap-3 rounded-xl border px-3 py-3 transition ${
                isActive
                  ? "border-cyan-300/30 bg-cyan-300/10"
                  : isDone
                    ? "border-emerald-300/20 bg-emerald-300/5"
                    : "border-white/10 bg-black/20"
              }`}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isDone
                  ? "bg-emerald-300 text-zinc-950"
                  : isActive
                    ? "bg-cyan-300 text-zinc-950"
                    : "bg-white/10 text-zinc-500"
              }`}>
                {isDone ? <Check className="size-4" /> : step.icon}
              </div>

              <div>
                <p className="text-sm font-medium text-white">{step.title}</p>
                <p className="text-xs text-zinc-500">{step.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
