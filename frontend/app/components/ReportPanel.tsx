"use client";

import { Button } from "@/components/ui/button";
import { Clipboard, Download, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function ReportPanel({
  report,
  topic,
}: {
  report: string;
  topic: string;
}) {
  const hasReport = report.trim().length > 0;

  const copyReport = async () => {
    if (!hasReport) return;

    await navigator.clipboard.writeText(report);
  };

  const downloadReport = () => {
    if (!hasReport) return;

    const blob = new Blob([report], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${slugify(topic || "research-report")}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="min-h-[700px] rounded-2xl border border-white/10 bg-zinc-950/45 p-6 shadow-2xl shadow-black/20 sm:p-8">

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-300/12 text-emerald-200">
            <FileText className="size-5" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold">
              Research Report
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {topic.trim() ? topic : "No topic selected"}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={copyReport}
            disabled={!hasReport}
            className="h-10 rounded-xl border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/10"
          >
            <Clipboard className="size-4" />
            Copy
          </Button>

          <Button
            type="button"
            onClick={downloadReport}
            disabled={!hasReport}
            className="h-10 rounded-xl bg-white text-zinc-950 hover:bg-cyan-100"
          >
            <Download className="size-4" />
            Download
          </Button>
        </div>
      </div>

      {hasReport ? (
        <div className="prose prose-invert max-w-none prose-headings:tracking-tight prose-a:text-cyan-200">
          <ReactMarkdown>
            {report}
          </ReactMarkdown>
        </div>
      ) : (
        <div className="flex h-[500px] items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 px-6 text-center">
          <div>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-zinc-500">
              <FileText className="size-5" />
            </div>
            <p className="mt-4 text-lg font-medium text-zinc-300">
              Your report will appear here
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-zinc-500">
              Start a research run to stream source notes and generate a polished markdown brief.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}
