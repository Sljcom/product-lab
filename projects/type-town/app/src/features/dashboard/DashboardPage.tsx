import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Target, Clock, Trophy, BarChart2, ChevronRight } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";


function DashboardPage() {
  // Demo data — in production, this comes from Supabase
  const stats = {
    totalRaces: 0,
    bestWpm: 0,
    avgWpm: 0,
    avgAccuracy: 0,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-4xl px-4 py-8"
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-brand-text">
            Dashboard
          </h1>
          <p className="mt-1 text-brand-text-secondary">
            Track your typing progress
          </p>
        </div>
        <Link to="/race">
          <Button>
            <Zap className="size-4" />
            New Race
          </Button>
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Races", value: stats.totalRaces, icon: Trophy, color: "text-brand-accent" },
          { label: "Best WPM", value: stats.bestWpm, icon: Zap, color: "text-brand-warning" },
          { label: "Avg WPM", value: stats.avgWpm, icon: BarChart2, color: "text-brand-success" },
          { label: "Avg Accuracy", value: `${stats.avgAccuracy}%`, icon: Target, color: "text-brand-error" },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-2 text-brand-text-secondary">
              <stat.icon className={`size-4 ${stat.color}`} />
              <span className="text-sm">{stat.label}</span>
            </div>
            <div className="mt-2 font-heading text-3xl font-bold text-brand-text">
              {stat.value}
            </div>
          </Card>
        ))}
      </div>

      {/* WPM Trend */}
      <Card className="mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-brand-text">
            WPM Trend (30 days)
          </h2>
        </div>
        <div className="flex h-48 items-center justify-center text-brand-text-muted">
          <div className="text-center">
            <BarChart2 className="mx-auto mb-2 size-8 opacity-30" />
            <p>Race more to see your trend</p>
            <Link to="/race" className="mt-2 inline-block">
              <Button variant="ghost" size="sm">
                Start a race
                <ChevronRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Recent Races */}
      <Card className="mt-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-brand-text">
          Recent Races
        </h2>
        <div className="flex h-32 items-center justify-center text-brand-text-muted">
          <div className="text-center">
            <Clock className="mx-auto mb-2 size-8 opacity-30" />
            <p>No races yet. Start racing to see your history.</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default DashboardPage;
