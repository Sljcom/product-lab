import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { QUESTION_COUNTS, DEFAULT_QUESTION_COUNT, DIFFICULTIES } from "@/lib/constants";
import type { QuizGenerateInput } from "@/lib/schemas";

interface AIGenerateFormProps {
  onGenerate: (topic: string, count: number, difficulty: string) => void;
  loading: boolean;
}

function AIGenerateForm({ onGenerate, loading }: AIGenerateFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<QuizGenerateInput>({
    defaultValues: {
      topic: "",
      count: DEFAULT_QUESTION_COUNT,
      difficulty: "medium",
    },
  });

  function onSubmit(data: QuizGenerateInput) {
    onGenerate(data.topic, data.count, data.difficulty);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Topic"
        placeholder='e.g. "90s movies", "World War 2", "JavaScript basics"'
        error={errors.topic?.message}
        {...register("topic", { required: "Topic is required" })}
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Questions</label>
          <select
            className="rounded-xl border border-gray-300 px-4 py-2.5 text-base focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
            {...register("count", { valueAsNumber: true })}
          >
            {QUESTION_COUNTS.map((n) => (
              <option key={n} value={n}>
                {n} questions
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-700">Difficulty</label>
          <select
            className="rounded-xl border border-gray-300 px-4 py-2.5 text-base focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
            {...register("difficulty")}
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" loading={loading} className="mt-2">
        Generate Quiz
      </Button>
    </form>
  );
}

export default AIGenerateForm;
