import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, FileDown, Loader2, CheckCircle, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { useStory } from "@/hooks/useStory";
import { useAuthStore } from "@/stores/useAuthStore";
import Button from "@/components/ui/Button";
import { generateStoryPDF } from "./pdfGenerator";

type ExportState = "idle" | "generating" | "done" | "error";

function PDFExportPage() {
  const { storyId } = useParams<{ storyId: string }>();
  const { data: story, isLoading } = useStory(storyId);
  const { profile } = useAuthStore();
  const [authorName, setAuthorName] = useState(
    profile?.display_name ?? ""
  );
  const [exportState, setExportState] = useState<ExportState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isPro = profile?.subscription_tier === "pro";

  const handleExport = async () => {
    if (!story) return;
    setExportState("generating");
    setErrorMessage("");

    try {
      await generateStoryPDF({
        story,
        nodes: story.nodes,
        authorName: authorName.trim(),
        isPro,
      });
      setExportState("done");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "PDF generation failed"
      );
      setExportState("error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <Loader2 className="h-8 w-8 animate-spin text-amber-story" />
      </div>
    );
  }

  if (!story) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-parchment">
        <p className="text-sepia font-sans">Story not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-parchment py-10 px-4">
      <div className="mx-auto max-w-lg">
        <Link
          to={`/editor/${storyId}`}
          className="flex items-center gap-2 text-sm text-sepia hover:text-inkwell font-sans mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to editor
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1
            className="text-3xl font-bold text-inkwell mb-2"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Export as PDF
          </h1>
          <p className="text-sm text-sepia font-sans mb-8">
            Generate a beautiful A5 book layout of{" "}
            <em>&ldquo;{story.title}&rdquo;</em> to print and keep forever.
          </p>

          {/* PDF preview info */}
          <div className="rounded-2xl border border-aged bg-cream p-6 shadow-card mb-6">
            <h2
              className="text-base font-semibold text-inkwell mb-4"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Your PDF will include
            </h2>
            <ul className="space-y-2.5 mb-6">
              {[
                "Cover page with title and illustrated decorations",
                `${story.nodes.length} story scenes in Merriweather serif`,
                "All branching choices shown as decorative elements",
                "Back cover with bookshelf illustration",
                isPro
                  ? "No watermark (Pro)"
                  : "StoryDeck watermark on each page (free tier)",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-sepia font-sans"
                >
                  <CheckCircle className="h-4 w-4 text-forest shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Author name */}
            <label className="block mb-4">
              <span className="text-xs font-medium text-sepia font-sans uppercase tracking-wider mb-1.5 block">
                Author byline (optional)
              </span>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Emma & Dad"
                className="w-full rounded-xl border border-aged bg-parchment px-4 py-3 text-sm text-inkwell font-sans placeholder:text-sepia-light focus:border-amber-story/50 focus:outline-none focus:ring-2 focus:ring-amber-story/20"
              />
            </label>

            {/* Export button */}
            {exportState === "done" ? (
              <div className="flex items-center gap-3 rounded-xl bg-forest/10 border border-forest/20 px-4 py-3">
                <CheckCircle className="h-5 w-5 text-forest shrink-0" />
                <div>
                  <p className="text-sm text-forest font-sans font-medium">
                    PDF downloaded!
                  </p>
                  <p className="text-xs text-forest/70 font-sans">
                    Check your downloads folder.
                  </p>
                </div>
              </div>
            ) : exportState === "error" ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-rose/10 border border-rose/20 px-4 py-3">
                  <p className="text-sm text-rose font-sans">{errorMessage}</p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => void handleExport()}
                  className="w-full justify-center"
                >
                  Try again
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => void handleExport()}
                disabled={exportState === "generating"}
                className="w-full justify-center"
              >
                {exportState === "generating" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4" />
                    Download PDF
                  </>
                )}
              </Button>
            )}
          </div>

          {/* Pro upgrade prompt (free users) */}
          {!isPro && (
            <div className="rounded-2xl border border-amber-light bg-amber-muted p-5">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-amber-deep shrink-0 mt-0.5" />
                <div>
                  <p
                    className="font-semibold text-amber-deep mb-1"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Remove watermarks with Pro
                  </p>
                  <p className="text-sm text-sepia font-sans mb-3">
                    Upgrade to Family Plan for watermark-free exports, unlimited
                    stories, and unlimited scenes.
                  </p>
                  <Link to="/upgrade">
                    <Button variant="primary" size="sm">
                      Upgrade to Pro &rarr;
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default PDFExportPage;
