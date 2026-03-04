import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "MyMerchMaker — Turn your ideas into custom products with AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 180,
            width: 120,
            height: 120,
            borderRadius: 24,
            border: "2px solid rgba(255,255,255,0.1)",
            transform: "rotate(15deg)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 140,
            left: 160,
            width: 80,
            height: 80,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.08)",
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
            padding: "60px 80px",
            textAlign: "center",
          }}
        >
          {/* Logo mark */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "rgba(255,255,255,0.15)",
              backdropFilter: "blur(8px)",
              marginBottom: 32,
            }}
          >
            <svg
              width="40"
              height="40"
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
              fontSize: 64,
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
              fontSize: 28,
              fontWeight: 500,
              color: "rgba(255,255,255,0.8)",
              marginTop: 16,
              lineHeight: 1.4,
              display: "flex",
            }}
          >
            Turn your ideas into custom products with AI
          </div>

          {/* Feature pills */}
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 40,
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
                    padding: "10px 22px",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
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
            justifyContent: "space-between",
            padding: "20px 80px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.5)",
              display: "flex",
            }}
          >
            mymerchmaker.com
          </div>
          <div
            style={{
              display: "flex",
              gap: 24,
              fontSize: 14,
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <span style={{ display: "flex" }}>Mugs</span>
            <span style={{ display: "flex" }}>T-Shirts</span>
            <span style={{ display: "flex" }}>Hoodies</span>
            <span style={{ display: "flex" }}>Phone Cases</span>
            <span style={{ display: "flex" }}>Stickers</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
