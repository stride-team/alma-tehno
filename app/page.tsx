import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryBento } from "@/components/home/CategoryBento";
import { PopularProducts } from "@/components/home/PopularProducts";
import { InteractiveHome } from "@/components/home/InteractiveHome";
import { Campaigns } from "@/components/home/Campaigns";
import { Quiz } from "@/components/home/Quiz";
import { BrandsStrip } from "@/components/home/BrandsStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { JournalSection } from "@/components/home/JournalSection";
import { StoresSection } from "@/components/home/StoresSection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — бытовая техника в Бишкеке и Кара-Балте` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryBento />
      <PopularProducts />
      <InteractiveHome />
      <Campaigns />
      <Quiz />
      <BrandsStrip />
      <ServicesSection />
      <JournalSection />
      <StoresSection />
    </>
  );
}
