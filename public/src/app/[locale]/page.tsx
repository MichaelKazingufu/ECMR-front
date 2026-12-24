import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPages } from "@/lib/content";
import { AidCta, Axes, Faq, Hero, QuickActions, Support, Transparency, Why } from "@/components/Sections";
import { MediaCardGrid } from "@/components/pages/PagePrimitives";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const homeCollections = pages._home.blocks;
  const ui = await getTranslations("ui");
  const t = await getTranslations({ locale, namespace: "faq" });
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: (t.raw("items") as { q: string; a: string }[]).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero />
      <QuickActions />
      <Why />
      <Axes />
      {homeCollections.map((collection) => {
        const items = Object.entries(pages)
          .filter(([, page]) => page.collection === collection.name && page.card)
          .slice(0, collection.limit ?? 99)
          .map(([key, page]) => ({ ...page.card!, href: `/${key}` }));
        return items.length ? (
          <section key={collection.name} className={collection.name === "stories" ? "bg-soft py-14" : "py-14"}>
            <div className="mx-auto max-w-6xl px-4">
              {collection.title && <h2 className="text-3xl font-extrabold">{collection.title}</h2>}
              {collection.text && <p className="mt-3 max-w-2xl text-muted">{collection.text}</p>}
              <div className={collection.title || collection.text ? "mt-8" : ""}>
                <MediaCardGrid items={items} columns={3} readMore={ui("readMore")} />
              </div>
              {collection.seeAll && <Link href={collection.seeAll} className="mt-6 inline-block font-semibold text-brand hover:underline">{ui("seeAll")} →</Link>}
            </div>
          </section>
        ) : null;
      })}
      <AidCta />
      <Support />
      <Transparency />
      <Faq />
    </>
  );
}
