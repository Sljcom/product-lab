import type { Metadata } from "next";
import { Lock } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Premium Packs",
  description: "Download premium themed printable packs with custom illustrations, richer designs, and matching sets for any occasion.",
};

const packs = [
  { slug: "unicorn-party", name: "Unicorn Party Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Coloring Page", "Party Invitation"], colors: "#F9A8C9" },
  { slug: "minecraft-birthday", name: "Minecraft Birthday Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Activity Sheet", "Party Invitation"], colors: "#5A7C3E" },
  { slug: "dinosaur-adventure", name: "Dinosaur Adventure Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Fact Sheet", "Party Invitation"], colors: "#7CAE8F" },
  { slug: "space-explorer", name: "Space Explorer Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Activity Sheet", "Certificate"], colors: "#93C5FD" },
  { slug: "ocean-party", name: "Ocean Party Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Coloring Page", "Party Invitation"], colors: "#67C7EB" },
  { slug: "halloween-spooky", name: "Halloween Spooky Pack", price: 2.99, items: ["Bingo Card", "Word Search", "Activity Sheet", "Party Invitation"], colors: "#C4721A" },
];

export default function PacksPage() {
  return (
    <>
      <Navbar />
      <main className="py-20">
        <Container>
          <div className="text-center mb-14">
            <h1 className="font-heading font-bold text-4xl text-brand-charcoal mb-4">
              Premium Printable Packs
            </h1>
            <p className="text-stone-600 font-sans text-lg max-w-xl mx-auto">
              Beautifully illustrated matching sets — bingo cards, word searches,
              coloring pages, and party invitations all in one theme.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {packs.map((pack) => (
              <Card key={pack.slug} hover padding="none">
                {/* Pack color preview */}
                <div
                  className="h-32 rounded-t-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${pack.colors}30` }}
                >
                  <div className="flex gap-2 opacity-60">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-12 h-14 rounded-lg"
                        style={{ backgroundColor: pack.colors, opacity: 0.7 + i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-heading font-semibold text-lg text-brand-charcoal leading-tight">
                      {pack.name}
                    </h3>
                    <span className="font-heading font-bold text-brand-coral text-lg flex-shrink-0 ml-2">
                      ${pack.price}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {pack.items.map((item) => (
                      <Badge key={item} variant="default">{item}</Badge>
                    ))}
                  </div>

                  <Link href={`/packs/${pack.slug}`}>
                    <Button variant="primary" size="sm" className="w-full">
                      <Lock size={14} className="mr-2" />
                      Get This Pack — ${pack.price}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-stone-500 font-sans text-sm mb-4">
              Or create unlimited custom printables with Teacher Pro
            </p>
            <Link href="/pricing">
              <Button variant="outline">View Teacher Pro Pricing</Button>
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
