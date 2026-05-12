import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

type Props = {
  logs: string[];
};

export default function LiveTimeline({
  logs,
}: Props) {
  return (
    <Card className="p-5 bg-zinc-900 border-zinc-800 h-[400px]">
      <div className="mb-4">
        <h2 className="font-semibold text-lg">
          Live Progress
        </h2>
      </div>

      <ScrollArea className="h-[320px] pr-4">
        <div className="space-y-3">

          {logs.map((log, index) => (
            <div
              key={index}
              className="border-l border-zinc-700 pl-4 text-sm text-zinc-300"
            >
              {log}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}