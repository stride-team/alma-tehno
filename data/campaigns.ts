import type { Campaign } from "@/lib/types";

export const campaigns: Campaign[] = [
  {
    slug: "obnovite-kuhnyu",
    title: "Обновите свою кухню",
    subtitle: "Скидки до 15% на технику для кухни",
    description: "Духовые шкафы, варочные панели и посудомоечные машины по специальным ценам.",
    kinds: ["oven", "hob", "dishwasher"],
    productSlugs: ["hofmann-bo-65bl", "bosch-hbg536es0r", "bosch-pue611bb5e", "bosch-smv4hvx31e", "electrolux-eoe7p31z", "beko-hii64200mt"],
    theme: "dark",
  },
  {
    slug: "komplekty-vstraivaemoy-tehniki",
    title: "Комплекты встраиваемой техники",
    subtitle: "Соберите комплект — получите дополнительную скидку",
    description: "Духовой шкаф, варочная панель и вытяжка в едином стиле. Консультант поможет с подбором.",
    kinds: ["oven", "hood", "hob"],
    productSlugs: ["electrolux-eoe7p31z", "electrolux-lfv616k", "bosch-pue611bb5e", "hofmann-ch-90x", "hofmann-hg-640"],
    theme: "red",
  },
  {
    slug: "predlozheniya-nedeli",
    title: "Выгодные предложения недели",
    subtitle: "Лучшие цены на популярные модели",
    description: "Телевизоры, стиральные машины и холодильники со скидкой — пока есть в наличии.",
    kinds: ["tv", "washer", "fridge"],
    productSlugs: ["lg-oled55c4", "lg-f2v5hs0w", "samsung-rb38c7b6cs9", "samsung-ue50du7100", "beko-b3rcnk402hx", "artel-art-09hm"],
    theme: "light",
  },
];

export const getCampaign = (slug: string) => campaigns.find((c) => c.slug === slug);
