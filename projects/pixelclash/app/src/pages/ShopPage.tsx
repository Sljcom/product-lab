import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ShoppingBag, Palette, Frame, Crown, Sparkles } from "lucide-react";

const SAMPLE_ITEMS = [
  {
    id: "neon-night",
    type: "palette" as const,
    name: "Neon Night",
    description: "Electric neons on a dark canvas. Perfect for cyberpunk art.",
    price_cents: 299,
  },
  {
    id: "pastel-dream",
    type: "palette" as const,
    name: "Pastel Dream",
    description: "Soft, muted tones for gentle and cozy pixel art.",
    price_cents: 299,
  },
  {
    id: "retro-console",
    type: "palette" as const,
    name: "Retro Console",
    description: "Classic 8-bit color palette inspired by vintage consoles.",
    price_cents: 199,
  },
  {
    id: "gold-frame",
    type: "frame" as const,
    name: "Gold Frame",
    description: "Wrap your pixel art in a gleaming golden border.",
    price_cents: 399,
  },
  {
    id: "grandmaster-title",
    type: "title" as const,
    name: "Grandmaster",
    description: "The rarest title. Prove you are the best.",
    price_cents: 0,
  },
] as const;

const ICON: Record<string, React.ElementType> = {
  palette: Palette,
  frame: Frame,
  title: Crown,
};

export function ShopPage() {
  return (
    <AppLayout>
      <PageTransition>
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber/10 rounded-lg">
              <ShoppingBag className="text-amber" size={22} />
            </div>
            <div>
              <h1 className="font-pixel text-xl text-white">SHOP</h1>
              <p className="text-ash text-sm font-sans">
                Unlock unique palettes, frames, and titles
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SAMPLE_ITEMS.map((item) => {
              const ItemIcon = ICON[item.type] ?? ShoppingBag;
              const priceDisplay =
                item.price_cents === 0 ? "Free" : `$${(item.price_cents / 100).toFixed(2)}`;

              return (
                <Card
                  key={item.id}
                  className="flex flex-col gap-3 hover:border-amber/30 transition-colors"
                >
                  <div className="aspect-square max-h-28 bg-void/50 rounded-lg flex items-center justify-center border border-dim">
                    <ItemIcon className="text-amber/50" size={48} />
                  </div>

                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-white text-sm font-sans">{item.name}</p>
                    <p className="text-fog text-xs font-sans">{item.description}</p>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-dim">
                    <span className="font-pixel text-xs text-amber">{priceDisplay}</span>
                    <Button variant="outline" size="sm">
                      {item.price_cents === 0 ? "Claim" : "Buy"}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <Card className="border-dashed border-dim/50 text-center py-8">
            <Sparkles className="text-amber/40 mx-auto mb-2" size={28} />
            <p className="text-fog text-sm font-sans">More items coming every week.</p>
            <p className="text-fog text-xs font-sans mt-1">
              Win matches and rank up to unlock exclusive cosmetics.
            </p>
          </Card>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
