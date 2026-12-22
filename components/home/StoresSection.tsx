import { SectionHeading } from "@/components/ui/SectionHeading";
import { AlmaRing } from "@/components/ui/Logo";
import { StoresSwitcher } from "@/components/content/StoresSwitcher";
import { ShowroomTiles } from "@/components/content/ShowroomTiles";

/** Главная: «Магазины Alma» — тёмная секция с вкладками магазинов и картой */
export function StoresSection() {
  return (
    <section aria-labelledby="home-stores" className="relative overflow-hidden bg-carbon py-20 text-white md:py-28">
      <AlmaRing className="pointer-events-none absolute -right-40 -top-40 size-[520px] opacity-20" thickness={0.12} />
      <div className="container-x relative">
        <SectionHeading
          tone="light"
          eyebrow="Офлайн"
          title={<span id="home-stores">Магазины Alma</span>}
          text="Приходите посмотреть технику вживую: откройте дверцы, сравните размеры и получите консультацию."
          link={{ href: "/contacts", label: "Все контакты" }}
        />
        <StoresSwitcher tone="dark" />
        <ShowroomTiles className="mt-6 md:mt-8" />
      </div>
    </section>
  );
}
