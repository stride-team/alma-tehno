import { ImageResponse } from "next/og";

export const alt = "Alma Техно — бытовая техника в Бишкеке";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0B0B0B", color: "#fff", padding: 80, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 620, height: 620, borderRadius: 620, border: "110px solid #ED1017", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -6 }}>Alma</div>
          <div style={{ fontSize: 34, letterSpacing: 14, opacity: 0.85 }}>ТЕХНО</div>
          <div style={{ fontSize: 44, marginTop: 50, maxWidth: 700 }}>Техника для вашей жизни</div>
        </div>
      </div>
    ),
    size,
  );
}
