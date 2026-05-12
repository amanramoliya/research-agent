type ResearchPhase = "idle" | "collecting" | "distilling" | "composing" | "complete" | "error";

const phaseLabel: Record<ResearchPhase, string> = {
  idle: "Ready",
  collecting: "Gathering sources",
  distilling: "Distilling evidence",
  composing: "Writing report",
  complete: "Report ready",
  error: "Needs attention",
};

export default function TopHeader({
  phase,
  loading,
}: {
  phase: ResearchPhase;
  loading: boolean;
}) {
  return (
    <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-cyan-200/80">
          Research console
        </p>

        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Turn a question into a clean research brief.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
          Stream sources, notes, and synthesis into one focused workspace without exposing the internal agent plumbing.
        </p>
      </div>

      <div className="flex w-fit items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
        <span className={`h-2.5 w-2.5 rounded-full ${loading ? "animate-pulse bg-amber-300" : phase === "error" ? "bg-red-400" : "bg-emerald-300"}`} />
        <span className="text-sm text-zinc-300">{phaseLabel[phase]}</span>
      </div>
    </div>
  );
}
