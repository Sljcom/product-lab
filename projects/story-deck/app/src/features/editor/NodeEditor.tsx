import { useState, useEffect, useRef } from "react";
import { Plus, Leaf, ArrowRight } from "lucide-react";
import { useUpdateNode, useAddChoices } from "@/hooks/useStory";
import { useStoryStore } from "@/stores/useStoryStore";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import Input from "@/components/ui/Input";
import type { StoryNode } from "@/types/story";

interface NodeEditorProps {
  node: StoryNode;
  storyId: string;
  allNodes: StoryNode[];
}

function NodeEditor({ node, storyId, allNodes }: NodeEditorProps) {
  const [content, setContent] = useState(node.content);
  const [choiceALabel, setChoiceALabel] = useState("");
  const [choiceBLabel, setChoiceBLabel] = useState("");
  const [showAddChoices, setShowAddChoices] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { setSaving, setLastSaved } = useStoryStore();
  const updateNode = useUpdateNode();
  const addChoices = useAddChoices();

  // Find parent node to get this node's choice label
  const parentNode = node.parent_node_id
    ? allNodes.find((n) => n.id === node.parent_node_id)
    : null;
  const thisChoiceLabel = parentNode
    ? node.parent_choice_index === 0
      ? parentNode.choice_a_label
      : parentNode.choice_b_label
    : null;

  // Reset when node changes
  useEffect(() => {
    setContent(node.content);
    setChoiceALabel("");
    setChoiceBLabel("");
    setShowAddChoices(false);
  }, [node.id]);

  // Auto-save content on change
  useEffect(() => {
    if (content === node.content) return;

    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    setSaving(true);

    saveTimeoutRef.current = setTimeout(() => {
      void updateNode.mutateAsync({
        nodeId: node.id,
        storyId,
        changes: { content },
      }).then(() => {
        setSaving(false);
        setLastSaved(new Date());
      });
    }, 1200);

    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [content, node.id, node.content, storyId, setSaving, setLastSaved, updateNode]);

  const handleAddChoices = async () => {
    if (!choiceALabel.trim() || !choiceBLabel.trim()) return;
    await addChoices.mutateAsync({
      parentNodeId: node.id,
      storyId,
      choiceALabel: choiceALabel.trim(),
      choiceBLabel: choiceBLabel.trim(),
    });
    setShowAddChoices(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Scene header */}
      {thisChoiceLabel && (
        <div className="flex items-center gap-2 mb-4 text-sm text-sepia font-sans">
          <ArrowRight className="h-4 w-4 text-amber-story" />
          <span>Reader chose: <em>&quot;{thisChoiceLabel}&quot;</em></span>
        </div>
      )}

      {!node.parent_node_id && (
        <div className="mb-4">
          <span className="inline-block rounded-full bg-amber-muted px-3 py-1 text-xs font-medium text-amber-deep font-sans">
            Opening Scene
          </span>
        </div>
      )}

      {/* Scene content editor */}
      <div className="mb-6">
        <Textarea
          label="Scene"
          placeholder="What happens in this scene? Describe the setting, the characters' actions, the tension... End at a moment where the reader needs to make a choice."
          rows={10}
          showCount
          maxLength={1000}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="story-text leading-relaxed text-base"
        />
      </div>

      {/* Choices section */}
      {node.is_leaf ? (
        <div className="rounded-xl border border-aged/60 bg-cream p-5">
          {!showAddChoices ? (
            <div className="flex flex-col items-center text-center gap-3">
              <Leaf className="h-6 w-6 text-forest opacity-60" />
              <div>
                <p className="text-sm font-medium text-inkwell font-sans">
                  This is a leaf scene (no choices yet)
                </p>
                <p className="text-xs text-sepia font-sans mt-1">
                  Leave it as an ending, or add choices to keep the story going.
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowAddChoices(true)}
              >
                <Plus className="h-4 w-4" />
                Add choices &amp; continue story
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm font-medium text-inkwell font-sans">
                What choices does the reader have next?
              </p>
              <Input
                label="Choice A"
                placeholder="e.g. Open the mysterious door"
                value={choiceALabel}
                onChange={(e) => setChoiceALabel(e.target.value)}
              />
              <Input
                label="Choice B"
                placeholder="e.g. Run upstairs and tell Mom"
                value={choiceBLabel}
                onChange={(e) => setChoiceBLabel(e.target.value)}
              />
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowAddChoices(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => void handleAddChoices()}
                  isLoading={addChoices.isPending}
                  disabled={!choiceALabel.trim() || !choiceBLabel.trim()}
                >
                  Add choices
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-aged/60 bg-cream p-4">
          <p className="text-xs font-medium text-sepia uppercase tracking-wide mb-2 font-sans">
            Choices from this scene
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-sans">
              <span className="h-5 w-5 rounded-full bg-forest text-white text-xs flex items-center justify-center shrink-0">
                A
              </span>
              <span className="text-inkwell">{node.choice_a_label}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-sans">
              <span className="h-5 w-5 rounded-full bg-adventure text-white text-xs flex items-center justify-center shrink-0">
                B
              </span>
              <span className="text-inkwell">{node.choice_b_label}</span>
            </div>
          </div>
          <p className="text-xs text-sepia-light mt-3 font-sans">
            Select the child scenes in the tree to write their content.
          </p>
        </div>
      )}
    </div>
  );
}

export default NodeEditor;
