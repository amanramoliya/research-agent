import { Clock3, FileText, Globe, ListChecks } from "lucide-react";

type ResearchPhase = "idle" | "collecting" | "distilling" | "composing" | "complete" | "error";

type ResearchMetrics = {
  sources: number;
  summaries: number;
  reportWords: number;
  startedAt: number | null;
  completedAt: number | null;
};

type CardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  tone: "cyan" | "emerald" | "amber" | "rose";
};

const phaseText: Record<ResearchPhase, string> = {
  idle: "Waiting",
  collecting: "Collecting",
  distilling: "Reviewing",
  composing: "Composing",
  complete: "Complete",
  error: "Interrupted",
};

export default function StatsCards({
  metrics,
  elapsedSeconds,
  phase,
}: {
  metrics: ResearchMetrics;
  elapsedSeconds: number;
  phase: ResearchPhase;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">

      <Card
        title="Sources"
        value={String(metrics.sources)}
        icon={<Globe />}
        tone="cyan"
      />

      <Card
        title="Notes"
        value={String(metrics.summaries)}
        icon={<ListChecks />}
        tone="emerald"
      />

      <Card
        title="Elapsed"
        value={formatElapsed(elapsedSeconds)}
        icon={<Clock3 />}
        tone="amber"
      />

      <Card
        title="Report"
        value={metrics.reportWords > 0 ? `${metrics.reportWords} words` : phaseText[phase]}
        icon={<FileText />}
        tone="rose"
      />
    </div>
  );
}

function Card({
  title,
  value,
  icon,
  tone,
}: CardProps) {
  const tones: Record<CardProps["tone"], string> = {
    cyan: "bg-cyan-300/12 text-cyan-200",
    emerald: "bg-emerald-300/12 text-emerald-200",
    amber: "bg-amber-300/12 text-amber-200",
    rose: "bg-rose-300/12 text-rose-200",
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">

      <div className="flex items-center justify-between gap-4">

        <div>

          <p className="text-sm text-zinc-500">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight">
            {value}
          </h3>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function formatElapsed(seconds: number) {
  if (seconds < 60) return `${seconds}s`;

  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;

  return `${minutes}m ${remainder}s`;
}
