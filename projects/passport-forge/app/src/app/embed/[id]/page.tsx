import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/server";
import { COUNTRIES } from "@/lib/constants";
import type { Product, Profile } from "@/types/database";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ theme?: string; sections?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("name")
    .eq("id", id)
    .eq("status", "published")
    .single();

  return {
    title: product ? `${product.name} — Product Passport` : "Passport Not Found",
    robots: { index: false, follow: false },
  };
}

export default async function EmbedPage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const { theme = "light", sections = "materials,origin,care,sustainability" } = await searchParams;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*, profiles!products_profile_id_fkey(*)")
    .eq("id", id)
    .eq("status", "published")
    .single();

  if (!product) notFound();

  const p = product as Product & { profiles: Profile };
  const profile = p.profiles;

  const isPaid = profile.plan === "pro" || profile.plan === "studio";
  const accentColor = isPaid && profile.brand_accent_color ? profile.brand_accent_color : null;
  const isDark = theme === "dark";

  const enabledSections = new Set(sections.split(",").map((s) => s.trim()));

  // Record embed view as a scan
  await supabase.from("scans").insert({
    product_id: p.id,
    scanned_at: new Date().toISOString(),
  });

  const brandSlug = profile.brand_name.toLowerCase().replace(/\s+/g, "-");
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const fullPassportUrl = `${baseUrl}/p/${brandSlug}/${p.slug}`;

  return (
    <div
      className={clsx(
        "min-h-screen p-4",
        isDark ? "bg-[#1a1a2e] text-[#e5e7eb]" : "bg-white text-[#1a1a2e]"
      )}
    >
      <div className="max-w-[560px] mx-auto">
        {/* Accent top border */}
        {accentColor ? (
          <div className="h-0.5 rounded-t-md mb-4" style={{ backgroundColor: accentColor }} />
        ) : (
          <div className="h-0.5 rounded-t-md mb-4 bg-gradient-to-r from-[#62B6CB] via-[#1B4965] to-[#62B6CB]" />
        )}

        {/* Brand + Product header */}
        <div className="flex items-start gap-3 mb-4">
          {p.photos[0] != null && (
            <div className="relative h-16 w-16 shrink-0 rounded-lg overflow-hidden">
              <Image
                src={p.photos[0]}
                alt={p.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            {profile.brand_name && (
              <p
                className={clsx(
                  "text-[11px] font-medium uppercase tracking-wider mb-0.5",
                  isDark ? "text-[#9ca3af]" : "text-[#6B7280]"
                )}
              >
                {profile.brand_name}
              </p>
            )}
            <h1
              className="text-lg font-bold leading-tight"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              {p.name}
            </h1>
            {p.category && (
              <p
                className={clsx(
                  "text-xs capitalize mt-0.5",
                  isDark ? "text-[#9ca3af]" : "text-[#6B7280]"
                )}
              >
                {p.category}
              </p>
            )}
          </div>
        </div>

        {/* Material Composition */}
        {enabledSections.has("materials") && p.materials.length > 0 && (
          <EmbedSection
            title="Materials"
            accentColor={accentColor}
            isDark={isDark}
          >
            <div className="mb-3">
              <div className="flex h-2.5 rounded-full overflow-hidden">
                {p.materials.map((m, i) => {
                  const total = p.materials.reduce((s, mat) => s + mat.percentage, 0);
                  const colors = accentColor
                    ? [accentColor, "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"]
                    : ["#62B6CB", "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"];
                  return (
                    <div
                      key={i}
                      style={{
                        width: `${(m.percentage / Math.max(total, 1)) * 100}%`,
                        backgroundColor: colors[i % colors.length],
                      }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="space-y-1">
              {p.materials.map((m, i) => {
                const colors = accentColor
                  ? [accentColor, "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"]
                  : ["#62B6CB", "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"];
                return (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: colors[i % colors.length] }}
                      />
                      <span>{m.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {m.origin_country && (
                        <span className={isDark ? "text-[#9ca3af]" : "text-[#6B7280]"}>
                          {COUNTRIES.find((c) => c.code === m.origin_country)?.name}
                        </span>
                      )}
                      <span className="font-mono font-medium">{m.percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </EmbedSection>
        )}

        {/* Origin */}
        {enabledSections.has("origin") && (p.manufacturing_country || p.origin_story) && (
          <EmbedSection title="Origin" accentColor={accentColor} isDark={isDark}>
            {p.manufacturing_country && (
              <p className="text-xs mb-1">
                <span className="font-medium">Made in:</span>{" "}
                {COUNTRIES.find((c) => c.code === p.manufacturing_country)?.name}
                {p.manufacturing_city && `, ${p.manufacturing_city}`}
              </p>
            )}
            {p.origin_story && (
              <p
                className={clsx(
                  "text-xs leading-relaxed line-clamp-3",
                  isDark ? "text-[#d1d5db]" : "text-[#3D3D4F]"
                )}
              >
                {p.origin_story}
              </p>
            )}
          </EmbedSection>
        )}

        {/* Care */}
        {enabledSections.has("care") && p.care_instructions && (
          <EmbedSection title="Care" accentColor={accentColor} isDark={isDark}>
            {p.care_instructions.preset.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {p.care_instructions.preset.map((preset) => (
                  <span
                    key={preset}
                    className={clsx(
                      "px-2 py-0.5 text-[10px] rounded-full",
                      isDark
                        ? "bg-[#2a2a3e] text-[#d1d5db]"
                        : "bg-[#F3F4F6] text-[#3D3D4F]"
                    )}
                  >
                    {preset.replace(/_/g, " ")}
                  </span>
                ))}
              </div>
            )}
          </EmbedSection>
        )}

        {/* Sustainability */}
        {enabledSections.has("sustainability") && p.certifications.length > 0 && (
          <EmbedSection title="Sustainability" accentColor={accentColor} isDark={isDark}>
            <div className="flex flex-wrap gap-1.5">
              {p.certifications.map((cert) => (
                <span
                  key={cert}
                  className={clsx(
                    "inline-flex items-center gap-1 px-2 py-0.5 text-[10px] rounded-full font-medium",
                    isDark
                      ? "bg-[#1a3d2e] text-[#6ee7b7]"
                      : "bg-[#ECFDF5] text-[#2D6A4F]"
                  )}
                >
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z" />
                  </svg>
                  {cert}
                </span>
              ))}
            </div>
          </EmbedSection>
        )}

        {/* Footer — view full passport link */}
        <div
          className={clsx(
            "mt-4 pt-3 border-t flex items-center justify-between",
            isDark ? "border-[#2a2a3e]" : "border-[#E5E7EB]"
          )}
        >
          <a
            href={fullPassportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              "text-[11px] font-medium hover:underline transition-colors",
              !accentColor && "text-[#62B6CB]"
            )}
            style={accentColor ? { color: accentColor } : undefined}
          >
            View full passport &rarr;
          </a>
          {(!isPaid || !accentColor) && (
            <a
              href={baseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "text-[10px]",
                isDark ? "text-[#6B7280]" : "text-[#9ca3af]"
              )}
            >
              Powered by PassportForge
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

interface EmbedSectionProps {
  title: string;
  accentColor: string | null;
  isDark: boolean;
  children: React.ReactNode;
}

function EmbedSection({ title, accentColor, isDark, children }: EmbedSectionProps) {
  return (
    <div
      className={clsx(
        "mb-3 pb-3 border-b",
        isDark ? "border-[#2a2a3e]" : "border-[#E5E7EB]"
      )}
    >
      <h2
        className={clsx(
          "text-[11px] font-semibold uppercase tracking-wider mb-2",
          !accentColor && (isDark ? "text-[#62B6CB]" : "text-[#1B4965]")
        )}
        style={accentColor ? { color: accentColor } : undefined}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
