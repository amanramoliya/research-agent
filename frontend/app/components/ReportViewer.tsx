import { Card } from "@/components/ui/card";

import ReactMarkdown from "react-markdown";

type Props = {
  report: string;
};

export default function ReportViewer({
  report,
}: Props) {
  return (
    <Card className="p-8 bg-zinc-900 border-zinc-800 min-h-[700px]">

      <h2 className="text-2xl font-bold mb-6">
        Final Research Report
      </h2>

      {report ? (
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown>
            {report}
          </ReactMarkdown>
        </div>
      ) : (
        <div className="text-zinc-500">
          Research report will appear here...
        </div>
      )}
    </Card>
  );
}