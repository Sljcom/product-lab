import { Link } from "react-router-dom";
import { Leaf, Heart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1
        className="text-3xl font-extrabold text-meadow-700 mb-4"
        style={{ fontFamily: "Nunito, sans-serif" }}
      >
        About FarmStack
      </h1>
      <p className="text-soil-600 leading-relaxed mb-8">
        FarmStack is a cozy browser farming game built for people who remember why farming games were fun
        — before energy timers, pay-to-win mechanics, and aggressive monetization ruined the genre.
      </p>

      <div className="grid gap-4 mb-8">
        <div className="rounded-2xl border border-meadow-200 bg-meadow-50 p-5 flex gap-4">
          <Leaf className="size-6 text-meadow-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-soil-700 mb-1" style={{ fontFamily: "Nunito, sans-serif" }}>
              No energy timers. Ever.
            </h2>
            <p className="text-sm text-soil-500">
              Plant when you want, harvest when you want. Close the tab and come back tomorrow —
              your crops will be patiently waiting.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-harvest-200 bg-harvest-50 p-5 flex gap-4">
          <Heart className="size-6 text-harvest-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-soil-700 mb-1" style={{ fontFamily: "Nunito, sans-serif" }}>
              Cosmetics-only shop
            </h2>
            <p className="text-sm text-soil-500">
              The shop has decorations, seed packs, and themes. Nothing in it makes you farm faster.
              You can play forever and never spend a penny.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5 flex gap-4">
          <ShieldCheck className="size-6 text-sky-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-soil-700 mb-1" style={{ fontFamily: "Nunito, sans-serif" }}>
              Privacy-first
            </h2>
            <p className="text-sm text-soil-500">
              Your farm is saved in your own browser. No account required. No tracking without consent.
              No emails, no notifications, no data sold — ever.
            </p>
          </div>
        </div>
      </div>

      <Link to="/">
        <Button variant="harvest" size="lg">Back to my farm</Button>
      </Link>
    </div>
  );
}
