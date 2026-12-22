# Alma Техно — интернет-каталог бытовой техники

Сайт магазина Alma Техно (Бишкек, Кара-Балта): цифровой шоурум и полноценный каталог.
Без админ-панели и собственного бэкенда — данные лежат в типизированных файлах.

**Стек:** Next.js 15 (App Router, SSG), TypeScript strict, Tailwind CSS v4, GSAP + ScrollTrigger (только главная, ленивая загрузка), Framer Motion, Zustand (корзина/избранное/сравнение в localStorage), Fuse.js (поиск с опечатками и транслитом), react-hook-form + zod.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Где менять данные

| Что | Файл |
|---|---|
| Товары (цены, наличие, характеристики) | `data/products.ts` — функция `p({...})` заполняет комплектацию, особенности и таблицу характеристик автоматически |
| Категории, подкатегории, фильтры категории | `data/categories.ts` (`filters` — набор фильтров для каждой категории) |
| Бренды | `data/brands.ts` |
| Магазины, адреса, телефоны, часы | `data/stores.ts` |
| Телефон, WhatsApp, Instagram, условия доставки/рассрочки/возврата | `data/site.ts` |
| Акции (кампании на главной и /promo) | `data/campaigns.ts` |
| Услуги | `data/services.ts` |
| Статьи журнала | `data/articles.ts` |
| Подписи характеристик | `lib/specs.ts` |

Все места, требующие подтверждения клиента, помечены в коде `TODO: требует подтверждения клиента`
(`grep -rn "TODO" data components app`).

Весь доступ к данным идёт через `lib/catalog.ts`. Чтобы подключить CMS или API, перепишите функции этого файла — UI менять не нужно.

## Изображения

Сейчас вместо фотографий используются векторные «студийные» иллюстрации техники (`components/product/ApplianceVisual.tsx`), чтобы сайт выглядел цельно до фотосессии.
Для замены на реальные фото:

1. Положите файлы в `public/images/products/<slug>/1.webp, 2.webp…` (рекомендуется 1600×1600, фон #F5F5F3), категории — `public/images/categories/<slug>.webp`, магазины — `public/images/stores/<id>-1.webp`.
2. Добавьте в `Product` поле `images: string[]` и в `ProductGallery` / `ProductCard` рендерите `next/image` при наличии фото (AVIF/WebP включены в `next.config.ts`).

## Заказы → Telegram

Форма оформления (`/checkout`) отправляет заказ на `/api/order`. Если заданы переменные окружения, заказ приходит менеджеру в Telegram:

1. Создайте бота у @BotFather, получите токен.
2. Напишите боту (или добавьте его в группу менеджеров) и узнайте `chat_id` (например, через `https://api.telegram.org/bot<TOKEN>/getUpdates`).
3. Задайте `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` (см. `.env.example`) локально в `.env.local` и добавьте их в секреты GitHub Actions для рабочего сайта.

Без Telegram заказ всегда можно отправить кнопкой «Оформить через WhatsApp» (корзина передаётся текстом).
Место под онлайн-оплату заложено: `paymentMethods` в `lib/order.ts` (метод `online`, сейчас выключен) и обработчик `app/api/order/route.ts`.

## Деплой на Stride

Push в `main` запускает общий workflow [Stride Deploy Platform](https://github.com/stride-team/deploy-platform). Он собирает Docker-образ и выкладывает сайт на [alma.stride.kg](https://alma.stride.kg). Адрес для canonical, sitemap и OG задаётся при сборке в `Dockerfile`, поддомен и порт указаны в `.deploy.yml`.

## Структура

- `app/` — страницы: `/`, `/catalog`, `/catalog/[category]`, `/catalog/[category]/[sub]`, `/product/[slug]`, `/sale`, `/promo/[slug]`, `/new`, `/brands`, `/brands/[brand]`, `/search`, `/compare`, `/favorites`, `/cart`, `/checkout`, `/services`, `/services/[slug]`, `/delivery`, `/warranty`, `/about`, `/journal`, `/journal/[slug]`, `/contacts`, 404; `sitemap.ts`, `robots.ts`, OG-изображения.
- `components/ui` — UI-kit (Button, Badge, Price, Chip, Drawer, Modal, Tabs, Accordion, Skeleton, Breadcrumbs, Logo/AlmaRing).
- `components/home` — секции главной (hero, bento-категории, интерактивный дом, квиз подбора, кампании…).
- `lib/` — каталог, фильтры (синхронизация с URL), поиск, заказ, квиз.
- `store/shop.ts` — корзина, избранное, сравнение, история поиска.

## Язык

Сейчас RU. Тексты интерфейса сосредоточены в компонентах и `data/*`; для KG-версии можно добавить словари и маршрут `/[lang]`.
