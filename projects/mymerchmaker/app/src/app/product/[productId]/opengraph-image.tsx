import { ImageResponse } from "next/og";
import { getProduct } from "@/lib/printify";
import { APP_NAME } from "@/lib/constants";
import type { PrintifyProduct } from "@/types/product";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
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

export default async function ProductOGImage({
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

  // Compute product data
  const title = product?.title ?? "Custom Product";
  const imageUrl = product?.images[0]?.src;
  const enabledVariants = product?.variants.filter((v) => v.is_enabled) ?? [];
  const prices = enabledVariants.map((v) => v.price);
  const minPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) : 0;
  const variantCount = enabledVariants.length;
  const category = product ? inferCategory(product.title) : "Product";

  const priceLabel =
    minPrice > 0 && maxPrice > 0
      ? minPrice === maxPrice
        ? fmtPrice(minPrice)
        : `${fmtPrice(minPrice)} – ${fmtPrice(maxPrice)}`
      : "";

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
            top: -100,
            right: -80,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -60,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.03)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 80,
            left: "50%",
            width: 160,
            height: 160,
            borderRadius: 32,
            border: "2px solid rgba(255,255,255,0.06)",
            transform: "rotate(20deg)",
            display: "flex",
          }}
        />

        {/* Left side: Product image */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 480,
            height: "100%",
            padding: "40px 20px 40px 50px",
            position: "relative",
          }}
        >
          {/* Image container with white background */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 400,
              height: 400,
              borderRadius: 24,
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={title}
                width={380}
                height={380}
                style={{
                  objectFit: "contain",
                  padding: 16,
                }}
              />
            ) : (
              /* Placeholder icon when no image */
              <svg
                width="120"
                height="120"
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

            {/* Category badge on the image card */}
            <div
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(37,99,235,0.9)",
                borderRadius: 100,
                padding: "6px 14px",
                fontSize: 14,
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
            padding: "50px 60px 50px 20px",
          }}
        >
          {/* Brand badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
            }}
          >
            {/* Logo mark */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "rgba(255,255,255,0.15)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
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
                fontSize: 16,
                fontWeight: 600,
                color: "rgba(255,255,255,0.6)",
                letterSpacing: "0.04em",
                display: "flex",
              }}
            >
              {APP_NAME}
            </div>
          </div>

          {/* Product title */}
          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              display: "flex",
              maxWidth: 580,
              overflow: "hidden",
            }}
          >
            {title.length > 50 ? title.slice(0, 50) + "…" : title}
          </div>

          {/* Price */}
          {priceLabel && (
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 8,
                marginTop: 20,
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "white",
                  display: "flex",
                }}
              >
                {minPrice === maxPrice ? fmtPrice(minPrice) : `From ${fmtPrice(minPrice)}`}
              </div>
              {minPrice !== maxPrice && (
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.5)",
                    display: "flex",
                  }}
                >
                  – {fmtPrice(maxPrice)}
                </div>
              )}
            </div>
          )}

          {/* Variant count + customize CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginTop: 28,
            }}
          >
            {variantCount > 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 15,
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="2"
                >
                  <path d="M12 3v18M3 12h18" />
                </svg>
                {variantCount} variant{variantCount !== 1 ? "s" : ""} available
              </div>
            )}
          </div>

          {/* CTA pill */}
          <div
            style={{
              display: "flex",
              marginTop: 32,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(255,255,255,0.95)",
                borderRadius: 14,
                padding: "14px 28px",
                fontSize: 18,
                fontWeight: 700,
                color: "#1d4ed8",
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
            padding: "14px 50px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(0,0,0,0.15)",
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.4)",
              display: "flex",
            }}
          >
            mymerchmaker.com
          </div>
          <div
            style={{
              display: "flex",
              gap: 20,
              fontSize: 13,
              color: "rgba(255,255,255,0.3)",
            }}
          >
            <span style={{ display: "flex" }}>AI Designs</span>
            <span style={{ display: "flex" }}>Style Transfer</span>
            <span style={{ display: "flex" }}>Print on Demand</span>
            <span style={{ display: "flex" }}>Free Shipping $50+</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
