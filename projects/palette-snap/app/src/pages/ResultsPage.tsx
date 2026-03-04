import { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Download, Share2, Bookmark, ArrowLeft, RefreshCw } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ColorSwatch } from "@/components/ColorSwatch";
import { FontPairingCard } from "@/components/FontPairingCard";
import { AestheticTagSelector } from "@/components/AestheticTagSelector";
import { BrandCard } from "@/components/BrandCard";
import { UploadZone } from "@/components/UploadZone";
import { useBrandKitStore } from "@/features/brand-kit/brandKitStore";
import { useColorExtraction } from "@/features/color-extraction/useColorExtraction";
import { getTopPairings } from "@/features/font-pairing/fontPairingEngine";
import { useFontLoader } from "@/features/font-pairing/useFontLoader";
import { encodeKitToUrl } from "@/features/brand-kit/shareableUrl";
import { renderBrandCardToPng, downloadBlob } from "@/features/brand-card-export/cardRenderer";
import { useAuth } from "@/features/auth/AuthProvider";
import { useSavedKits } from "@/features/saved-kits/useSavedKits";
import type { AestheticTag } from "@/types/supabase";

export function ResultsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { saveKit } = useSavedKits();
  const {
    kit,
    setColors,
    setPairing,
    setAestheticTag,
    setBrandName,
    setImageUrl,
    setImageFile,
    updateColor,
  } = useBrandKitStore();

  const { state, extractFromFile, imageUrl: extractedUrl } = useColorExtraction();

  const [isDownloading, setIsDownloading] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [showShareToast, setShowShareToast] = useState(false);
  const [saveKitName, setSaveKitName] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Get top font pairings based on current aesthetic
  const topPairings = getTopPairings(kit.aestheticTag, state.status === "success" ? state.palette.colorTemperature : "neutral");
  useFontLoader(topPairings);

  // When colors are extracted, update the store
  useEffect(() => {
    if (state.status === "success") {
      setColors(state.palette.colors);
      // Auto-select first font pairing if none selected
      if (!kit.selectedPairing && topPairings[0]) {
        setPairing(topPairings[0]);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]);

  // If no image in store, redirect to home
  useEffect(() => {
    if (!kit.imageUrl && state.status === "idle") {
      navigate("/");
    }
  }, [kit.imageUrl, state.status, navigate]);

  const handleNewUpload = useCallback(async (file: File) => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setImageFile(file);
    await extractFromFile(file);
  }, [extractFromFile, setImageUrl, setImageFile]);

  const handleDownloadPng = async () => {
    if (kit.colors.length === 0) return;
    setIsDownloading(true);
    try {
      const blob = await renderBrandCardToPng(kit);
      const name = kit.brandName || "brand-kit";
      downloadBlob(blob, `${name.toLowerCase().replace(/\s+/g, "-")}-brand-kit.png`);
    } catch (e) {
      console.error("Download failed:", e);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = () => {
    const url = encodeKitToUrl(kit);
    setShareUrl(url);
    navigator.clipboard.writeText(url).then(() => {
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 2000);
    });
  };

  const handleSave = async () => {
    if (!user) {
      navigate("/signup");
      return;
    }
    setShowSaveModal(true);
  };

  const handleSaveConfirm = async () => {
    if (!saveKitName.trim()) return;
    try {
      await saveKit.mutateAsync({ kit, name: saveKitName });
      setSavedSuccess(true);
      setShowSaveModal(false);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (e) {
      console.error("Save failed:", e);
    }
  };

  const handleAestheticChange = (tag: AestheticTag | null) => {
    setAestheticTag(tag);
    // Re-suggest font pairings
    const newPairings = getTopPairings(tag, state.status === "success" ? state.palette.colorTemperature : "neutral");
    if (newPairings[0] && newPairings[0].id !== kit.selectedPairing?.id) {
      setPairing(newPairings[0]);
    }
  };

  const isLoading = state.status === "loading";
  const hasResults = kit.colors.length > 0;
  const imageToShow = kit.imageUrl || extractedUrl;

  return (
    <>
      <Helmet>
        <title>Your Brand Kit — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        {/* Nav */}
        <nav className="sticky top-0 z-10 border-b border-fog bg-canvas/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <Link to="/" className="rounded-lg p-1.5 text-ash hover:text-obsidian hover:bg-fog transition-colors">
                <ArrowLeft size={18} />
              </Link>
              <Logo className="text-lg h-7" />
            </div>
            <div className="flex items-center gap-2">
              {savedSuccess && (
                <span className="text-sm text-plum-600 font-medium">Saved!</span>
              )}
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 rounded-xl border border-fog bg-white px-3 py-2 text-sm font-medium text-obsidian hover:border-plum-200 hover:bg-plum-50 transition-colors"
              >
                <Share2 size={14} />
                {showShareToast ? "Copied!" : "Share"}
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 rounded-xl border border-fog bg-white px-3 py-2 text-sm font-medium text-obsidian hover:border-plum-200 hover:bg-plum-50 transition-colors"
              >
                <Bookmark size={14} />
                Save
              </button>
              <button
                onClick={handleDownloadPng}
                disabled={isDownloading || !hasResults}
                className="flex items-center gap-1.5 rounded-xl bg-coral-500 px-4 py-2 text-sm font-medium text-white hover:bg-coral-600 transition-colors disabled:opacity-60"
              >
                <Download size={14} />
                {isDownloading ? "Generating..." : "Download PNG"}
              </button>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            {/* Left Panel: Controls */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Image preview + re-upload */}
              <div className="rounded-2xl border border-fog bg-white p-4">
                {isLoading ? (
                  <div className="flex h-32 items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="size-8 animate-spin rounded-full border-2 border-plum-800 border-t-transparent" />
                      <p className="text-sm text-ash">Extracting palette...</p>
                    </div>
                  </div>
                ) : imageToShow ? (
                  <div className="relative group">
                    <img
                      src={imageToShow}
                      alt="Source image"
                      className="h-32 w-full rounded-xl object-contain bg-canvas"
                    />
                    <button
                      onClick={() => document.getElementById("re-upload")?.click()}
                      className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity text-white text-sm font-medium gap-1.5"
                    >
                      <RefreshCw size={14} />
                      Upload new image
                    </button>
                    <input
                      id="re-upload"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleNewUpload(f);
                      }}
                    />
                  </div>
                ) : (
                  <UploadZone onFile={handleNewUpload} />
                )}
              </div>

              {/* Brand name */}
              <div className="rounded-2xl border border-fog bg-white p-4">
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-ash">
                  Brand Name (optional)
                </label>
                <input
                  type="text"
                  value={kit.brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Your brand or business name..."
                  maxLength={60}
                  className="w-full rounded-xl border border-fog bg-canvas px-4 py-3 text-obsidian placeholder:text-ash/60 focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200 transition-all"
                />
              </div>

              {/* Aesthetic tag */}
              <div className="rounded-2xl border border-fog bg-white p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ash">
                  Aesthetic Style
                </p>
                <AestheticTagSelector value={kit.aestheticTag} onChange={handleAestheticChange} />
              </div>

              {/* Color swatches */}
              <div className="rounded-2xl border border-fog bg-white p-4">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ash">
                  Brand Colors
                </p>
                {isLoading ? (
                  <div className="grid grid-cols-5 gap-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="h-16 w-full rounded-xl bg-fog animate-pulse" />
                        <div className="h-3 w-full rounded bg-fog animate-pulse" />
                      </div>
                    ))}
                  </div>
                ) : hasResults ? (
                  <div className="grid grid-cols-5 gap-2">
                    {kit.colors.map((color, i) => (
                      <ColorSwatch
                        key={i}
                        color={color}
                        size="md"
                        onEdit={(hex) => updateColor(i, hex)}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-ash">Upload an image to extract colors</p>
                )}
              </div>

              {/* Font pairings */}
              <div className="rounded-2xl border border-fog bg-white p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ash">
                  Font Pairing
                </p>
                <div className="space-y-2">
                  {topPairings.map((pairing) => (
                    <FontPairingCard
                      key={pairing.id}
                      pairing={pairing}
                      isSelected={kit.selectedPairing?.id === pairing.id}
                      onSelect={() => setPairing(pairing)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Panel: Brand Card Preview */}
            <motion.div
              className="lg:sticky lg:top-24 lg:h-fit"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ash">
                Brand Card Preview
              </p>
              <BrandCard kit={kit} />

              {/* Action hints */}
              {!hasResults && !isLoading && (
                <p className="mt-4 text-center text-sm text-ash">
                  Upload an image to generate your brand card
                </p>
              )}
            </motion.div>
          </div>
        </main>

        {/* Save modal */}
        {showSaveModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="mb-4 font-serif text-xl text-obsidian">Save to My Kits</h3>
              <input
                type="text"
                value={saveKitName}
                onChange={(e) => setSaveKitName(e.target.value)}
                placeholder="e.g. My Etsy Shop, Client: Café Luna"
                className="mb-4 w-full rounded-xl border border-fog bg-canvas px-4 py-3 text-obsidian placeholder:text-ash/60 focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200 transition-all"
                onKeyDown={(e) => e.key === "Enter" && handleSaveConfirm()}
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setShowSaveModal(false)}
                  className="flex-1 rounded-xl border border-fog py-2.5 text-sm font-medium text-obsidian hover:bg-fog transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveConfirm}
                  disabled={!saveKitName.trim() || saveKit.isPending}
                  className="flex-1 rounded-xl bg-plum-800 py-2.5 text-sm font-medium text-white hover:bg-plum-700 transition-colors disabled:opacity-60"
                >
                  {saveKit.isPending ? "Saving..." : "Save Kit"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
