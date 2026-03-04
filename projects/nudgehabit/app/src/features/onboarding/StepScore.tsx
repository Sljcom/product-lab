import { motion } from "framer-motion";

function StepScore() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col items-center text-center px-6 py-8"
    >
      <div className="text-6xl mb-6">{"\u{1F4CA}"}</div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        Meet your Consistency Score
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-sm">
        Your score shows the percentage of planned days you completed over the last 30 days.
      </p>
      <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 max-w-xs w-full">
        <div className="text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
          73%
        </div>
        <p className="text-sm text-green-700 dark:text-green-300">
          Miss a day? Your score dips slightly.
          <br />
          <strong>It never resets to zero.</strong>
        </p>
      </div>
    </motion.div>
  );
}

export default StepScore;
