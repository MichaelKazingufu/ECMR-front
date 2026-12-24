import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import Forms from "@/components/Forms";
import { ContentSection } from "@/components/pages/PagePrimitives";
import NewsCollection from "@/components/content/NewsCollection";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { apiLoadErrorMessage, getNews } from "@/lib/external-content.server";
import { getActualites } from "@/lib/api/next-server-api";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "actualites"); }

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages.actualites;
  const [collection, newsletter] = page.blocks;
  const items = await getActualites()

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "actualites", "")} />
      <section className="py-14"><div className="mx-auto max-w-6xl px-4">
        <NewsCollection
          items={items}
          emptyMessage={collection.empty}
        />
      </div></section>
      <ContentSection title={newsletter.title} text={newsletter.text}>
        <Forms kind="newsletter" />
      </ContentSection>
    </>
  );
}
