import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export async function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(145deg, #8064ff 0%, #7045e8 50%, #a16aff 100%)",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.3)",
        boxShadow:
          "inset 0 1px 2px rgba(255,255,255,0.3), 0 3px 12px rgba(112,69,232,0.35)",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 35,
          height: 35,
          borderRadius: 999,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.4), transparent 70%)",
          filter: "blur(5px)",
        }}
      />

      {/* Play icon */}
      <svg
        width="25"
        height="25"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          position: "relative",
          filter: "drop-shadow(0 2px 4px rgba(35,15,90,0.4))",
        }}
      >
        <polygon points="6 3 20 12 6 21" fill="#ffffff" />
      </svg>

      {/* Top highlight */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
        }}
      />
    </div>,
    { ...size },
  );
}
