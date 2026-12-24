import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import StoriesCollection from "@/components/content/StoriesCollection";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { apiLoadErrorMessage, getStories } from "@/lib/external-content.server";
import { getHistoires } from "@/lib/api/next-server-api";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "histoires"); }

export default async function StoriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages.histoires;
  const [collection, cta] = page.blocks;
  // const stories = await getStories(locale);
  const items = await getHistoires()

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "histoires", "")} />
      <section className="py-14"><div className="mx-auto max-w-6xl px-4">
        <StoriesCollection
          items={items}
          emptyMessage={collection.empty}
          // errorMessage={stories.error ? apiLoadErrorMessage(locale, stories.error) : undefined}
        />
      </div></section>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-12">
          <h2 className="text-3xl font-extrabold">{cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{cta.text}</p>
          <Link href={cta.href} className="mt-6 inline-block rounded-full bg-alert px-8 py-3 font-semibold shadow-lg hover:brightness-110">{cta.label}</Link>
        </div>
      </section>
    </>
  );
}
