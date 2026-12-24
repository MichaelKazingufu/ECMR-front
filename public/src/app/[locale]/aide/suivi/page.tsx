import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import Forms from "@/components/Forms";
import { ContentSection, FaqList } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "aide/suivi";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function AidTrackingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const aid = (await getTranslations("nav"))("aid");
  const [tracking, faq] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, aid)} />
      <ContentSection>
        <Forms kind="tracking" />
      </ContentSection>
      <ContentSection title={faq.title} tone="soft" narrow>
        <FaqList items={faq.items} />
      </ContentSection>
    </>
  );
}
