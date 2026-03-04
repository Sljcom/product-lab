import { useState } from "react";
import { X, MapPin, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MoodScale } from "@/components/MoodScale";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useToast } from "@/components/Toast";
import type { MoodLevel } from "@/types";
import { MOOD_CONFIG } from "@/types";

interface LogMoodSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    moodLevel: MoodLevel,
    lat: number | null,
    lng: number | null,
    placeName: string | null,
    note: string | null
  ) => Promise<void>;
}

export function LogMoodSheet({ isOpen, onClose, onSave }: LogMoodSheetProps) {
  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState("");
  const [manualPlace, setManualPlace] = useState("");
  const [saving, setSaving] = useState(false);
  const [locationDeclined, setLocationDeclined] = useState(false);

  const { location, loading: geoLoading, requestLocation } = useGeolocation();
  const { showToast } = useToast();

  async function handleGetLocation() {
    const result = await requestLocation();
    if (!result) {
      setLocationDeclined(true);
    }
  }

  async function handleSave() {
    if (!selectedMood) return;
    setSaving(true);

    try {
      let lat: number | null = null;
      let lng: number | null = null;
      let placeName: string | null = null;

      if (location) {
        lat = location.lat;
        lng = location.lng;
      }
      if (manualPlace.trim()) {
        placeName = manualPlace.trim();
      }

      await onSave(selectedMood, lat, lng, placeName, note || null);
      showToast(`Mood logged: ${MOOD_CONFIG[selectedMood].label}`);
      onClose();
      setSelectedMood(null);
      setNote("");
      setManualPlace("");
      setLocationDeclined(false);
    } catch {
      showToast("Failed to save. Please try again.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Sheet */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed bottom-0 inset-x-0 z-50 bg-surface rounded-t-2xl shadow-elevated"
            role="dialog"
            aria-label="Log your mood"
          >
            <div className="p-6 flex flex-col gap-5">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="font-heading font-bold text-xl text-ink-primary">
                  How are you feeling?
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-ink-tertiary hover:bg-bg transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mood Scale */}
              <div>
                <MoodScale value={selectedMood} onChange={setSelectedMood} size="lg" />
                {selectedMood && (
                  <p className="text-center text-sm text-ink-secondary mt-2">
                    {MOOD_CONFIG[selectedMood].label}
                  </p>
                )}
              </div>

              {/* Location */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-ink-tertiary" aria-hidden="true" />
                  <span className="text-sm font-medium text-ink-secondary">Location</span>
                </div>

                {location ? (
                  <div className="flex items-center gap-2 px-3 py-2 bg-bg rounded-lg">
                    <Navigation size={14} className="text-mood-good" aria-hidden="true" />
                    <span className="text-sm text-ink-secondary">Location captured</span>
                  </div>
                ) : locationDeclined ? (
                  <input
                    type="text"
                    placeholder="Type a location name (optional)"
                    value={manualPlace}
                    onChange={(e) => setManualPlace(e.target.value)}
                    maxLength={60}
                    className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-surface text-ink-primary placeholder:text-ink-tertiary"
                  />
                ) : (
                  <button
                    onClick={handleGetLocation}
                    disabled={geoLoading}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-accent border border-border rounded-lg hover:bg-bg transition-colors disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <Navigation size={14} aria-hidden="true" />
                    {geoLoading ? "Getting location..." : "Use my location"}
                  </button>
                )}

                <p className="text-xs text-ink-tertiary">
                  Your location stays on your device — we never see it.
                </p>
              </div>

              {/* Note */}
              <div>
                <input
                  type="text"
                  placeholder="Add a note (optional)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={100}
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent bg-surface text-ink-primary placeholder:text-ink-tertiary"
                />
                <p className="text-xs text-ink-tertiary mt-1 text-right">{note.length}/100</p>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                disabled={!selectedMood || saving}
                className="w-full py-3 rounded-lg font-semibold text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:opacity-40 disabled:cursor-not-allowed"
                style={
                  selectedMood
                    ? { backgroundColor: MOOD_CONFIG[selectedMood].color }
                    : { backgroundColor: "#C4C4B2" }
                }
              >
                {saving ? "Saving..." : "Save Mood"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
