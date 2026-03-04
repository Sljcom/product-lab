import { motion } from "framer-motion";

function StepGarden() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col items-center text-center px-6 py-8"
    >
      <div className="text-6xl mb-6">{"\u{1F33A}"}</div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        Watch your garden grow
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-sm">
        Every completed habit grows a plant in your garden. The more consistent you are, the more it blooms.
      </p>
      <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 max-w-xs w-full">
        <div className="flex justify-center gap-4 text-3xl mb-3">
          <span>{"\u{1FAB4}"}</span>
          <span>{"\u{1F33F}"}</span>
          <span>{"\u{1F33B}"}</span>
          <span>{"\u{1F332}"}</span>
          <span>{"\u{1F338}"}</span>
        </div>
        <p className="text-sm text-green-700 dark:text-green-300">
          Plants grow with your progress. <strong>Nothing dies.</strong>
          <br />
          No punishment — just gentle growth.
        </p>
      </div>
    </motion.div>
  );
}

export default StepGarden;
