import { useState } from "react";
import { motion } from "framer-motion";
import { Shuffle, PenLine } from "lucide-react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Input from "@/components/Input";
import { getRandomPrompts } from "@/lib/prompts";
import { useGameStore } from "@/store/gameStore";
import type { StoryPrompt } from "@/types/game";

interface PromptSelectionProps {
  onSelect: (prompt: StoryPrompt) => void;
}

function PromptSelection({ onSelect }: PromptSelectionProps) {
  const isAuthor = useGameStore((s) => s.isAuthor);
  const getAuthor = useGameStore((s) => s.getAuthor);
  const author = getAuthor();

  const [prompts, setPrompts] = useState(() => getRandomPrompts(6));
  const [showCustom, setShowCustom] = useState(false);
  const [customText, setCustomText] = useState("");

  const shufflePrompts = () => {
    setPrompts(getRandomPrompts(6));
  };

  const handleCustomSubmit = () => {
    if (!customText.trim()) return;
    const custom: StoryPrompt = {
      id: `custom-${Date.now()}`,
      text: customText.trim(),
      category: "everyday",
    };
    onSelect(custom);
  };

  if (!isAuthor()) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center gap-4 py-16 text-center px-4"
      >
        <div className="rounded-full bg-violet-500/10 p-4">
          <PenLine className="size-8 text-violet-400" />
        </div>
        <h2 className="font-heading text-2xl font-bold">
          {author?.name ?? "The Author"} is picking a story...
        </h2>
        <p className="text-lavender">Sit tight. Your moment to twist is coming.</p>
        <div className="flex gap-2 mt-2">
          <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-lg space-y-4 px-4 py-6"
    >
      <div className="text-center space-y-1">
        <h2 className="font-heading text-2xl font-bold text-violet-400">You're the Author!</h2>
        <p className="text-sm text-lavender">Pick a story setup for everyone to twist</p>
      </div>

      {!showCustom ? (
        <>
          <div className="space-y-3">
            {prompts.map((prompt) => (
              <Card
                key={prompt.id}
                hover
                className="p-4"
                onClick={() => onSelect(prompt)}
              >
                <p className="text-sm leading-relaxed">{prompt.text}</p>
              </Card>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="flex-1" onClick={shufflePrompts}>
              <Shuffle className="size-4" />
              Shuffle
            </Button>
            <Button variant="ghost" className="flex-1" onClick={() => setShowCustom(true)}>
              <PenLine className="size-4" />
              Write My Own
            </Button>
          </div>
        </>
      ) : (
        <Card className="p-5 space-y-4">
          <Input
            label="Your Custom Story Setup"
            placeholder="You're at the grocery store and suddenly..."
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            maxLength={500}
          />
          <p className="text-xs text-lavender text-right">{customText.length}/500</p>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setShowCustom(false)}>
              Back
            </Button>
            <Button className="flex-1" onClick={handleCustomSubmit} disabled={!customText.trim()}>
              Use This Prompt
            </Button>
          </div>
        </Card>
      )}
    </motion.div>
  );
}

export default PromptSelection;
