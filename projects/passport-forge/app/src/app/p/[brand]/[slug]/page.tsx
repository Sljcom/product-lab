import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/server";
import { COUNTRIES } from "@/lib/constants";
import type { Product, Profile } from "@/types/database";
import {
  Layers, MapPin, Heart, Leaf, Award, ExternalLink,
} from "lucide-react";

interface PageProps {
  params: Promise<{ brand: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand, slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("name, description, photos, category")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!product) return { title: "Passport Not Found" };

  return {
    title: `${product.name} — Digital Product Passport`,
    description: product.description ?? `Digital Product Passport for ${product.name}`,
    openGraph: {
      title: `${product.name} — Digital Product Passport`,
      description: product.description ?? `View the materials, origin, and sustainability info for ${product.name}`,
      images: product.photos?.[0] ? [product.photos[0]] : undefined,
    },
  };
}

export default async function PassportPage({ params }: PageProps) {
  const { brand, slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*, profiles!products_profile_id_fkey(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!product) notFound();

  const p = product as Product & { profiles: Profile };
  const profile = p.profiles;

  // Determine accent color: use brand's custom color (Pro/Studio) or default
  const isPaid = profile.plan === "pro" || profile.plan === "studio";
  const accentColor = isPaid && profile.brand_accent_color ? profile.brand_accent_color : null;

  // Record scan
  await supabase.from("scans").insert({
    product_id: p.id,
    scanned_at: new Date().toISOString(),
  });

  return (
    <div className="min-h-screen bg-snow">
      {/* Decorative top border */}
      {accentColor ? (
        <div className="h-1" style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}88, ${accentColor})` }} />
      ) : (
        <div className="h-1 bg-gradient-to-r from-forge-teal via-forge-blue to-forge-teal" />
      )}

      <article className="max-w-[680px] mx-auto px-4 py-8 sm:py-12">
        {/* Brand header */}
        {profile && (
          <header className="flex items-center gap-3 mb-8">
            {profile.brand_logo_url && (
              <Image
                src={profile.brand_logo_url}
                alt={profile.brand_name}
                width={40}
                height={40}
                className="rounded-full object-cover border border-cloud"
              />
            )}
            <div>
              <p className="text-sm font-medium text-ink">{profile.brand_name}</p>
              {profile.brand_website && (
                <a
                  href={profile.brand_website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx("text-xs hover:underline flex items-center gap-1", !accentColor && "text-forge-teal")}
                  style={accentColor ? { color: accentColor } : undefined}
                >
                  Visit website <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </header>
        )}

        {/* Product hero */}
        {p.photos[0] != null && (
          <div className="mb-8 rounded-card overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src={p.photos[0]}
                alt={p.name}
                fill
                sizes="680px"
                priority
                className="object-cover"
              />
            </div>
            {p.photos.length > 1 && (
              <div className="flex gap-2 mt-2 overflow-x-auto pb-2">
                {p.photos.slice(1).map((url, i) =>
                  url != null ? (
                    <div key={i} className="relative h-20 w-20 shrink-0">
                      <Image
                        src={url}
                        alt={`${p.name} photo ${i + 2}`}
                        fill
                        sizes="80px"
                        className="rounded-button object-cover border border-cloud"
                      />
                    </div>
                  ) : null,
                )}
              </div>
            )}
          </div>
        )}

        {/* Product name */}
        <h1 className="font-serif text-3xl text-ink mb-2">{p.name}</h1>
        {p.description && (
          <p className="text-base text-charcoal mb-8 leading-relaxed">{p.description}</p>
        )}

        {/* Material composition */}
        {p.materials.length > 0 && (() => {
          const materialColors = getMaterialColors(accentColor);
          return (
          <PassportSection icon={Layers} title="Material Composition" accentColor={accentColor}>
            <div className="mb-4">
              <MaterialBar materials={p.materials} accentColor={accentColor} />
            </div>
            <div className="space-y-2">
              {p.materials.map((m, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: materialColors[i % materialColors.length] }}
                    />
                    <span className="text-charcoal">{m.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate">
                      {COUNTRIES.find((c) => c.code === m.origin_country)?.name}
                    </span>
                    <span className="font-mono text-sm text-ink font-medium">
                      {m.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </PassportSection>
          );
        })()}

        {/* Origin & Story */}
        {(p.manufacturing_country || p.origin_story) && (
          <PassportSection icon={MapPin} title="Origin & Story" accentColor={accentColor}>
            {p.manufacturing_country && (
              <p className="text-sm text-charcoal mb-3">
                <span className="font-medium">Made in:</span>{" "}
                {COUNTRIES.find((c) => c.code === p.manufacturing_country)?.name}
                {p.manufacturing_city && `, ${p.manufacturing_city}`}
              </p>
            )}
            {p.origin_story && (
              <p className="text-sm text-charcoal leading-relaxed whitespace-pre-line">
                {p.origin_story}
              </p>
            )}
          </PassportSection>
        )}

        {/* Care & Maintenance */}
        {p.care_instructions && (
          <PassportSection icon={Heart} title="Care & Maintenance" accentColor={accentColor}>
            {p.care_instructions.preset.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {p.care_instructions.preset.map((preset) => (
                  <span
                    key={preset}
                    className="px-3 py-1 text-xs rounded-pill bg-mist text-charcoal border border-cloud"
                  >
                    {preset.replace(/_/g, " ")}
                  </span>
                ))}
              </div>
            )}
            {p.care_instructions.custom && (
              <p className="text-sm text-charcoal">{p.care_instructions.custom}</p>
            )}
            {p.repair_guidance && (
              <div className="mt-4 pt-4 border-t border-cloud">
                <p className="text-xs font-medium text-slate mb-1">Repair & Maintenance</p>
                <p className="text-sm text-charcoal">{p.repair_guidance}</p>
              </div>
            )}
          </PassportSection>
        )}

        {/* Sustainability */}
        {(p.certifications.length > 0 || p.end_of_life) && (
          <PassportSection icon={Leaf} title="Sustainability" accentColor={accentColor}>
            {p.certifications.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-slate mb-2">Certifications</p>
                <div className="flex flex-wrap gap-2">
                  {p.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-pill bg-success-light text-leaf-green"
                    >
                      <Award className="h-3 w-3" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {p.end_of_life && (
              <div>
                <p className="text-xs font-medium text-slate mb-1">End of Life</p>
                <p className="text-sm text-charcoal">{p.end_of_life}</p>
              </div>
            )}
          </PassportSection>
        )}

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-cloud text-center">
          <p className="text-xs text-slate">
            Digital Product Passport verified by{" "}
            <Link
              href="/"
              className={clsx("hover:underline", !accentColor && "text-forge-teal")}
              style={accentColor ? { color: accentColor } : undefined}
            >
              PassportForge
            </Link>
          </p>
        </footer>
      </article>
    </div>
  );
}

const DEFAULT_MATERIAL_COLORS = ["#62B6CB", "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"];

function getMaterialColors(accentColor: string | null): string[] {
  if (!accentColor) return DEFAULT_MATERIAL_COLORS;
  // Replace the first color with the accent color, keep the rest for variety
  return [accentColor, "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F"];
}

interface MaterialBarProps {
  materials: Product["materials"];
  accentColor: string | null;
}

function MaterialBar({ materials, accentColor }: MaterialBarProps) {
  const total = materials.reduce((s, m) => s + m.percentage, 0);
  const colors = getMaterialColors(accentColor);

  return (
    <div className="flex h-4 rounded-pill overflow-hidden">
      {materials.map((m, i) => (
        <div
          key={i}
          className="transition-all duration-500"
          style={{
            width: `${(m.percentage / Math.max(total, 1)) * 100}%`,
            backgroundColor: colors[i % colors.length],
          }}
        />
      ))}
    </div>
  );
}

interface PassportSectionProps {
  icon: React.ElementType;
  title: string;
  accentColor: string | null;
  children: React.ReactNode;
}

function PassportSection({ icon: Icon, title, accentColor, children }: PassportSectionProps) {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-cloud">
        <Icon
          className={clsx("h-4 w-4", !accentColor && "text-forge-teal")}
          style={accentColor ? { color: accentColor } : undefined}
        />
        <h2 className="font-serif text-lg text-ink">{title}</h2>
      </div>
      {children}
    </section>
  );
}
