import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, BookOpen, Trash2, Share2, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/stores/useAuthStore";
import { useStories, useCreateStory, useDeleteStory } from "@/hooks/useStories";
import { FREE_STORY_LIMIT } from "@/types/user";
import Button from "@/components/ui/Button";
import EmptyStories from "@/components/illustrations/EmptyStories";
import NewStoryModal from "./NewStoryModal";
import type { Story } from "@/types/story";

function StoryCard({
  story,
  onEdit,
  onDelete,
}: {
  story: Story;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(story.updated_at));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-2xl border border-aged bg-cream p-6 shadow-card hover:shadow-elevated transition-all duration-200 hover:border-amber-story/40"
    >
      {/* Story title */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3
          className="text-lg font-bold text-inkwell leading-snug group-hover:text-amber-deep transition-colors"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {story.title}
        </h3>
        <div className="flex items-center gap-1 shrink-0">
          {story.is_public ? (
            <Share2 className="h-4 w-4 text-forest" title="Public story" />
          ) : (
            <Lock className="h-4 w-4 text-sepia-light" title="Private story" />
          )}
        </div>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-3 text-xs text-sepia-light font-sans mb-5">
        <span>{story.node_count ?? 0} scenes</span>
        <span>&bull;</span>
        <span>Updated {date}</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={() => onEdit(story.id)}
        >
          <BookOpen className="h-3.5 w-3.5" />
          Continue writing
        </Button>

        {confirmDelete ? (
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-sepia font-sans">Delete?</span>
            <button
              onClick={() => onDelete(story.id)}
              className="text-xs text-rose font-medium font-sans hover:underline"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="text-xs text-sepia font-sans hover:underline"
            >
              No
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            className="ml-auto rounded-lg p-2 text-sepia-light hover:text-rose hover:bg-aged transition-colors"
            title="Delete story"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

function StoriesPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [showNewModal, setShowNewModal] = useState(false);

  const { data: stories = [], isLoading } = useStories(user?.id);
  const createStory = useCreateStory();
  const deleteStory = useDeleteStory();

  const atLimit = stories.length >= FREE_STORY_LIMIT;

  const handleEdit = (id: string) => navigate(`/editor/${id}`);

  const handleDelete = (id: string) => {
    if (!user?.id) return;
    void deleteStory.mutateAsync({ storyId: id, userId: user.id });
  };

  const handleCreateStory = async (data: {
    title: string;
    openingContent: string;
    choiceALabel: string;
    choiceBLabel: string;
  }) => {
    if (!user?.id) return;
    const result = await createStory.mutateAsync({
      ...data,
      userId: user.id,
    });
    setShowNewModal(false);
    // Navigate to the editor for the new story
    if ("id" in result && typeof result.id === "string") {
      navigate(`/editor/${result.id}`);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-3xl font-bold text-inkwell"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            My Stories
          </h1>
          <p className="text-sm text-sepia mt-1 font-sans">
            {stories.length} of {FREE_STORY_LIMIT} free stories
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => {
            if (atLimit) {
              navigate("/upgrade");
            } else {
              setShowNewModal(true);
            }
          }}
        >
          <Plus className="h-4 w-4" />
          New Story
        </Button>
      </div>

      {/* Free limit warning */}
      {atLimit && (
        <div className="mb-6 rounded-xl bg-amber-muted border border-amber-light px-5 py-4">
          <p className="text-sm text-amber-deep font-sans">
            <strong>You&apos;ve used all {FREE_STORY_LIMIT} free stories.</strong>{" "}
            Upgrade to Family Plan for unlimited stories and no watermarks on PDF exports.{" "}
            <button
              onClick={() => navigate("/upgrade")}
              className="underline font-medium"
            >
              Upgrade now
            </button>
          </p>
        </div>
      )}

      {/* Story grid */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-48 rounded-2xl bg-cream border border-aged animate-pulse"
            />
          ))}
        </div>
      ) : stories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <EmptyStories />
          <h2
            className="mt-6 text-xl font-bold text-inkwell"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Your bookshelf is empty
          </h2>
          <p className="mt-2 text-sm text-sepia max-w-sm font-sans">
            Write your first branching story and export it as a beautiful PDF
            book to keep forever.
          </p>
          <Button
            variant="primary"
            size="md"
            className="mt-6"
            onClick={() => setShowNewModal(true)}
          >
            <Plus className="h-4 w-4" />
            Write your first story
          </Button>
        </div>
      ) : (
        <AnimatePresence>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <StoryCard
                key={story.id}
                story={story}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </AnimatePresence>
      )}

      {/* New Story Modal */}
      {showNewModal && (
        <NewStoryModal
          onClose={() => setShowNewModal(false)}
          onCreate={handleCreateStory}
          isCreating={createStory.isPending}
        />
      )}
    </div>
  );
}

export default StoriesPage;
