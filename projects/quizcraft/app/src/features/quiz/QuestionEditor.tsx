import { useForm } from "react-hook-form";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import type { QuestionFormData } from "@/types/quiz";

interface QuestionEditorProps {
  defaultValues?: Partial<QuestionFormData>;
  onSave: (data: QuestionFormData) => void;
  onCancel: () => void;
  saving?: boolean;
}

function QuestionEditor({ defaultValues, onSave, onCancel, saving }: QuestionEditorProps) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<QuestionFormData>({
    defaultValues: {
      question_text: "",
      options: ["", "", "", ""],
      correct_index: 0,
      difficulty: "medium",
      time_limit: 20,
      ...defaultValues,
    },
  });

  const correctIndex = watch("correct_index");
  const optionLabels = ["A", "B", "C", "D"] as const;

  return (
    <form onSubmit={handleSubmit(onSave)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-gray-700">Question</label>
        <textarea
          className="rounded-xl border border-gray-300 px-4 py-2.5 text-base focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
          rows={2}
          placeholder="Enter your question..."
          {...register("question_text", { required: "Question is required" })}
        />
        {errors.question_text && (
          <p className="text-sm text-red-600">{errors.question_text.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">
          Answer Options (click to mark correct)
        </label>
        {optionLabels.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setValue("correct_index", i)}
              className={clsx(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors",
                correctIndex === i
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              )}
            >
              {label}
            </button>
            <input
              className={clsx(
                "flex-1 rounded-xl border px-4 py-2 text-base focus:outline-none focus:ring-2",
                correctIndex === i
                  ? "border-green-300 focus:border-green-500 focus:ring-green-200"
                  : "border-gray-300 focus:border-violet-500 focus:ring-violet-200"
              )}
              placeholder={`Option ${label}`}
              {...register(`options.${i}` as const, {
                required: `Option ${label} is required`,
              })}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Difficulty</label>
          <select
            className="rounded-xl border border-gray-300 px-4 py-2.5"
            {...register("difficulty")}
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Time Limit (sec)</label>
          <select
            className="rounded-xl border border-gray-300 px-4 py-2.5"
            {...register("time_limit", { valueAsNumber: true })}
          >
            <option value={10}>10s</option>
            <option value={15}>15s</option>
            <option value={20}>20s</option>
            <option value={30}>30s</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          Save Question
        </Button>
      </div>
    </form>
  );
}

export default QuestionEditor;
