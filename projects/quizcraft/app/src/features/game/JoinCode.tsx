import { useState } from "react";
import Button from "@/components/ui/Button";

interface JoinCodeProps {
  code: string;
  gameUrl: string;
}

function JoinCode({ code, gameUrl }: JoinCodeProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(gameUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm font-medium text-gray-500">Join Code</p>
      <div className="flex items-center gap-2 rounded-2xl bg-violet-50 px-8 py-4">
        <span className="font-mono text-5xl font-bold tracking-widest text-violet-700">
          {code}
        </span>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={copyLink}>
          {copied ? "Copied!" : "Copy Link"}
        </Button>
      </div>
      <p className="text-center text-sm text-gray-400">
        Share this code or link with players to join
      </p>
    </div>
  );
}

export default JoinCode;
