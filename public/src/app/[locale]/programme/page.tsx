import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, MediaCardGrid, NumberedSteps, CallToAction } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { AXES } from "@/lib/nav";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "programme"); }

export default async function ProgrammePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages.programme;
  const [axesBlock, process, cta] = page.blocks;
  const ui = await getTranslations("ui");
  const axes = AXES.map((axis) => {
    const axisPage = pages[`programme/${axis}`];
    return { ...axisPage.card!, href: `/programme/${axis}` };
  });

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "programme", "")} />
      <ContentSection title={axesBlock.title}>
        <MediaCardGrid items={axes} columns={3} readMore={ui("readMore")} />
      </ContentSection>
      <ContentSection title={process.title} tone="soft">
        <NumberedSteps items={process.items} columns={4} />
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
