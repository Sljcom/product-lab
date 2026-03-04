import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/features/auth/AuthProvider";
import type { BrandKit } from "@/features/brand-kit/types";
import type { PaletteJson, FontsJson, AestheticTag } from "@/types/supabase";

export function useSavedKits() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const query = useQuery({
    queryKey: ["saved-kits", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("brand_kits")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data;
    },
    enabled: !!user,
  });

  const saveKit = useMutation({
    mutationFn: async ({
      kit,
      name,
    }: {
      kit: BrandKit;
      name: string;
    }) => {
      if (!user) throw new Error("Must be logged in to save kits");

      const paletteJson: PaletteJson = {
        primary: kit.colors.find((c) => c.role === "primary")?.hex ?? "#000",
        secondary: kit.colors.find((c) => c.role === "secondary")?.hex ?? "#000",
        accent: kit.colors.find((c) => c.role === "accent")?.hex ?? "#000",
        neutralLight: kit.colors.find((c) => c.role === "neutralLight")?.hex ?? "#FFF",
        neutralDark: kit.colors.find((c) => c.role === "neutralDark")?.hex ?? "#333",
        raw: kit.colors.map((c) => c.hex),
      };

      const fontsJson: FontsJson | null = kit.selectedPairing
        ? {
            heading: kit.selectedPairing.heading,
            body: kit.selectedPairing.body,
            headingWeight: kit.selectedPairing.headingWeight,
            bodyWeight: kit.selectedPairing.bodyWeight,
            pairingId: kit.selectedPairing.id,
          }
        : null;

      if (!fontsJson) throw new Error("Please select a font pairing first");

      const { data, error } = await supabase
        .from("brand_kits")
        .insert({
          user_id: user.id,
          name,
          palette_json: paletteJson,
          fonts_json: fontsJson,
          aesthetic_tag: kit.aestheticTag as AestheticTag,
          brand_name: kit.brandName || null,
        })
        .select()
        .single();

      if (error) throw new Error(error.message);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saved-kits"] }),
  });

  const deleteKit = useMutation({
    mutationFn: async (kitId: string) => {
      const { error } = await supabase
        .from("brand_kits")
        .delete()
        .eq("id", kitId);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saved-kits"] }),
  });

  return { query, saveKit, deleteKit };
}
