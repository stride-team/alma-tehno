import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/data/articles";
import { site } from "@/data/site";
import { getCategory, productsByCategory } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { ArticleArt, ArticleCard, ArticleMeta } from "@/components/content/ArticleCard";
import { Icon } from "@/components/icons/Icon";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { title: a.title, description: a.excerpt, url: `/journal/${a.slug}`, type: "article", publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const index = articles.findIndex((x) => x.slug === a.slug);
  const cat = getCategory(a.relatedCategory);
  const related = cat ? [...productsByCategory(cat.slug)].sort((x, y) => y.popularity - x.popularity).slice(0, 4) : [];
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    dateModified: a.date,
    articleSection: a.rubric,
    inLanguage: "ru",
    mainEntityOfPage: `${site.url}/journal/${a.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
  };

  return (
    <>
      <article>
        <header className="bg-white">
          <div className="container-x pt-5 md:pt-7">
            <Breadcrumbs
              items={[
                { href: "/journal", label: "Журнал" },
                { href: `/journal/${a.slug}`, label: a.title },
              ]}
            />
            <div className="mx-auto mt-10 max-w-4xl text-center md:mt-16">
              <ArticleMeta article={a} className="justify-center" />
              <h1 className="mt-5 font-display text-[clamp(34px,5.4vw,76px)] font-bold leading-[1] tracking-[-0.045em] text-carbon">{a.title}</h1>
              <p className="mx-auto mt-6 max-w-2xl text-[18px] leading-relaxed text-steel md:text-[20px]">{a.excerpt}</p>
            </div>
          </div>
          <div className="container-x mt-10 md:mt-14">
            <ArticleArt article={a} index={index} dark className="aspect-[16/10] rounded-3xl md:aspect-[21/9]" />
          </div>
        </header>

        <div className="container-x grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_minmax(0,720px)_1fr]">
          <aside className="hidden lg:block" aria-label="О статье">
            <div className="sticky top-32 space-y-2 text-[14px] text-steel">
              <p className="flex items-center gap-2">
                <Icon name="clock" size={16} /> {a.readTime} мин чтения
              </p>
              <p className="flex items-center gap-2">
                <Icon name="grid" size={16} /> {a.rubric}
              </p>
            </div>
          </aside>
          <div className="prose-alma text-[17px] md:text-[18px]">
            {a.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i}>
                    {b.items?.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className={i === 0 ? "text-[1.15em] !text-carbon" : undefined}>
                  {b.text}
                </p>
              );
            })}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </article>

      {cat && related.length ? (
        <section aria-labelledby="art-products" className="bg-porcelain py-16 md:py-24">
          <div className="container-x">
            <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-red">Из статьи — в каталог</p>
                <h2 id="art-products" className="h-section mt-3 text-carbon">
                  {cat.name}
                </h2>
              </div>
              <ButtonLink href={`/catalog/${cat.slug}`} variant="dark">
                Смотреть все <Icon name="arrow-right" size={18} />
              </ButtonLink>
            </div>
            <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="art-more" className="bg-white py-16 pb-28 md:py-24">
        <div className="container-x">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 id="art-more" className="h-section text-carbon">
              Читайте также
            </h2>
            <Link href="/journal" className="hidden items-center gap-2 text-[15px] font-semibold text-carbon transition hover:text-red sm:inline-flex">
              Весь журнал <Icon name="arrow-right" size={18} />
            </Link>
          </div>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <ArticleCard article={o} index={articles.indexOf(o)} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
