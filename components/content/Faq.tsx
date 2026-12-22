import { AccordionItem } from "@/components/ui/Accordion";

/** FAQ-блок на базе AccordionItem + FAQPage JSON-LD */
export function Faq({ items, title = "Частые вопросы", id = "faq" }: { items: { q: string; a: string }[]; title?: string; id?: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <section aria-labelledby={id} className="bg-white py-16 pb-28 md:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 id={id} className="h-section text-carbon">
          {title}
        </h2>
        <div className="border-t border-line">
          {items.map((i, n) => (
            <AccordionItem key={i.q} title={i.q} defaultOpen={n === 0}>
              <p className="max-w-2xl text-[16px] leading-relaxed text-steel">{i.a}</p>
            </AccordionItem>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </section>
  );
}
