import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Toaster } from "@/components/layout/Toaster";
import { isPreview, site } from "@/data/site";
import { stores } from "@/data/stores";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap", weight: ["500", "600", "700", "800"] });
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — бытовая техника в Бишкеке`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", locale: "ru_KG", siteName: site.name, url: site.url },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      sameAs: [site.instagram],
      telephone: site.phone,
    },
    ...stores.map((s) => ({
      "@type": "HomeAndConstructionBusiness",
      "@id": `${site.url}#${s.id}`,
      name: `${site.name} — ${s.city}`,
      parentOrganization: { "@id": `${site.url}#org` },
      address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: s.city, addressCountry: "KG" },
      geo: { "@type": "GeoCoordinates", latitude: s.coords[0], longitude: s.coords[1] },
      telephone: s.phones[0],
      openingHours: "Mo-Su 09:00-19:00",
      priceRange: "$$",
    })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-dvh">
        {isPreview && (
          <div className="bg-carbon px-4 py-2 text-center text-sm text-white">
            Демо-каталог. Цены, наличие и условия приведены для примера. Заказы не принимаются.
          </div>
        )}
        <Header />
        <main id="main" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <MobileTabBar />
        <SearchOverlay />
        <Toaster />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
