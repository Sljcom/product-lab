import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Play, Plus, ArrowLeft, Save } from "lucide-react";
import { useDeck, useDeckQuestions, useDeleteQuestion, useUpdateDeck } from "./useDecks";
import { useGenerateQuiz } from "./useGenerateQuiz";
import PageLayout from "@/components/layout/PageLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Spinner from "@/components/ui/Spinner";
import QuestionList from "./QuestionList";
import QuestionEditor from "./QuestionEditor";
import AIGenerateForm from "./AIGenerateForm";
import type { Question } from "@/types/database";
import type { QuestionFormData } from "@/types/quiz";
import { supabase } from "@/lib/supabase";

function EditDeckPage() {
  const { deckId } = useParams<{ deckId: string }>();
  const navigate = useNavigate();
  const { data: deck, isLoading: deckLoading } = useDeck(deckId ?? "");
  const { data: questions, isLoading: questionsLoading, refetch } = useDeckQuestions(deckId ?? "");
  const deleteQuestion = useDeleteQuestion();
  const updateDeck = useUpdateDeck();
  const { generate, generating } = useGenerateQuiz();

  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showAIForm, setShowAIForm] = useState(false);
  const [title, setTitle] = useState("");
  const [titleDirty, setTitleDirty] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (deckLoading || questionsLoading) {
    return (
      <PageLayout>
        <div className="flex justify-center py-16">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!deck) {
    return (
      <PageLayout>
        <div className="py-16 text-center text-gray-500">Deck not found.</div>
      </PageLayout>
    );
  }

  const displayTitle = titleDirty ? title : deck.title;

  function handleEdit(q: Question) {
    setEditingQuestion(q);
    setShowAddForm(false);
    setShowAIForm(false);
  }

  function handleDelete(questionId: string) {
    if (!deckId) return;
    if (window.confirm("Delete this question?")) {
      deleteQuestion.mutate({ id: questionId, deckId });
    }
  }

  async function handleSaveQuestion(data: QuestionFormData) {
    if (!deckId) return;
    setSaveError(null);
    try {
      if (editingQuestion) {
        const { error } = await supabase
          .from("questions")
          .update({
            question_text: data.question_text,
            options: data.options,
            correct_index: data.correct_index,
            difficulty: data.difficulty,
            time_limit: data.time_limit,
          })
          .eq("id", editingQuestion.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("questions").insert({
          deck_id: deckId,
          question_text: data.question_text,
          options: data.options,
          correct_index: data.correct_index,
          difficulty: data.difficulty,
          time_limit: data.time_limit,
          sort_order: questions?.length ?? 0,
        });
        if (error) throw error;
      }
      setEditingQuestion(null);
      setShowAddForm(false);
      void refetch();
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save question. Please try again.");
    }
  }

  async function handleAIGenerate(topic: string, count: number, difficulty: string) {
    if (!deckId) return;
    setSaveError(null);
    try {
      const generated = await generate(topic, count, difficulty);
      const sortBase = questions?.length ?? 0;
      const inserts = generated.map((q, i) => ({
        deck_id: deckId,
        question_text: q.question_text,
        options: q.options as string[],
        correct_index: q.correct_index,
        difficulty,
        sort_order: sortBase + i,
      }));
      if (inserts.length > 0) {
        const { error } = await supabase.from("questions").insert(inserts);
        if (error) throw error;
      }
      setShowAIForm(false);
      void refetch();
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to generate questions. Please try again.");
    }
  }

  function handleSaveTitle() {
    if (!deckId || !titleDirty) return;
    updateDeck.mutate({ deckId, updates: { title: displayTitle } });
    setTitleDirty(false);
  }

  return (
    <PageLayout>
      <div className="mx-auto max-w-3xl px-4 py-8">
        <button
          onClick={() => navigate("/dashboard")}
          className="mb-4 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft size={14} />
          Back to Dashboard
        </button>

        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <Input
              value={displayTitle}
              onChange={(e) => {
                setTitle(e.target.value);
                setTitleDirty(true);
              }}
              className="text-xl font-bold"
            />
            {titleDirty && (
              <Button size="sm" onClick={handleSaveTitle}>
                <Save size={14} />
              </Button>
            )}
          </div>
          <Button onClick={() => navigate(`/game/setup/${deckId}`)}>
            <Play size={16} />
            Play
          </Button>
        </div>

        <div className="mb-4 flex items-center gap-2">
          <p className="text-sm text-gray-500">
            {questions?.length ?? 0} questions
          </p>
          <div className="ml-auto flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => { setShowAIForm(!showAIForm); setShowAddForm(false); setEditingQuestion(null); }}>
              AI Generate
            </Button>
            <Button size="sm" onClick={() => { setShowAddForm(!showAddForm); setShowAIForm(false); setEditingQuestion(null); }}>
              <Plus size={14} />
              Add Question
            </Button>
          </div>
        </div>

        {showAIForm && (
          <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
            <AIGenerateForm onGenerate={handleAIGenerate} loading={generating} />
          </div>
        )}

        {(showAddForm || editingQuestion) && (
          <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
            <h3 className="mb-3 font-semibold text-gray-900">
              {editingQuestion ? "Edit Question" : "Add Question"}
            </h3>
            <QuestionEditor
              defaultValues={
                editingQuestion
                  ? {
                      question_text: editingQuestion.question_text,
                      options: editingQuestion.options as [string, string, string, string],
                      correct_index: editingQuestion.correct_index,
                      difficulty: editingQuestion.difficulty,
                      time_limit: editingQuestion.time_limit,
                    }
                  : undefined
              }
              onSave={handleSaveQuestion}
              onCancel={() => { setShowAddForm(false); setEditingQuestion(null); }}
            />
          </div>
        )}

        {saveError && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {saveError}
          </div>
        )}

        <QuestionList
          questions={questions ?? []}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </PageLayout>
  );
}

export default EditDeckPage;
