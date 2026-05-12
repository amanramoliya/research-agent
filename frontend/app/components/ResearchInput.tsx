import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  topic: string;
  setTopic: (value: string) => void;
  startResearch: () => void;
  loading: boolean;
};

export default function ResearchInput({
  topic,
  setTopic,
  startResearch,
  loading,
}: Props) {
  return (
    <div className="flex gap-4">
      <Input
        placeholder="Enter research topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="h-12 bg-zinc-900 border-zinc-800"
      />

      <Button
        onClick={startResearch}
        disabled={loading}
        className="h-12 px-6"
      >
        {loading
          ? "Researching..."
          : "Start Research"}
      </Button>
    </div>
  );
}