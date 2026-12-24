import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid, NumberedSteps, CallToAction } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "aide/criteres";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function AidEligibilityPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const aid = (await getTranslations("nav"))("aid");
  const [beneficiaries, process, cta] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, aid)} />
      <ContentSection title={beneficiaries.title}>
        <IconCardGrid items={beneficiaries.items} columns={3} />
      </ContentSection>
      <ContentSection title={process.title} tone="soft">
        <NumberedSteps items={process.items} columns={4} />
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
