import { ImageResponse } from "next/og";

export const alt = "ForScale — AI that works inside your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          background: "#f8f8f5",
          color: "#151615",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              width: 56,
              height: 56,
              borderRadius: 10,
              background: "#151615",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 99, background: "#f8f8f5" }} />
            <div style={{ width: 10, height: 10, borderRadius: 99, background: "#e8674a" }} />
            <div style={{ width: 8, height: 8, borderRadius: 99, background: "#f8f8f5" }} />
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            ForScale
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 520,
              letterSpacing: "-0.05em",
              lineHeight: 1.05,
            }}
          >
            AI that works inside your business.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#4a4d49",
              lineHeight: 1.35,
              maxWidth: 820,
            }}
          >
            Odoo AI, automation, data dashboards and intelligent websites for SMEs.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#6f726e",
          }}
        >
          <span>forscale.ai</span>
          <span>Practical systems, not generic consulting</span>
        </div>
      </div>
    ),
    size,
  );
}
