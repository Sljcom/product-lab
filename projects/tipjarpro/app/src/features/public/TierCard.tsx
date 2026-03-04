"use client";

import { Check, Users } from "lucide-react";
import clsx from "clsx";
import type { Tier } from "@/types/tier";

interface TierCardProps {
  tier: Tier;
  isPopular?: boolean;
  onSelect: (tier: Tier) => void;
}

export default function TierCard({ tier, isPopular, onSelect }: TierCardProps) {
  return (
    <div
      className={clsx(
        "relative rounded-2xl border bg-white p-6 transition-all duration-200",
        "hover:shadow-[0_4px_16px_0_rgb(0_0_0_/_0.10)] hover:-translate-y-0.5",
        isPopular
          ? "border-indigo-400 ring-2 ring-indigo-500"
          : "border-slate-200 shadow-sm"
      )}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
            Most popular
          </span>
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{tier.name}</h3>
        {tier.description && (
          <p className="mt-1 text-sm text-slate-500">{tier.description}</p>
        )}
      </div>

      <div className="mb-5">
        <span className="font-mono text-3xl font-bold text-slate-900">
          ${tier.price}
        </span>
        <span className="text-sm text-slate-400">/month</span>
      </div>

      {tier.benefits.length > 0 && (
        <ul className="mb-6 space-y-2">
          {tier.benefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              {benefit}
            </li>
          ))}
        </ul>
      )}

      {tier.subscriber_count !== undefined && tier.subscriber_count > 0 && (
        <div className="mb-4 flex items-center gap-1.5 text-xs text-slate-400">
          <Users className="h-3.5 w-3.5" />
          {tier.subscriber_count} {tier.subscriber_count === 1 ? "supporter" : "supporters"}
        </div>
      )}

      <button
        onClick={() => onSelect(tier)}
        className={clsx(
          "w-full rounded-xl py-3 text-sm font-semibold transition-all",
          isPopular
            ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
            : "border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
        )}
      >
        Support for ${tier.price}/mo
      </button>
    </div>
  );
}
