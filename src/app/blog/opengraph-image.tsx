import { ImageResponse } from "next/og";

export const alt = "XLEAD blog by ForScale — B2B lead data guides";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function BlogOpenGraphImage() {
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
          background: "#151615",
          color: "#f8f8f5",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#e8674a",
          }}
        >
          XLEAD blog
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 920,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 520,
              letterSpacing: "-0.045em",
              lineHeight: 1.08,
            }}
          >
            B2B lead data, compared clearly.
          </div>
          <div style={{ fontSize: 28, color: "#a8aaa6", lineHeight: 1.35 }}>
            Apollo alternatives, sourcing guides, and practical outbound for lean teams.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a8aaa6" }}>
          <span>xlead.app/blog</span>
          <span>by ForScale</span>
        </div>
      </div>
    ),
    size,
  );
}
