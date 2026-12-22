import { ImageResponse } from "next/og";
import { getProductBySlug, brandName, products } from "@/lib/catalog";
import { formatPrice } from "@/lib/specs";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Товар Alma Техно";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F5F5F3", padding: 70, position: "relative" }}>
        <div style={{ position: "absolute", right: 60, top: 85, width: 460, height: 460, borderRadius: 460, border: "80px solid #ED1017", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 640 }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: "#0B0B0B" }}>Alma Техно</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, letterSpacing: 6, color: "#737373" }}>{p ? brandName(p.brand).toUpperCase() : ""}</div>
            <div style={{ fontSize: 56, fontWeight: 700, color: "#0B0B0B", lineHeight: 1.1, marginTop: 12 }}>{p?.name ?? "Alma Техно"}</div>
            <div style={{ fontSize: 52, fontWeight: 800, color: "#ED1017", marginTop: 28 }}>{p ? formatPrice(p.price) : ""}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
