import { ImageResponse } from "next/og";
import { SITE_TAGLINE } from "@/lib/data";

export const alt = "DS AI Works — Building Intelligent Digital Solutions for Modern Businesses";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#05070f",
          backgroundImage: "linear-gradient(135deg, #05070f 0%, #0b0f2a 60%, #1a0b2e 100%)",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 20,
              backgroundImage: "linear-gradient(135deg, #2563eb, #4f46e5 45%, #9333ea)",
              color: "white",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            DS
          </div>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: "white" }}>
            AI Works
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 32,
            color: "#cbd5e1",
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          {SITE_TAGLINE}
        </div>
      </div>
    ),
    { ...size },
  );
}
