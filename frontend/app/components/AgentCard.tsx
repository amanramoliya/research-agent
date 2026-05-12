import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type Props = {
  title: string;
  status: string;
};

export default function AgentCard({
  title,
  status,
}: Props) {

  const getBadge = () => {
    if (status === "running") {
      return (
        <Badge>
          Running
        </Badge>
      );
    }

    if (status === "completed") {
      return (
        <Badge variant="secondary">
          Completed
        </Badge>
      );
    }

    return (
      <Badge variant="outline">
        Idle
      </Badge>
    );
  };

  return (
    <Card className="p-5 bg-zinc-900 border-zinc-800">
      <div className="flex items-center justify-between">

        <div>
          <h3 className="font-semibold text-lg">
            {title}
          </h3>
        </div>

        {getBadge()}
      </div>
    </Card>
  );
}