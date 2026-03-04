import { Calendar, Share2, GitFork, Copy, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { generateDailyPalette, formatDateForDaily, getPastDailyDates } from "@/lib/daily";
import { nearestColorName } from "@/lib/color-names";
import { useGenerator } from "../generator/useGenerator";

function DailyPage() {
  const navigate = useNavigate();
  const loadColors = useGenerator((s) => s.loadColors);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  const dailyColors = generateDailyPalette(selectedDate);
  const pastDates = getPastDailyDates(7);

  const handleRemix = () => {
    loadColors(dailyColors);
    navigate("/generate");
  };

  const handleShare = async () => {
    const text = `Today's ColorCraft palette: ${dailyColors.map((c) => c.toUpperCase()).join(", ")}`;
    if (navigator.share) {
      await navigator.share({ title: "ColorCraft Daily Palette", text });
    } else {
      await navigator.clipboard.writeText(text);
    }
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const copyHex = async (hex: string) => {
    await navigator.clipboard.writeText(hex.toUpperCase());
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mb-6 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-medium text-text-secondary">
          <Calendar className="h-4 w-4" strokeWidth={1.5} />
          Daily Palette
        </div>
        <h1 className="text-3xl font-bold text-text-primary">
          {formatDateForDaily(selectedDate)}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          A fresh palette every day for inspiration
        </p>
      </div>

      <div className="mb-6 flex overflow-hidden rounded-2xl shadow-sm">
        {dailyColors.map((hex, i) => (
          <motion.button
            key={hex + i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => void copyHex(hex)}
            className="group relative flex h-48 flex-1 items-end justify-center pb-4 transition-all hover:flex-[1.5] sm:h-64"
            style={{ backgroundColor: hex }}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-sm font-medium text-white/90 drop-shadow">
                {hex.toUpperCase()}
              </span>
              <span className="text-xs capitalize text-white/70 drop-shadow">
                {nearestColorName(hex)}
              </span>
            </div>
            {copiedHex === hex && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Check className="h-6 w-6 text-white" strokeWidth={2} />
              </div>
            )}
            <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
              <Copy className="h-4 w-4 text-white/80" strokeWidth={1.5} />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mb-8 flex justify-center gap-3">
        <button
          onClick={() => void handleShare()}
          className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
        >
          {shared ? (
            <Check className="h-4 w-4 text-success" strokeWidth={1.5} />
          ) : (
            <Share2 className="h-4 w-4" strokeWidth={1.5} />
          )}
          {shared ? "Shared!" : "Share"}
        </button>
        <button
          onClick={handleRemix}
          className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          <GitFork className="h-4 w-4" strokeWidth={1.5} />
          Try in Generator
        </button>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-text-primary">
          Past Palettes
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {pastDates.slice(1).map((date) => {
            const colors = generateDailyPalette(date);
            const isSelected =
              date.toDateString() === selectedDate.toDateString();
            return (
              <button
                key={date.toISOString()}
                onClick={() => setSelectedDate(date)}
                className={`overflow-hidden rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  isSelected
                    ? "border-accent ring-1 ring-accent"
                    : "border-border"
                }`}
              >
                <div className="flex h-16">
                  {colors.map((hex, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div className="bg-surface px-3 py-2 text-left">
                  <p className="text-xs font-medium text-text-primary">
                    {date.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export default DailyPage;
