import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { RecapGenerationParams } from "@/types/generation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface RecapFormProps {
  onGenerate: (params: RecapGenerationParams) => void;
  isGenerating: boolean;
}

export function RecapForm({ onGenerate, isGenerating }: RecapFormProps) {
  const [sessionNumber, setSessionNumber] = useState("");
  const [rawNotes, setRawNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params: RecapGenerationParams = {
      sessionNumber: parseInt(sessionNumber, 10),
      rawNotes: rawNotes.trim(),
    };
    onGenerate(params);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Session Number"
        type="number"
        min={1}
        placeholder="e.g. 12"
        value={sessionNumber}
        onChange={(e) => setSessionNumber(e.target.value)}
        required
        disabled={isGenerating}
      />

      <Textarea
        label="Session Notes"
        placeholder="Enter your session notes -- bullet points, key events, anything you remember. The messier the better; the AI will organize it into a narrative."
        value={rawNotes}
        onChange={(e) => setRawNotes(e.target.value)}
        rows={8}
        required
        maxLength={5000}
        helperText="Paste your raw notes, bullet points, or stream-of-consciousness recap."
        disabled={isGenerating}
      />

      <Button
        type="submit"
        size="lg"
        loading={isGenerating}
        className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800"
      >
        <Sparkles className="size-4" />
        Generate Recap
      </Button>
    </form>
  );
}
