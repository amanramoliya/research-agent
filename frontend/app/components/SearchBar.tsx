"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Search } from "lucide-react";

type Props = {
  topic: string;
  setTopic: (v: string) => void;
  startResearch: () => void;
  loading: boolean;
};

export default function SearchBar({
  topic,
  setTopic,
  startResearch,
  loading,
}: Props) {
  const canStart = topic.trim().length > 0 && !loading;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/20">
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-zinc-500" />
          <Input
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter" && canStart) {
                startResearch();
              }
            }}
            placeholder="Ask a research question..."
            className="h-14 rounded-xl border-white/10 bg-black/25 pl-12 text-base text-white placeholder:text-zinc-500"
          />
        </div>

        <Button
          onClick={startResearch}
          disabled={!canStart}
          className="h-14 rounded-xl bg-cyan-300 px-6 text-sm font-semibold text-zinc-950 hover:bg-cyan-200"
        >
          {loading
            ? "Researching"
            : "Start"}
          <ArrowRight className="size-4" />
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {[
          "AI search trends in healthcare",
          "Battery recycling market outlook",
          "Open-source observability tools",
        ].map((example) => (
          <button
            key={example}
            onClick={() => setTopic(example)}
            disabled={loading}
            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400 transition hover:border-cyan-300/40 hover:text-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
