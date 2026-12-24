import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { CallToAction, ContentSection, MediaCardGrid, NumberedSteps, SplitFeature } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "programme/viabilite";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function SustainabilityAxisPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages[pageKey];
  const [work, activities, otherAxes, cta] = page.blocks;
  const ui = await getTranslations("ui");
  const items = Object.entries(pages).filter(([key, item]) => item.collection === "axes" && item.card && key !== otherAxes.exclude).slice(0, otherAxes.limit ?? 99).map(([key, item]) => ({ ...item.card!, href: `/${key}` }));

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, pageKey, "")} />
      <SplitFeature title={work.title} text={work.text} image={work.image} bullets={work.bullets} />
      <ContentSection title={activities.title} tone="soft">
        <NumberedSteps items={activities.items} columns={3} />
      </ContentSection>
      <ContentSection title={otherAxes.title}>
        <MediaCardGrid items={items} columns={3} readMore={ui("readMore")} />
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
