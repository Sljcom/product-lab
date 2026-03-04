import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Plus, Trash2, ExternalLink } from "lucide-react";
import { Logo } from "@/components/Logo";
import { EmptyKits } from "@/components/illustrations/EmptyKits";
import { useSavedKits } from "@/features/saved-kits/useSavedKits";
import { useAuth } from "@/features/auth/AuthProvider";
import { useBrandKitStore } from "@/features/brand-kit/brandKitStore";
import type { PaletteJson, FontsJson } from "@/types/supabase";
import { assignColorRoles } from "@/features/color-extraction/colorRoleAssigner";
import { hexToRgb, rgbToHsl } from "@/features/color-extraction/colorUtils";
import type { ExtractedColor } from "@/features/color-extraction/types";
import { getPairingById } from "@/features/font-pairing/fontPairingEngine";

function paletteToColors(palette: PaletteJson): ExtractedColor[] {
  const hexes: string[] = palette.raw ??
    [palette.primary, palette.secondary, palette.accent, palette.neutralLight, palette.neutralDark];
  const rgbs = hexes.map(h => hexToRgb(h));
  return assignColorRoles(rgbs);
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { query, deleteKit } = useSavedKits();
  const { setColors, setPairing, setAestheticTag, setBrandName, setImageUrl } = useBrandKitStore();

  const handleLoadKit = (kit: {
    palette_json: PaletteJson;
    fonts_json: FontsJson;
    aesthetic_tag: string | null;
    brand_name: string | null;
  }) => {
    const colors = paletteToColors(kit.palette_json);
    const pairing = getPairingById(kit.fonts_json.pairingId);
    setColors(colors);
    if (pairing) setPairing(pairing);
    setAestheticTag(kit.aesthetic_tag as Parameters<typeof setAestheticTag>[0]);
    setBrandName(kit.brand_name ?? "");
    setImageUrl(null);
    navigate("/kit");
  };

  return (
    <>
      <Helmet>
        <title>My Brand Kits — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        {/* Nav */}
        <nav className="border-b border-fog bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Logo className="text-lg h-7" />
            <div className="flex items-center gap-4">
              <span className="text-sm text-ash">{user?.email}</span>
              <Link to="/settings" className="text-sm font-medium text-ash hover:text-obsidian transition-colors">
                Settings
              </Link>
              <button
                onClick={() => signOut()}
                className="text-sm font-medium text-ash hover:text-obsidian transition-colors"
              >
                Sign out
              </button>
            </div>
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="font-serif text-3xl text-obsidian">My Brand Kits</h1>
            <Link
              to="/"
              className="flex items-center gap-2 rounded-xl bg-coral-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-coral-600 transition-colors"
            >
              <Plus size={16} />
              New Kit
            </Link>
          </div>

          {query.isLoading && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-48 rounded-2xl bg-white border border-fog animate-pulse" />
              ))}
            </div>
          )}

          {query.data?.length === 0 && !query.isLoading && (
            <div className="flex flex-col items-center py-20 text-center">
              <EmptyKits className="w-40 h-40 mb-6" />
              <h2 className="font-serif text-2xl text-obsidian mb-2">No brand kits yet</h2>
              <p className="text-ash mb-6 max-w-sm">
                Upload your first logo or photo to create a brand kit. They'll all be saved here.
              </p>
              <Link
                to="/"
                className="flex items-center gap-2 rounded-xl bg-plum-800 px-6 py-3 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
              >
                <Plus size={16} />
                Create your first kit
              </Link>
            </div>
          )}

          {query.data && query.data.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {query.data.map((kit) => (
                <div
                  key={kit.id}
                  className="group rounded-2xl border border-fog bg-white p-5 hover:shadow-[0_4px_24px_rgba(45,27,105,0.10)] hover:border-plum-100 transition-all duration-200"
                >
                  {/* Color dots */}
                  <div className="mb-4 flex gap-2">
                    {[kit.palette_json.primary, kit.palette_json.secondary, kit.palette_json.accent, kit.palette_json.neutralLight, kit.palette_json.neutralDark].map((hex, i) => (
                      <div
                        key={i}
                        className="h-8 flex-1 rounded-lg"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  {/* Kit name */}
                  <h3 className="font-medium text-obsidian truncate">{kit.name}</h3>
                  {kit.brand_name && (
                    <p className="text-sm text-ash truncate">{kit.brand_name}</p>
                  )}
                  <p className="mt-1 text-xs text-fog">
                    {new Date(kit.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>

                  {/* Actions */}
                  <div className="mt-4 flex items-center justify-between">
                    <button
                      onClick={() => handleLoadKit(kit)}
                      className="flex items-center gap-1.5 text-sm font-medium text-plum-700 hover:text-plum-900 transition-colors"
                    >
                      <ExternalLink size={13} />
                      Open & edit
                    </button>
                    <button
                      onClick={() => deleteKit.mutate(kit.id)}
                      className="rounded-lg p-1.5 text-ash hover:text-coral-500 hover:bg-coral-50 transition-colors"
                      aria-label="Delete kit"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
