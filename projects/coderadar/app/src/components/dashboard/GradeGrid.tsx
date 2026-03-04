"use client";

import { motion } from "framer-motion";
import GradeCard from "@/components/dashboard/GradeCard";
import type { CategoryScore } from "@/types/scan";

interface GradeGridProps {
  categories: CategoryScore[];
  repoId: string;
}

function GradeGrid({ categories, repoId }: GradeGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {categories.map((cat, i) => (
        <motion.div
          key={cat.category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.3, ease: "easeOut" }}
        >
          <GradeCard
            category={cat.category}
            grade={cat.grade}
            score={cat.score}
            previousScore={cat.previousScore}
            findingCount={cat.findings.length}
            repoId={repoId}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default GradeGrid;
