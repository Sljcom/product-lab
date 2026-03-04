"use client";

import { useState, useMemo } from "react";
import clsx from "clsx";
import { Check, Layers } from "lucide-react";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { toast } from "@/lib/useToast";

interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  svg: string;
}

type TemplateCategory = "quotes" | "patterns" | "nature" | "abstract" | "seasonal";

const CATEGORIES: Array<{ id: TemplateCategory; label: string }> = [
  { id: "quotes", label: "Quotes" },
  { id: "patterns", label: "Patterns" },
  { id: "nature", label: "Nature" },
  { id: "abstract", label: "Abstract" },
  { id: "seasonal", label: "Seasonal" },
];

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const TEMPLATES: Template[] = [
  // Quotes
  {
    id: "q1",
    name: "Best Day Ever",
    category: "quotes",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#F0F9FF"/><text x="200" y="160" text-anchor="middle" font-family="Georgia,serif" font-size="42" font-weight="bold" fill="#1E3A5F">Best Day</text><text x="200" y="220" text-anchor="middle" font-family="Georgia,serif" font-size="42" font-weight="bold" fill="#1E3A5F">Ever</text><line x1="120" y1="250" x2="280" y2="250" stroke="#60A5FA" stroke-width="3"/><circle cx="200" cy="260" r="4" fill="#60A5FA"/></svg>`,
  },
  {
    id: "q2",
    name: "Stay Wild",
    category: "quotes",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FDF2F8"/><text x="200" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="48" font-style="italic" fill="#BE185D">Stay</text><text x="200" y="240" text-anchor="middle" font-family="Arial,sans-serif" font-size="56" font-weight="bold" fill="#9D174D" letter-spacing="8">WILD</text><path d="M140 280 L200 260 L260 280" stroke="#F472B6" stroke-width="2" fill="none"/></svg>`,
  },
  {
    id: "q3",
    name: "Good Vibes",
    category: "quotes",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FFFBEB"/><text x="200" y="165" text-anchor="middle" font-family="Arial,sans-serif" font-size="44" font-weight="bold" fill="#92400E">GOOD</text><text x="200" y="230" text-anchor="middle" font-family="Georgia,serif" font-size="50" font-style="italic" fill="#D97706">Vibes</text><text x="200" y="280" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" fill="#F59E0B" letter-spacing="12">ONLY</text></svg>`,
  },
  {
    id: "q4",
    name: "Dream Big",
    category: "quotes",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#EFF6FF"/><circle cx="200" cy="180" r="70" fill="none" stroke="#93C5FD" stroke-width="2"/><text x="200" y="175" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#1E40AF">Dream</text><text x="200" y="205" text-anchor="middle" font-family="Arial,sans-serif" font-size="32" font-weight="bold" fill="#1E40AF">BIG</text><path d="M130 290 Q200 260 270 290" stroke="#60A5FA" stroke-width="2" fill="none"/></svg>`,
  },
  // Patterns
  {
    id: "p1",
    name: "Geometric Grid",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#F8FAFC"/><g stroke="#94A3B8" stroke-width="1" fill="none">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => `<rect x="${40 + c * 72}" y="${40 + r * 72}" width="48" height="48" rx="4" transform="rotate(${(r + c) * 5} ${64 + c * 72} ${64 + r * 72})"/>`).join("")).join("")}</g><g fill="#3B82F6" opacity="0.15">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (r + c) % 2 === 0 ? `<rect x="${40 + c * 72}" y="${40 + r * 72}" width="48" height="48" rx="4" transform="rotate(${(r + c) * 5} ${64 + c * 72} ${64 + r * 72})"/>` : "").join("")).join("")}</g></svg>`,
  },
  {
    id: "p2",
    name: "Concentric Circles",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FAFAF9"/><g fill="none" stroke-width="1.5">${[180, 150, 120, 90, 60, 30].map((r, i) => `<circle cx="200" cy="200" r="${r}" stroke="${i % 2 === 0 ? "#A78BFA" : "#C4B5FD"}" opacity="${0.4 + i * 0.1}"/>`).join("")}</g><circle cx="200" cy="200" r="8" fill="#7C3AED"/></svg>`,
  },
  {
    id: "p3",
    name: "Diagonal Stripes",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FFF7ED"/><defs><pattern id="ds" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="20" fill="#FDBA74" opacity="0.4"/></pattern></defs><rect width="400" height="400" fill="url(#ds)"/></svg>`,
  },
  {
    id: "p4",
    name: "Polka Dots",
    category: "patterns",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FDF4FF"/><defs><pattern id="pd" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="6" fill="#E879F9" opacity="0.5"/></pattern></defs><rect width="400" height="400" fill="url(#pd)"/></svg>`,
  },
  // Nature
  {
    id: "n1",
    name: "Mountain Sunset",
    category: "nature",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FEF3C7"/><circle cx="300" cy="100" r="40" fill="#FBBF24"/><path d="M0 300 L100 180 L160 240 L220 160 L300 220 L400 150 L400 400 L0 400Z" fill="#065F46" opacity="0.8"/><path d="M0 350 L80 260 L150 300 L240 220 L340 280 L400 240 L400 400 L0 400Z" fill="#047857" opacity="0.9"/><path d="M0 400 L0 340 L100 310 L200 350 L300 320 L400 360 L400 400Z" fill="#064E3B"/></svg>`,
  },
  {
    id: "n2",
    name: "Ocean Wave",
    category: "nature",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#EFF6FF"/><path d="M0 250 Q50 220 100 250 Q150 280 200 250 Q250 220 300 250 Q350 280 400 250 L400 400 L0 400Z" fill="#3B82F6" opacity="0.3"/><path d="M0 280 Q50 250 100 280 Q150 310 200 280 Q250 250 300 280 Q350 310 400 280 L400 400 L0 400Z" fill="#2563EB" opacity="0.4"/><path d="M0 310 Q50 280 100 310 Q150 340 200 310 Q250 280 300 310 Q350 340 400 310 L400 400 L0 400Z" fill="#1D4ED8" opacity="0.5"/><circle cx="200" cy="120" r="50" fill="none" stroke="#BFDBFE" stroke-width="2"/><path d="M180 120 Q200 100 220 120 Q200 140 180 120Z" fill="#BFDBFE" opacity="0.6"/></svg>`,
  },
  {
    id: "n3",
    name: "Pine Trees",
    category: "nature",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#ECFDF5"/><g fill="#166534">${[[80, 0.7], [160, 1], [250, 0.85], [330, 0.65], [120, 0.5], [290, 0.55]].map(([cx, s], i) => { const x = cx as number; const sc = s as number; const by = 380 - i * 5; return `<polygon points="${x},${by - 140 * sc} ${x - 35 * sc},${by - 80 * sc} ${x - 25 * sc},${by - 80 * sc} ${x - 45 * sc},${by - 30 * sc} ${x - 30 * sc},${by - 30 * sc} ${x - 55 * sc},${by} ${x + 55 * sc},${by} ${x + 30 * sc},${by - 30 * sc} ${x + 45 * sc},${by - 30 * sc} ${x + 25 * sc},${by - 80 * sc} ${x + 35 * sc},${by - 80 * sc}" opacity="${0.6 + i * 0.05}"/>`; }).join("")}</g></svg>`,
  },
  {
    id: "n4",
    name: "Starry Night",
    category: "nature",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#1E1B4B"/><g fill="#FDE68A">${[[60, 70, 3], [150, 40, 2], [250, 80, 4], [320, 50, 2.5], [100, 150, 2], [340, 140, 3], [200, 30, 1.5], [50, 200, 2], [300, 200, 1.5], [180, 120, 2.5], [380, 90, 2], [30, 130, 1.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity="${0.5 + Math.random() * 0.5}"/>`).join("")}</g><circle cx="320" cy="100" r="35" fill="#FDE68A" opacity="0.9"/><circle cx="310" cy="90" r="30" fill="#1E1B4B"/><path d="M0 320 Q100 280 200 310 Q300 340 400 300 L400 400 L0 400Z" fill="#312E81" opacity="0.8"/></svg>`,
  },
  // Abstract
  {
    id: "a1",
    name: "Color Splash",
    category: "abstract",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FAFAFA"/><circle cx="150" cy="160" r="80" fill="#3B82F6" opacity="0.25"/><circle cx="260" cy="180" r="90" fill="#EC4899" opacity="0.2"/><circle cx="200" cy="270" r="70" fill="#F59E0B" opacity="0.25"/><circle cx="180" cy="200" r="50" fill="#8B5CF6" opacity="0.2"/></svg>`,
  },
  {
    id: "a2",
    name: "Gradient Wave",
    category: "abstract",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="gw" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7C3AED"/><stop offset="50%" stop-color="#EC4899"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs><rect width="400" height="400" fill="#FAF5FF"/><path d="M0 200 Q100 100 200 200 Q300 300 400 200 L400 400 L0 400Z" fill="url(#gw)" opacity="0.3"/><path d="M0 260 Q100 160 200 260 Q300 360 400 260 L400 400 L0 400Z" fill="url(#gw)" opacity="0.2"/></svg>`,
  },
  {
    id: "a3",
    name: "Neon Rings",
    category: "abstract",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#0F172A"/><circle cx="200" cy="200" r="120" fill="none" stroke="#06B6D4" stroke-width="2" opacity="0.6"/><circle cx="200" cy="200" r="90" fill="none" stroke="#8B5CF6" stroke-width="2" opacity="0.6"/><circle cx="200" cy="200" r="60" fill="none" stroke="#EC4899" stroke-width="2" opacity="0.6"/><circle cx="200" cy="200" r="30" fill="none" stroke="#F59E0B" stroke-width="3" opacity="0.7"/><circle cx="200" cy="200" r="6" fill="#F59E0B"/></svg>`,
  },
  {
    id: "a4",
    name: "Memphis Style",
    category: "abstract",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FFF"/><circle cx="100" cy="100" r="30" fill="#3B82F6" opacity="0.7"/><rect x="280" y="70" width="50" height="50" fill="#F59E0B" opacity="0.7" transform="rotate(15 305 95)"/><polygon points="200,260 230,320 170,320" fill="#EC4899" opacity="0.7"/><line x1="50" y1="250" x2="150" y2="200" stroke="#10B981" stroke-width="4" opacity="0.6"/><circle cx="320" cy="280" r="25" fill="none" stroke="#8B5CF6" stroke-width="3" opacity="0.7"/><rect x="60" y="300" width="40" height="40" fill="none" stroke="#F97316" stroke-width="3" opacity="0.6" rx="2"/><line x1="250" y1="180" x2="350" y2="160" stroke="#06B6D4" stroke-width="3" opacity="0.6" stroke-dasharray="6 4"/></svg>`,
  },
  // Seasonal
  {
    id: "s1",
    name: "Snowflake",
    category: "seasonal",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#EFF6FF"/><g transform="translate(200,200)" stroke="#3B82F6" stroke-width="2.5" fill="none" opacity="0.7">${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})"><line x1="0" y1="0" x2="0" y2="-100"/><line x1="0" y1="-60" x2="20" y2="-80"/><line x1="0" y1="-60" x2="-20" y2="-80"/><line x1="0" y1="-35" x2="12" y2="-50"/><line x1="0" y1="-35" x2="-12" y2="-50"/></g>`).join("")}</g><g fill="#BFDBFE" opacity="0.4">${[[50, 60, 4], [340, 80, 3], [70, 300, 3], [330, 320, 4], [180, 50, 2.5], [250, 350, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></svg>`,
  },
  {
    id: "s2",
    name: "Spring Bloom",
    category: "seasonal",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FDF2F8"/>${[[100, 120, "#F9A8D4"], [200, 200, "#F472B6"], [300, 150, "#FBCFE8"], [150, 300, "#F9A8D4"], [280, 290, "#F472B6"]].map(([x, y, c]) => `<g transform="translate(${x},${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-16" rx="10" ry="18" fill="${c}" opacity="0.7" transform="rotate(${a})"/>`).join("")}<circle r="7" fill="#FBBF24"/></g>`).join("")}<g stroke="#86EFAC" stroke-width="2" fill="none" opacity="0.5"><path d="M100 120 Q90 200 100 350"/><path d="M200 200 Q210 280 200 380"/><path d="M300 150 Q290 250 300 370"/></g></svg>`,
  },
  {
    id: "s3",
    name: "Autumn Leaves",
    category: "seasonal",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FFFBEB"/>${[[80, 100, "#F97316", 0.8, 0], [250, 80, "#DC2626", 0.7, 30], [180, 220, "#D97706", 0.75, -15], [320, 200, "#B91C1C", 0.65, 45], [100, 320, "#EA580C", 0.7, -20], [300, 320, "#F59E0B", 0.8, 10]].map(([x, y, c, o, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,-25 Q15,-15 10,0 Q15,10 0,25 Q-15,10 -10,0 Q-15,-15 0,-25Z" fill="${c}" opacity="${o}"/><line x1="0" y1="-20" x2="0" y2="20" stroke="${c}" stroke-width="1" opacity="${Number(o) - 0.2}"/></g>`).join("")}</svg>`,
  },
  {
    id: "s4",
    name: "Summer Sun",
    category: "seasonal",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#FFFBEB"/><circle cx="200" cy="200" r="60" fill="#FBBF24"/><g stroke="#F59E0B" stroke-width="4" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const rad = a * Math.PI / 180; const x1 = 200 + 80 * Math.cos(rad); const y1 = 200 + 80 * Math.sin(rad); const x2 = 200 + 110 * Math.cos(rad); const y2 = 200 + 110 * Math.sin(rad); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" opacity="0.7"/>`; }).join("")}</g><circle cx="185" cy="190" r="5" fill="#F59E0B" opacity="0.5"/><circle cx="215" cy="190" r="5" fill="#F59E0B" opacity="0.5"/><path d="M185 210 Q200 225 215 210" fill="none" stroke="#F59E0B" stroke-width="3" opacity="0.5"/></svg>`,
  },
];

export function DesignTemplates() {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory>("quotes");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);

  const filtered = useMemo(
    () => TEMPLATES.filter((t) => t.category === activeCategory),
    [activeCategory]
  );

  const handleSelect = (template: Template) => {
    setSelectedId(template.id);
    const dataUrl = svgToDataUrl(template.svg);
    setDesignImage(dataUrl, false);

    // Save to design history
    addHistoryEntry({
      imageUrl: dataUrl,
      thumbnailUrl: dataUrl,
      label: template.name,
      isAiGenerated: false,
      aiPrompt: null,
      aiStyle: null,
    });

    toast.success(`"${template.name}" template applied`);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Layers className="h-4 w-4" />
        <span>Pick a template to get started quickly</span>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setActiveCategory(cat.id);
              setSelectedId(null);
            }}
            className={clsx(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              activeCategory === cat.id
                ? "bg-brand-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Template grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map((template) => {
          const isSelected = selectedId === template.id;
          return (
            <button
              key={template.id}
              onClick={() => handleSelect(template)}
              className={clsx(
                "group relative overflow-hidden rounded-xl border-2 transition-all",
                isSelected
                  ? "border-brand-500 ring-2 ring-brand-500/30"
                  : "border-gray-200 hover:border-brand-300 hover:shadow-md dark:border-gray-700 dark:hover:border-brand-400"
              )}
            >
              <div
                className="aspect-square w-full bg-cover bg-center transition-transform group-hover:scale-105"
                style={{ backgroundImage: `url(${svgToDataUrl(template.svg)})` }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-3 py-2">
                <span className="text-xs font-medium text-white">{template.name}</span>
              </div>
              {isSelected && (
                <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedId && (
        <p className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
          <Check className="h-3.5 w-3.5" />
          Template applied to canvas
        </p>
      )}
    </div>
  );
}
