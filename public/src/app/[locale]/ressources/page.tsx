import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid } from "@/components/pages/PagePrimitives";
import ResourcesCollection from "@/components/content/ResourcesCollection";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { apiLoadErrorMessage, getResources } from "@/lib/external-content.server";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "ressources"); }

export default async function ResourcesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages.ressources;
  const [topics, documents, cta] = page.blocks;
  const resources = await getResources(locale);

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "ressources", "")} />
      <ContentSection title={topics.title}>
        <IconCardGrid items={topics.items} columns={4} />
      </ContentSection>
      <ContentSection title={documents.title} tone="soft" narrow>
        <ResourcesCollection
          items={resources.items}
          emptyMessage={documents.paragraphs.join(" ")}
          errorMessage={resources.error ? apiLoadErrorMessage(locale, resources.error) : undefined}
        />
      </ContentSection>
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
