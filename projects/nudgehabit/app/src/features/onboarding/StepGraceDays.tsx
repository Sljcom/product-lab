import { motion } from "framer-motion";

function StepGraceDays() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col items-center text-center px-6 py-8"
    >
      <div className="text-6xl mb-6">{"\u{1F319}"}</div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        Grace Days are your friend
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-sm">
        Having an off day? Mark it as a grace day. No penalty to your score.
      </p>
      <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 max-w-xs w-full">
        <p className="text-lg font-semibold text-indigo-700 dark:text-indigo-300 mb-2">
          4 grace days per month
        </p>
        <p className="text-sm text-indigo-600 dark:text-indigo-400">
          Use them guilt-free. Sick day? Rest day? Life happens.
          Grace days simply remove that day from your score calculation.
        </p>
      </div>
    </motion.div>
  );
}

export default StepGraceDays;
