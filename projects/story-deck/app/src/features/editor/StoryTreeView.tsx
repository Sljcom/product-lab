import clsx from "clsx";
import { GitBranch, FileText, Leaf } from "lucide-react";
import type { StoryTreeNode } from "@/types/story";

interface StoryTreeViewProps {
  tree: StoryTreeNode;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
}

interface TreeNodeItemProps {
  treeNode: StoryTreeNode;
  selectedNodeId: string | null;
  onSelectNode: (id: string) => void;
  choiceLabel?: string;
  isChoiceA?: boolean;
}

function TreeNodeItem({
  treeNode,
  selectedNodeId,
  onSelectNode,
  choiceLabel,
  isChoiceA,
}: TreeNodeItemProps) {
  const { node, childA, childB } = treeNode;
  const isSelected = node.id === selectedNodeId;
  const hasContent = node.content.trim().length > 0;
  const isLeaf = node.is_leaf;

  return (
    <div>
      {/* Choice label (shown above the node if it's a choice result) */}
      {choiceLabel && (
        <div
          className={clsx(
            "ml-4 mb-0.5 flex items-center gap-1 text-xs font-sans px-1",
            isChoiceA ? "text-forest" : "text-adventure-light"
          )}
        >
          <GitBranch className="h-3 w-3" />
          <span className="truncate">{choiceLabel}</span>
        </div>
      )}

      {/* Node button */}
      <button
        onClick={() => onSelectNode(node.id)}
        className={clsx(
          "w-full flex items-start gap-2 px-3 py-2 text-left text-sm rounded-lg transition-colors font-sans",
          isSelected
            ? "bg-amber-story text-white"
            : "text-inkwell hover:bg-aged",
          !hasContent && !isSelected && "text-sepia-light italic"
        )}
      >
        <span className="mt-0.5 shrink-0">
          {isLeaf ? (
            <Leaf className="h-3.5 w-3.5 opacity-60" />
          ) : (
            <FileText className="h-3.5 w-3.5" />
          )}
        </span>
        <span className="truncate flex-1">
          {hasContent
            ? node.content.slice(0, 45) + (node.content.length > 45 ? "..." : "")
            : "Empty scene..."}
        </span>
        {isLeaf && !hasContent && (
          <span className={clsx(
            "shrink-0 rounded px-1 py-0.5 text-xs",
            isSelected ? "bg-white/20" : "bg-amber-muted text-amber-deep"
          )}>
            Write
          </span>
        )}
      </button>

      {/* Children (if any) */}
      {(childA || childB) && (
        <div className="ml-3 pl-3 border-l border-aged/60 mt-0.5 space-y-0.5">
          {childA && (
            <TreeNodeItem
              treeNode={childA}
              selectedNodeId={selectedNodeId}
              onSelectNode={onSelectNode}
              choiceLabel={node.choice_a_label ?? "Choice A"}
              isChoiceA={true}
            />
          )}
          {childB && (
            <TreeNodeItem
              treeNode={childB}
              selectedNodeId={selectedNodeId}
              onSelectNode={onSelectNode}
              choiceLabel={node.choice_b_label ?? "Choice B"}
              isChoiceA={false}
            />
          )}
        </div>
      )}
    </div>
  );
}

function StoryTreeView({ tree, selectedNodeId, onSelectNode }: StoryTreeViewProps) {
  return (
    <div className="p-3 space-y-1">
      <p className="text-xs font-medium text-sepia-light uppercase tracking-wide px-1 mb-3 font-sans">
        Story Tree
      </p>
      <TreeNodeItem
        treeNode={tree}
        selectedNodeId={selectedNodeId}
        onSelectNode={onSelectNode}
      />
    </div>
  );
}

export default StoryTreeView;
