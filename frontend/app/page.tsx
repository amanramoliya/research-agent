"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import AgentPanel from "./components/AgentPanel";
import ReportPanel from "./components/ReportPanel";
import SearchBar from "./components/SearchBar";
import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import TimelinePanel from "./components/TimelinePanel";
import TopHeader from "./components/TopHeader";

type AgentName = "search_agent" | "summary_agent" | "synthesis_agent";
type ResearchPhase = "idle" | "collecting" | "distilling" | "composing" | "complete" | "error";
type ActiveView = "research" | "history" | "reports" | "settings";

type ResearchMetrics = {
  sources: number;
  summaries: number;
  reportWords: number;
  startedAt: number | null;
  completedAt: number | null;
};

type HistoryItem = {
  id: string;
  topic: string;
  completedAt: string;
  sourceCount: number;
  wordCount: number;
  report: string;
};

const phaseByAgent: Record<AgentName, ResearchPhase> = {
  search_agent: "collecting",
  summary_agent: "distilling",
  synthesis_agent: "composing",
};

export default function Home() {
  const [topic, setTopic] = useState("");
  const [logs, setLogs] = useState<string[]>([]);
  const [report, setReport] = useState("");
  const [loading, setLoading] = useState(false);
  const [phase, setPhase] = useState<ResearchPhase>("idle");
  const [activeView, setActiveView] = useState<ActiveView>("research");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [metrics, setMetrics] = useState<ResearchMetrics>({
    sources: 0,
    summaries: 0,
    reportWords: 0,
    startedAt: null,
    completedAt: null,
  });
  const [now, setNow] = useState(() => Date.now());
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    if (!loading) return;

    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [loading]);

  useEffect(() => {
    return () => eventSourceRef.current?.close();
  }, []);

  const elapsedSeconds = useMemo(() => {
    if (!metrics.startedAt) return 0;

    const endTime = metrics.completedAt ?? now;
    return Math.max(0, Math.round((endTime - metrics.startedAt) / 1000));
  }, [metrics.completedAt, metrics.startedAt, now]);

  const startResearch = () => {
    const normalizedTopic = topic.trim();

    if (!normalizedTopic || loading) return;

    eventSourceRef.current?.close();

    setLogs([]);
    setReport("");
    setLoading(true);
    setPhase("collecting");
    setActiveView("research");
    setNow(Date.now());
    setMetrics({
      sources: 0,
      summaries: 0,
      reportWords: 0,
      startedAt: Date.now(),
      completedAt: null,
    });

    const eventSource = new EventSource(
      `http://127.0.0.1:8000/research/stream?topic=${encodeURIComponent(
        normalizedTopic
      )}`
    );

    eventSourceRef.current = eventSource;

    eventSource.onmessage = (event) => {
      const parsed = JSON.parse(event.data);

      if (parsed.type === "final_report") {
        const finalReport = parsed.content ?? "";
        const wordCount = finalReport.trim()
          ? finalReport.trim().split(/\s+/).length
          : 0;

        setReport(finalReport);
        setLoading(false);
        setPhase("complete");
        setMetrics((prev) => {
          const next = {
            ...prev,
            reportWords: wordCount,
            completedAt: Date.now(),
          };

          setHistory((items) => [
            {
              id: crypto.randomUUID(),
              topic: normalizedTopic,
              completedAt: new Date().toLocaleString(),
              sourceCount: next.sources,
              wordCount,
              report: finalReport,
            },
            ...items,
          ].slice(0, 6));

          return next;
        });

        eventSource.close();
        eventSourceRef.current = null;

        return;
      }

      const agent = parsed.agent as AgentName;
      const progressLogs = parsed.data?.progress_logs || [];
      const searchResults = parsed.data?.search_results || [];
      const summaries = parsed.data?.summaries || [];

      if (agent in phaseByAgent) {
        setPhase(phaseByAgent[agent]);
      }

      setMetrics((prev) => ({
        ...prev,
        sources: searchResults.length || prev.sources,
        summaries: summaries.length || prev.summaries,
      }));

      if (progressLogs.length > 0) {
        setLogs((prev) => [
          ...prev,
          ...progressLogs,
        ]);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      eventSourceRef.current = null;
      setLoading(false);
      setPhase("error");
    };
  };

  const resetWorkspace = () => {
    eventSourceRef.current?.close();
    eventSourceRef.current = null;

    setTopic("");
    setLogs([]);
    setReport("");
    setLoading(false);
    setPhase("idle");
    setMetrics({
      sources: 0,
      summaries: 0,
      reportWords: 0,
      startedAt: null,
      completedAt: null,
    });
    setActiveView("research");
  };

  const openHistoryReport = (item: HistoryItem) => {
    setTopic(item.topic);
    setReport(item.report);
    setMetrics({
      sources: item.sourceCount,
      summaries: item.sourceCount,
      reportWords: item.wordCount,
      startedAt: null,
      completedAt: null,
    });
    setPhase("complete");
    setActiveView("reports");
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#08090c_0%,#101318_48%,#11100d_100%)] text-white">
      <div className="flex">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          onNewResearch={resetWorkspace}
          historyCount={history.length}
        />

        <div className="flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <TopHeader
            phase={phase}
            loading={loading}
          />

          <div className="mt-8">
            <SearchBar
              topic={topic}
              setTopic={setTopic}
              startResearch={startResearch}
              loading={loading}
            />
          </div>

          <div className="mt-8">
            <StatsCards
              metrics={metrics}
              elapsedSeconds={elapsedSeconds}
              phase={phase}
            />
          </div>

          {activeView === "research" && (
            <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[380px_1fr]">
              <div className="space-y-6">
                <AgentPanel
                  phase={phase}
                  loading={loading}
                  latestLog={logs.at(-1)}
                />

                <TimelinePanel logs={logs} />
              </div>

              <ReportPanel
                report={report}
                topic={topic}
              />
            </div>
          )}

          {activeView === "history" && (
            <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold">Research History</h2>
                  <p className="mt-2 text-sm text-zinc-400">
                    Completed sessions from this workspace session.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {history.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-white/10 bg-black/20 p-8 text-center text-zinc-400">
                    Finished research sessions will appear here.
                  </div>
                ) : (
                  history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => openHistoryReport(item)}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left transition hover:border-cyan-300/40 hover:bg-white/[0.07]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-medium text-white">{item.topic}</h3>
                        <span className="text-xs text-zinc-500">{item.completedAt}</span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-400">
                        {item.sourceCount} sources reviewed · {item.wordCount} words
                      </p>
                    </button>
                  ))
                )}
              </div>
            </section>
          )}

          {activeView === "reports" && (
            <div className="mt-8">
              <ReportPanel
                report={report}
                topic={topic}
              />
            </div>
          )}

          {activeView === "settings" && (
            <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="text-2xl font-semibold">Workspace Settings</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-zinc-500">Stream endpoint</p>
                  <p className="mt-2 font-mono text-sm text-zinc-200">
                    http://127.0.0.1:8000/research/stream
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-zinc-500">Session memory</p>
                  <p className="mt-2 text-sm text-zinc-200">
                    Keeps the latest {history.length} completed report{history.length === 1 ? "" : "s"} in this browser session.
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
