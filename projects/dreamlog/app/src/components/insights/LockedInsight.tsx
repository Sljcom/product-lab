import { Lock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

interface LockedInsightProps {
  count: number;
  className?: string;
}

export function LockedInsight({ count, className }: LockedInsightProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      <Card className={cn("relative overflow-hidden")}>
        {/* Blurred background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-4 -top-4 size-24 rounded-full bg-lavender/5 blur-2xl" />
          <div className="absolute -bottom-4 -right-4 size-20 rounded-full bg-teal/5 blur-2xl" />
          {/* Fake blurred "insight" lines */}
          <div className="absolute inset-x-5 top-20 space-y-2">
            <div className="h-3 w-3/4 rounded bg-dusk-light/60 blur-[2px]" />
            <div className="h-3 w-1/2 rounded bg-dusk-light/40 blur-[2px]" />
            <div className="h-3 w-2/3 rounded bg-dusk-light/30 blur-[2px]" />
          </div>
        </div>

        {/* Frosted overlay */}
        <div className="absolute inset-0 backdrop-blur-[1px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center space-y-4 py-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-lavender/10">
            <Lock className="size-6 text-lavender-light" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <h4 className="text-base font-bold text-moonlight">
                Unlock {count} {count === 1 ? "insight" : "insights"} with Pro
              </h4>
              <Badge variant="premium">PRO</Badge>
            </div>
            <p className="mx-auto max-w-xs text-sm leading-relaxed text-mist">
              Get deeper analysis of your sleep patterns, personalized
              recommendations, and trend tracking.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => navigate("/upgrade")}
          >
            Upgrade to Pro
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
