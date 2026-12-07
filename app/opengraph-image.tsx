import { ImageResponse } from "next/og";

export const alt = "Farm Out · Global talent. Real impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#122423",
          padding: 72,
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        <svg
          viewBox="-0.7 0 77.6 100"
          width={520}
          height={670}
          style={{ position: "absolute", right: -90, top: 40 }}
        >
          <path fill="#1B3331" d="M 0.97 51.79 C 0.08 28.57 9.01 3.57 32.22 0.36 L 76.87 0 C 71.51 12.5 62.58 22.32 44.72 24.11 C 25.08 25.89 10.79 31.25 0.97 51.79 Z" />
          <path fill="#1B3331" d="M 0.08 100 C -0.63 71.43 2.94 39.64 29.54 35 L 69.72 34.29 C 66.15 50 57.22 59.82 35.79 61.61 C 22.4 62.86 18.83 71.43 17.94 82.14 C 17.4 90.18 10.79 96.43 0.08 100 Z" />
        </svg>
        <svg viewBox="-0.7 0 77.6 100" width={62} height={80}>
          <path fill="#F5F2ED" d="M 0.97 51.79 C 0.08 28.57 9.01 3.57 32.22 0.36 L 76.87 0 C 71.51 12.5 62.58 22.32 44.72 24.11 C 25.08 25.89 10.79 31.25 0.97 51.79 Z" />
          <path fill="#869485" d="M 0.08 100 C -0.63 71.43 2.94 39.64 29.54 35 L 69.72 34.29 C 66.15 50 57.22 59.82 35.79 61.61 C 22.4 62.86 18.83 71.43 17.94 82.14 C 17.4 90.18 10.79 96.43 0.08 100 Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1, letterSpacing: -2 }}>
          <span style={{ color: "#F5F2ED" }}>Global talent.</span>
          <span style={{ color: "#869485" }}>Real impact.</span>
        </div>
        <div style={{ display: "flex", color: "#A3AFA2", fontSize: 22, letterSpacing: 4, fontFamily: "sans-serif" }}>
          FARM OUT · PEOPLE BEYOND BORDERS
        </div>
      </div>
    ),
    size,
  );
}
