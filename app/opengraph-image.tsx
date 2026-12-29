import { ImageResponse } from "next/og";

export const alt = "Stack Duel: Competitive Coding Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dots = ["#38bdf8", "#a3e635", "#e879f9"];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div style={{ display: "flex", gap: 14 }}>
        {dots.map((color) => (
          <div
            key={color}
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              background: color,
            }}
          />
        ))}
      </div>
      <div style={{ display: "flex", fontSize: 104, letterSpacing: -2 }}>
        STACK DUEL
      </div>
      <div style={{ display: "flex", fontSize: 34, color: "#a1a1aa" }}>
        Real-time coding duels
      </div>
    </div>,
    size,
  );
}
