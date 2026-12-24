import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, FaqList, MediaCardGrid } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "soutenir"); }

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).soutenir;
  const [options, faq] = page.blocks;
  const ui = await getTranslations("ui");

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "soutenir", "")} />
      <ContentSection title={options.title}>
        <MediaCardGrid items={options.items} columns={3} readMore={ui("readMore")} />
      </ContentSection>
      <ContentSection title={faq.title} narrow>
        <FaqList items={faq.items} />
      </ContentSection>
    </>
  );
}
