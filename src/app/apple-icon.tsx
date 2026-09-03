import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          width: "100%",
          height: "100%",
          background: "#151615",
        }}
      >
        <div style={{ width: 18, height: 18, borderRadius: 99, background: "#f8f8f5" }} />
        <div style={{ width: 24, height: 24, borderRadius: 99, background: "#e8674a" }} />
        <div style={{ width: 18, height: 18, borderRadius: 99, background: "#f8f8f5" }} />
      </div>
    ),
    size,
  );
}
