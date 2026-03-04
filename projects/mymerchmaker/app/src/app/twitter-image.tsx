import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "MyMerchMaker — Turn your ideas into custom products with AI";
export const size = { width: 1200, height: 600 };
export const contentType = "image/png";

export default async function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 35%, #7c3aed 65%, #c026d3 100%)",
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
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            left: -40,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            display: "flex",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            padding: "40px 80px",
            textAlign: "center",
          }}
        >
          {/* Logo mark */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 60,
              height: 60,
              borderRadius: 16,
              background: "rgba(255,255,255,0.15)",
              marginBottom: 24,
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M16 2L20 8H28L24 14L28 20H20L16 26L12 20H4L8 14L4 8H12L16 2Z"
                fill="white"
                opacity="0.9"
              />
              <circle cx="16" cy="14" r="4" fill="rgba(37,99,235,0.8)" />
            </svg>
          </div>

          {/* App name */}
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            MyMerchMaker
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              color: "rgba(255,255,255,0.8)",
              marginTop: 12,
              display: "flex",
            }}
          >
            Turn your ideas into custom products with AI
          </div>

          {/* Feature pills */}
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 32,
            }}
          >
            {["AI Designs", "Style Transfer", "Print on Demand"].map(
              (feature) => (
                <div
                  key={feature}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(255,255,255,0.12)",
                    borderRadius: 100,
                    padding: "8px 20px",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: feature === "AI Designs"
                        ? "#60a5fa"
                        : feature === "Style Transfer"
                          ? "#e879f9"
                          : "#34d399",
                      display: "flex",
                    }}
                  />
                  {feature}
                </div>
              )
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px 80px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.45)",
              display: "flex",
            }}
          >
            mymerchmaker.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
