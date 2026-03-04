import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useStory, useStoryBySlug } from "@/hooks/useStory";
import { buildTree } from "@/types/story";
import Button from "@/components/ui/Button";
import type { StoryTreeNode } from "@/types/story";

function ReadView({
  tree,
  onRestart,
  isPublic = false,
}: {
  tree: StoryTreeNode;
  onRestart: () => void;
  isPublic?: boolean;
}) {
  const [choicePath, setChoicePath] = useState<Array<0 | 1>>([]);

  // Navigate the tree to find current node
  let current: StoryTreeNode | null = tree;
  for (const choice of choicePath) {
    if (!current) break;
    current = choice === 0 ? current.childA : current.childB;
  }

  const node = current?.node;
  const isEnd = current?.node.is_leaf ?? true;

  if (!node) return null;

  const handleChoice = (index: 0 | 1) => {
    setChoicePath((prev) => [...prev, index]);
  };

  return (
    <div className="min-h-screen bg-parchment">
      {/* Header */}
      <div className="border-b border-aged bg-cream/80 px-4 py-3 flex items-center justify-between">
        {!isPublic ? (
          <Link to={`..`} relative="path" className="flex items-center gap-2 text-sm text-sepia hover:text-inkwell font-sans">
            <ArrowLeft className="h-4 w-4" />
            Back to editor
          </Link>
        ) : (
          <div className="text-sm text-sepia font-sans">StoryDeck</div>
        )}
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 text-sm text-sepia hover:text-inkwell font-sans transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Start over
        </button>
      </div>

      {/* Story reading area */}
      <div className="mx-auto max-w-xl px-6 py-12">
        {/* Breadcrumb dots */}
        {choicePath.length > 0 && (
          <div className="flex items-center gap-1 mb-8">
            {choicePath.map((choice, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: choice === 0 ? "#2D6A4F" : "#1E3A5F" }}
              />
            ))}
          </div>
        )}

        {/* Scene text */}
        <div
          className="story-text text-inkwell mb-10 leading-relaxed"
          style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: "1.125rem", lineHeight: 1.8 }}
        >
          {node.content || (
            <em className="text-sepia-light">
              This scene hasn&apos;t been written yet.
            </em>
          )}
        </div>

        {/* Choices or End */}
        {isEnd ? (
          <div className="text-center mt-12">
            <div className="inline-block rounded-full border border-aged px-6 py-2 text-sm text-sepia font-sans mb-6">
              ~ The End ~
            </div>
            <div>
              <Button variant="secondary" size="sm" onClick={onRestart}>
                <RotateCcw className="h-4 w-4" />
                Read again (choose differently)
              </Button>
            </div>
            {isPublic && (
              <div className="mt-8 text-center">
                <p className="text-xs text-sepia-light font-sans mb-2">
                  Made with StoryDeck
                </p>
                <a
                  href="/"
                  className="text-xs text-amber-story hover:text-amber-deep font-sans underline"
                >
                  Create your own story &rarr;
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-medium text-sepia font-sans mb-4">
              What happens next?
            </p>
            {node.choice_a_label && (
              <button
                onClick={() => handleChoice(0)}
                className="w-full text-left rounded-xl border-2 border-aged bg-cream px-5 py-4 text-sm text-inkwell font-sans hover:border-forest hover:bg-forest/5 transition-all duration-150 group"
              >
                <span className="font-medium group-hover:text-forest transition-colors">
                  {node.choice_a_label}
                </span>
              </button>
            )}
            {node.choice_b_label && (
              <button
                onClick={() => handleChoice(1)}
                className="w-full text-left rounded-xl border-2 border-aged bg-cream px-5 py-4 text-sm text-inkwell font-sans hover:border-adventure hover:bg-adventure/5 transition-all duration-150 group"
              >
                <span className="font-medium group-hover:text-adventure-light transition-colors">
                  {node.choice_b_label}
                </span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PreviewPage() {
  const { storyId } = useParams<{ storyId: string }>();
  const { data: story, isLoading } = useStory(storyId);
  const [key, setKey] = useState(0);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-aged border-t-amber-story" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sepia font-sans">Story not found.</p>
      </div>
    );
  }

  const tree = story.opening_scene_id
    ? buildTree(story.nodes, story.opening_scene_id)
    : null;

  if (!tree) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sepia font-sans">No story content yet.</p>
      </div>
    );
  }

  return (
    <ReadView key={key} tree={tree} onRestart={() => setKey((k) => k + 1)} />
  );
}

export { PreviewPage };

// Public read page (no auth needed)
function ReadPage() {
  const { slug } = useParams<{ slug: string }>();
  const [key, setKey] = useState(0);

  const { data: story, isLoading } = useStoryBySlug(slug);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-aged border-t-amber-story" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-inkwell mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Story not found
          </p>
          <p className="text-sepia font-sans">This story might have been removed.</p>
        </div>
      </div>
    );
  }

  const tree = story.opening_scene_id
    ? buildTree(story.nodes, story.opening_scene_id)
    : null;

  if (!tree) {
    return <p className="text-center text-sepia font-sans p-8">No story content yet.</p>;
  }

  return (
    <ReadView
      key={key}
      tree={tree}
      onRestart={() => setKey((k) => k + 1)}
      isPublic={true}
    />
  );
}

export { ReadPage };
export default PreviewPage;
