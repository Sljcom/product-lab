import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import type { Question } from "@/types/database";

interface QuestionListProps {
  questions: Question[];
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
}

function QuestionList({ questions, onEdit, onDelete }: QuestionListProps) {
  const optionLabels = ["A", "B", "C", "D"] as const;

  if (questions.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400">
        No questions yet. Generate with AI or add manually.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {questions.map((q, idx) => (
        <div
          key={q.id}
          className="rounded-xl border border-gray-200 bg-white p-4"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-400">#{idx + 1}</span>
              <p className="font-medium text-gray-900">{q.question_text}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Badge
                label={q.difficulty}
                color={q.difficulty === "easy" ? "green" : q.difficulty === "hard" ? "red" : "yellow"}
              />
            </div>
          </div>
          <div className="mb-3 grid grid-cols-2 gap-2">
            {q.options.map((opt, i) => (
              <div
                key={i}
                className={clsx(
                  "rounded-lg px-3 py-1.5 text-sm",
                  i === q.correct_index
                    ? "bg-green-50 font-medium text-green-700"
                    : "bg-gray-50 text-gray-600"
                )}
              >
                <span className="font-semibold">{optionLabels[i]}.</span> {opt}
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => onEdit(q)}
              className="text-sm text-violet-600 hover:text-violet-700"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(q.id)}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default QuestionList;
