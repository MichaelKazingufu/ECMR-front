import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { CallToAction, ContentSection, MediaCardGrid, NumberedSteps } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "soutenir/parrainage";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function SponsorshipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const [steps, options, cta] = page.blocks;
  const ui = await getTranslations("ui");

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, "")} />
      <ContentSection title={steps.title}>
        <NumberedSteps items={steps.items} columns={3} />
      </ContentSection>
      <ContentSection title={options.title} tone="soft">
        <MediaCardGrid items={options.items} columns={3} readMore={ui("readMore")} />
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
