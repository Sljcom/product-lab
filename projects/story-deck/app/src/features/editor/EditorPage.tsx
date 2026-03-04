import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Eye, FileDown } from "lucide-react";
import { useStory } from "@/hooks/useStory";
import { useStoryStore } from "@/stores/useStoryStore";
import { buildTree } from "@/types/story";
import Button from "@/components/ui/Button";
import StoryTreeView from "./StoryTreeView";
import NodeEditor from "./NodeEditor";
import AutoSaveIndicator from "./AutoSaveIndicator";

function EditorPage() {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const { selectedNodeId, setSelectedNode } = useStoryStore();

  const { data: story, isLoading, error } = useStory(storyId);

  // Select the opening node on first load
  useEffect(() => {
    if (story && story.opening_scene_id && !selectedNodeId) {
      setSelectedNode(story.opening_scene_id);
    }
  }, [story, selectedNodeId, setSelectedNode]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-aged border-t-amber-story" />
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-sepia font-sans">Story not found.</p>
        <Button variant="secondary" onClick={() => navigate("/stories")}>
          Back to My Stories
        </Button>
      </div>
    );
  }

  const tree = story.opening_scene_id
    ? buildTree(story.nodes, story.opening_scene_id)
    : null;

  const selectedNode = selectedNodeId
    ? story.nodes.find((n) => n.id === selectedNodeId) ?? null
    : null;

  return (
    <div className="flex flex-col h-[calc(100vh-57px)]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-aged bg-cream/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-3">
          <Link to="/stories" className="text-sepia hover:text-inkwell transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1
              className="text-base font-bold text-inkwell leading-tight"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {story.title}
            </h1>
            <AutoSaveIndicator />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to={`/editor/${storyId}/preview`}>
            <Button variant="secondary" size="sm">
              <Eye className="h-4 w-4" />
              <span className="hidden sm:inline">Preview</span>
            </Button>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              /* PDF export will be handled in the modal */
              navigate(`/editor/${storyId}/export`);
            }}
          >
            <FileDown className="h-4 w-4" />
            <span className="hidden sm:inline">Export PDF</span>
          </Button>
        </div>
      </div>

      {/* Two-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: story tree */}
        <div className="w-64 lg:w-72 shrink-0 border-r border-aged bg-cream/50 overflow-y-auto">
          {tree ? (
            <StoryTreeView
              tree={tree}
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNode}
            />
          ) : (
            <div className="p-4 text-sm text-sepia font-sans">
              No story nodes yet.
            </div>
          )}
        </div>

        {/* Right panel: node editor */}
        <div className="flex-1 overflow-y-auto">
          {selectedNode ? (
            <NodeEditor
              node={selectedNode}
              storyId={story.id}
              allNodes={story.nodes}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sepia font-sans">
              Select a scene to edit
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EditorPage;
