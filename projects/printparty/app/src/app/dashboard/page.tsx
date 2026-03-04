import type { Metadata } from "next";
import { Plus, BookOpen, Zap } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your saved word lists and Teacher Pro subscription.",
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="py-12">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-heading font-bold text-3xl text-brand-charcoal">
                My Dashboard
              </h1>
              <p className="text-stone-500 font-sans text-sm mt-1">
                Manage your saved word lists
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="free">Free Plan</Badge>
              <Link href="/pricing">
                <Button variant="primary" size="sm">
                  <Zap size={14} className="mr-1.5" />
                  Upgrade to Pro
                </Button>
              </Link>
            </div>
          </div>

          {/* Usage meter */}
          <Card className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-brand-coral" />
                <span className="font-sans font-semibold text-brand-charcoal text-sm">
                  Monthly Generations
                </span>
              </div>
              <span className="text-sm font-sans text-stone-500">0 / 5 used</span>
            </div>
            <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand-coral rounded-full transition-all"
                style={{ width: "0%" }}
              />
            </div>
            <p className="text-xs text-stone-400 font-sans mt-2">
              Resets on the 1st of each month. Upgrade for unlimited.
            </p>
          </Card>

          {/* Saved word lists */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-xl text-brand-charcoal">
                Saved Word Lists
              </h2>
              <Button variant="ghost" size="sm">
                <Plus size={16} className="mr-1.5" />
                New List
              </Button>
            </div>

            {/* Empty state */}
            <Card className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-peach flex items-center justify-center mb-4">
                <BookOpen size={28} className="text-brand-coral" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-brand-charcoal mb-2">
                No saved word lists yet
              </h3>
              <p className="text-stone-500 font-sans text-sm mb-6 max-w-xs">
                Save your custom word lists to reuse them across multiple
                printables without retyping.
              </p>
              <Link href="/create">
                <Button variant="primary" size="sm">
                  <Plus size={16} className="mr-1.5" />
                  Create Your First Printable
                </Button>
              </Link>
            </Card>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
