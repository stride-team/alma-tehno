/**
 * Общие данные о компании.
 * TODO: требуют подтверждения клиента — пометки «TODO» ниже.
 */
export const isPreview = process.env.NEXT_PUBLIC_ALMA_LIVE !== "1";

export const site = {
  name: "Alma Техно",
  shortName: "Alma",
  tagline: "Техника для вашей жизни",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://alma.stride.kg",
  description:
    "Alma Техно — магазин бытовой техники в Бишкеке и Кара-Балте. Холодильники, стиральные машины, встраиваемая техника, телевизоры и климат. Доставка, установка, рассрочка.",
  phone: "+996 700 554 451",
  phoneHref: "tel:+996700554451",
  whatsapp: "996700554451",
  instagram: "https://instagram.com/alma.techno",
  instagramHandle: "@alma.techno",
  email: "info@alma.kg", // TODO: требует подтверждения клиента
  legalName: "ОсОО «Alma Техно»", // TODO: требует подтверждения клиента
  currency: "KGS",
  /** Условия — TODO: требуют подтверждения клиента */
  delivery: {
    freeFrom: 30000,
    priceCity: 500,
    priceRegion: "по договорённости",
    terms: "в течение 1–2 дней по Бишкеку",
  },
  installment: {
    months: [3, 6, 12],
    note: "через банки-партнёры, без первоначального взноса",
  },
  warranty: {
    returnDays: 14,
  },
} as const;

export function waLink(text?: string, phone: string = site.whatsapp) {
  const base = `https://wa.me/${phone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
