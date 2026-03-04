import { useState } from "react";
import { ArrowLeft, Download, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "@/stores/useAuthStore";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import Button from "@/components/ui/Button";
import type { Story, StoryNode } from "@/types/story";

interface ExportDataProps {
  onBack: () => void;
}

interface ExportPayload {
  exported_at: string;
  user_email: string | undefined;
  stories: Array<Story & { nodes: StoryNode[] }>;
}

function ExportData({ onBack }: ExportDataProps) {
  const { user } = useAuthStore();
  const [isExporting, setIsExporting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    setIsExporting(true);
    setError(null);

    try {
      let payload: ExportPayload;

      if (DEMO_MODE) {
        // Return demo data
        payload = {
          exported_at: new Date().toISOString(),
          user_email: "demo@example.com",
          stories: [
            {
              id: "demo-1",
              user_id: "demo-user",
              title: "The Dragon in Dad's Garden",
              opening_scene_id: "node-1",
              is_public: false,
              share_slug: null,
              created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
              updated_at: new Date(Date.now() - 86400000).toISOString(),
              nodes: [
                {
                  id: "node-1",
                  story_id: "demo-1",
                  parent_node_id: null,
                  parent_choice_index: null,
                  content:
                    "One sunny morning, you discover a tiny dragon sleeping in your dad's garden...",
                  choice_a_label: "Wake the dragon gently",
                  choice_b_label: "Tiptoe away quietly",
                  is_leaf: false,
                  created_at: new Date().toISOString(),
                },
              ],
            },
          ],
        };
      } else {
        // Fetch all stories for the user
        const { data: stories, error: storiesError } = await supabase
          .from("stories")
          .select("*")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: true });

        if (storiesError) throw storiesError;

        const storiesWithNodes = await Promise.all(
          (stories ?? []).map(async (story: Story) => {
            const { data: nodes } = await supabase
              .from("story_nodes")
              .select("*")
              .eq("story_id", story.id)
              .order("created_at", { ascending: true });
            return { ...story, nodes: (nodes ?? []) as StoryNode[] };
          })
        );

        payload = {
          exported_at: new Date().toISOString(),
          user_email: user?.email,
          stories: storiesWithNodes,
        };
      }

      // Trigger download
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `storydeck-export-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-sepia hover:text-inkwell font-sans mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Settings
        </button>

        <h1
          className="text-3xl font-bold text-inkwell mb-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Export My Data
        </h1>
        <p className="text-sm text-sepia font-sans mb-8">
          Download a complete copy of all your stories and story content as
          JSON.
        </p>

        <div className="rounded-2xl border border-aged bg-cream p-6 shadow-card">
          <h2
            className="text-base font-semibold text-inkwell mb-3"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            What&apos;s included
          </h2>
          <ul className="space-y-2 mb-6">
            {[
              "All your stories (title, settings, share links)",
              "All story scenes and branching content",
              "Story creation and update timestamps",
              "Your account email",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-sepia font-sans"
              >
                <CheckCircle className="h-4 w-4 text-forest shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {error && (
            <div className="mb-4 rounded-xl bg-rose/10 border border-rose/20 px-4 py-3">
              <p className="text-sm text-rose font-sans">{error}</p>
            </div>
          )}

          {done ? (
            <div className="flex items-center gap-3 rounded-xl bg-forest/10 border border-forest/20 px-4 py-3">
              <CheckCircle className="h-5 w-5 text-forest shrink-0" />
              <p className="text-sm text-forest font-sans font-medium">
                Export downloaded successfully!
              </p>
            </div>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => void handleExport()}
              disabled={isExporting}
              className="w-full justify-center"
            >
              <Download className="h-4 w-4" />
              {isExporting ? "Preparing export..." : "Download My Data"}
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default ExportData;
