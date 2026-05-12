export default function TimelinePanel({
  logs,
}: {
  logs: string[];
}) {
  return (
    <section className="h-[450px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6">

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Activity
        </h2>
        <span className="text-xs text-zinc-500">{logs.length} updates</span>
      </div>

      <div className="space-y-5 overflow-y-auto h-[350px] pr-2">

        {logs.length === 0 ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/20 px-6 text-center text-sm leading-6 text-zinc-500">
            Live research updates will appear here once a run starts.
          </div>
        ) : (
          logs.map((log, i) => (
            <div
              key={`${log}-${i}`}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="h-2.5 w-2.5 rounded-full bg-cyan-300" />

                <div className="w-px flex-1 timeline-line" />
              </div>

              <div>

                <p className="text-sm font-medium text-zinc-100">
                  {log}
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  Stream update
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
