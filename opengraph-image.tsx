
import { ImageResponse } from "next/og";

export const alt = "Mohammadreza Mirshekar - AI Engineer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#080d1b",
          color: "white",
          fontFamily: "Arial",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "8px",
            background: "linear-gradient(90deg, #38bdf8, #8b5cf6)",
          }}
        />

        <div
          style={{
            color: "#38bdf8",
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 5,
            marginBottom: 35,
          }}
        >
          PORTFOLIO / 2026
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -2,
          }}
        >
          Mohammadreza
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -2,
            background: "linear-gradient(90deg, #38bdf8, #a78bfa)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Mirshekar
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "#cbd5e1",
          }}
        >
          AI Engineer
        </div>

        <div
          style={{
            marginTop: 35,
            fontSize: 21,
            color: "#94a3b8",
          }}
        >
          Artificial Intelligence · Machine Learning · AI Agents
        </div>

        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: 55,
            fontSize: 20,
            color: "#64748b",
          }}
        >
          Building Intelligent Systems
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
