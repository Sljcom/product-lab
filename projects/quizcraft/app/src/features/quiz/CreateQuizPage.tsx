import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/useAuth";
import { useCreateDeck, useAddQuestion } from "./useDecks";
import { useGenerateQuiz } from "./useGenerateQuiz";
import PageLayout from "@/components/layout/PageLayout";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import AIGenerateForm from "./AIGenerateForm";
import QuestionEditor from "./QuestionEditor";
import type { GeneratedQuestion } from "@/types/quiz";
import type { QuestionFormData } from "@/types/quiz";

function CreateQuizPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const createDeck = useCreateDeck();
  const addQuestion = useAddQuestion();
  const { generate, generating, error: genError } = useGenerateQuiz();

  const [mode, setMode] = useState<"ai" | "manual">("ai");
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestion[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showManualAdd, setShowManualAdd] = useState(false);

  async function handleGenerate(topic: string, count: number, difficulty: string) {
    const questions = await generate(topic, count, difficulty);
    setGeneratedQuestions(questions);
    if (!title) setTitle(`${topic} Quiz`);
  }

  function handleRemoveGenerated(index: number) {
    setGeneratedQuestions((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSave() {
    if (!title.trim()) return;
    setSaving(true);

    try {
      const deck = await createDeck.mutateAsync({
        title: title.trim(),
        description: description.trim() || undefined,
        category: category.trim() || undefined,
      });

      for (let i = 0; i < generatedQuestions.length; i++) {
        const q = generatedQuestions[i]!;
        await addQuestion.mutateAsync({
          deck_id: deck.id,
          question_text: q.question_text,
          options: q.options,
          correct_index: q.correct_index,
          sort_order: i,
        });
      }

      navigate(`/edit/${deck.id}`);
    } catch (err) {
      setSaving(false);
      setSaveError(err instanceof Error ? err.message : "Failed to save quiz. Please try again.");
    }
  }

  function handleManualAdd(data: QuestionFormData) {
    setGeneratedQuestions((prev) => [
      ...prev,
      {
        question_text: data.question_text,
        options: data.options,
        correct_index: data.correct_index,
      },
    ]);
    setShowManualAdd(false);
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Create a Quiz</h1>

        <div className="mb-6 flex gap-2">
          <Button
            variant={mode === "ai" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setMode("ai")}
          >
            AI Generate
          </Button>
          <Button
            variant={mode === "manual" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setMode("manual")}
          >
            Manual
          </Button>
        </div>

        <Card className="mb-6">
          {mode === "ai" ? (
            <>
              <AIGenerateForm onGenerate={handleGenerate} loading={generating} />
              {genError && (
                <p className="mt-3 text-sm text-red-600">{genError}</p>
              )}
            </>
          ) : (
            <>
              {showManualAdd ? (
                <QuestionEditor
                  onSave={handleManualAdd}
                  onCancel={() => setShowManualAdd(false)}
                />
              ) : (
                <Button onClick={() => setShowManualAdd(true)}>
                  Add Question
                </Button>
              )}
            </>
          )}
        </Card>

        {generatedQuestions.length > 0 && (
          <>
            <Card className="mb-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Quiz Details
              </h2>
              <div className="flex flex-col gap-4">
                <Input
                  label="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="My Awesome Quiz"
                />
                <Input
                  label="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="A brief description"
                />
                <Input
                  label="Category (optional)"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Science, History"
                />
              </div>
            </Card>

            <div className="mb-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Questions ({generatedQuestions.length})
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                {generatedQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <p className="font-medium text-gray-900">
                        <span className="text-gray-400">#{idx + 1}</span>{" "}
                        {q.question_text}
                      </p>
                      <button
                        onClick={() => handleRemoveGenerated(idx)}
                        className="shrink-0 text-sm text-red-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {q.options.map((opt, i) => (
                        <div
                          key={i}
                          className={
                            i === q.correct_index
                              ? "rounded-lg bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700"
                              : "rounded-lg bg-gray-50 px-3 py-1.5 text-sm text-gray-600"
                          }
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {saveError && (
              <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {saveError}
              </div>
            )}

            {user ? (
              <Button
                onClick={handleSave}
                loading={saving}
                disabled={!title.trim() || generatedQuestions.length === 0}
                className="w-full"
              >
                Save Quiz Deck ({generatedQuestions.length} questions)
              </Button>
            ) : (
              <Card className="text-center">
                <p className="mb-3 text-gray-600">
                  Sign up to save your quiz deck!
                </p>
                <Button onClick={() => navigate("/signup")}>
                  Create Account
                </Button>
              </Card>
            )}
          </>
        )}
      </div>
    </PageLayout>
  );
}

export default CreateQuizPage;
