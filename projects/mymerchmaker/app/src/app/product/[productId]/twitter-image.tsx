import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/printify";
import { APP_NAME } from "@/lib/constants";
import type { PrintifyProduct } from "@/types/product";

export const runtime = "edge";
export const size = { width: 1200, height: 600 };
export const contentType = "image/png";
export const alt = "Product on MyMerchMaker";

/** Infer a category label from the product title for the badge */
function inferCategory(title: string): string {
  const t = title.toLowerCase();
  if (t.includes("mug") || t.includes("cup")) return "Mug";
  if (t.includes("t-shirt") || t.includes("tee") || t.includes("tshirt")) return "T-Shirt";
  if (t.includes("hoodie") || t.includes("sweatshirt")) return "Hoodie";
  if (t.includes("phone") || t.includes("case")) return "Phone Case";
  if (t.includes("tote") || t.includes("bag")) return "Tote Bag";
  if (t.includes("sticker")) return "Sticker";
  if (t.includes("poster") || t.includes("print")) return "Poster";
  return "Product";
}

/** Format cents to display price string */
function fmtPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default async function ProductTwitterImage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;

  let product: PrintifyProduct | null = null;
  try {
    product = (await getProduct(productId)) as PrintifyProduct;
  } catch {
    // DEMO_MODE or API failure — render generic branded image
  }

  const title = product?.title ?? "Custom Product";
  const imageUrl = product?.images[0]?.src;
  const enabledVariants = product?.variants.filter((v) => v.is_enabled) ?? [];
  const prices = enabledVariants.map((v) => v.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
  const variantCount = enabledVariants.length;
  const category = product ? inferCategory(product.title) : "Product";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 30%, #7c3aed 70%, #c026d3 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background decorative elements */}
        <div
          style={{
            position: "absolute",
            top: -80,
            right: -60,
            width: 440,
            height: 440,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -40,
            width: 360,
            height: 360,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            display: "flex",
          }}
        />

        {/* Left side: Product image */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 460,
            height: "100%",
            padding: "30px 10px 30px 45px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 380,
              height: 380,
              borderRadius: 22,
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                width={360}
                height={360}
                style={{
                  objectFit: "contain",
                  padding: 14,
                }}
              />
            ) : (
              <svg
                width="100"
                height="100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(37,99,235,0.3)"
                strokeWidth="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            )}

            {/* Category badge */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                display: "flex",
                alignItems: "center",
                background: "rgba(37,99,235,0.9)",
                borderRadius: 100,
                padding: "5px 12px",
                fontSize: 13,
                fontWeight: 700,
                color: "white",
              }}
            >
              {category}
            </div>
          </div>
        </div>

        {/* Right side: Product info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            padding: "40px 55px 40px 15px",
          }}
        >
          {/* Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 32,
                height: 32,
                borderRadius: 8,
                background: "rgba(255,255,255,0.15)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 2L20 8H28L24 14L28 20H20L16 26L12 20H4L8 14L4 8H12L16 2Z"
                  fill="white"
                  opacity="0.9"
                />
                <circle cx="16" cy="14" r="4" fill="rgba(37,99,235,0.8)" />
              </svg>
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
                display: "flex",
              }}
            >
              {APP_NAME}
            </div>
          </div>

          {/* Product title */}
          <div
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              display: "flex",
              maxWidth: 560,
              overflow: "hidden",
            }}
          >
            {title.length > 50 ? title.slice(0, 50) + "…" : title}
          </div>

          {/* Price */}
          {minPrice > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 6,
                marginTop: 16,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: "white",
                  display: "flex",
                }}
              >
                {minPrice === maxPrice
                  ? fmtPrice(minPrice)
                  : `From ${fmtPrice(minPrice)}`}
              </div>
              {minPrice !== maxPrice && (
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.45)",
                    display: "flex",
                  }}
                >
                  – {fmtPrice(maxPrice)}
                </div>
              )}
            </div>
          )}

          {/* Variants info */}
          {variantCount > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginTop: 12,
                fontSize: 14,
                fontWeight: 500,
                color: "rgba(255,255,255,0.45)",
              }}
            >
              {variantCount} variant{variantCount !== 1 ? "s" : ""} available
            </div>
          )}

          {/* CTA pill */}
          <div style={{ display: "flex", marginTop: 24 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(255,255,255,0.95)",
                borderRadius: 12,
                padding: "12px 24px",
                fontSize: 16,
                fontWeight: 700,
                color: "#1d4ed8",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3l2.5 4.5H20l-4 5 3 6h-5.5L12 22l-1.5-3.5H5l3-6-4-5h5.5L12 3z"
                  fill="#2563eb"
                />
              </svg>
              Customize with AI
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 45px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(0,0,0,0.15)",
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              display: "flex",
            }}
          >
            mymerchmaker.com
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              fontSize: 12,
              color: "rgba(255,255,255,0.3)",
            }}
          >
            <span style={{ display: "flex" }}>AI Designs</span>
            <span style={{ display: "flex" }}>Style Transfer</span>
            <span style={{ display: "flex" }}>Print on Demand</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
