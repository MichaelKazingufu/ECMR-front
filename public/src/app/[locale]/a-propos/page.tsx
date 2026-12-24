import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid, TimelineList, SplitFeature, CallToAction } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "a-propos"); }

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)["a-propos"];
  const [mission, values, journey, organization, quote, cta] = page.blocks;
  const ui = await getTranslations("ui");

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "a-propos", "")} />
      <SplitFeature title={mission.title} text={mission.text} image={mission.image} bullets={mission.bullets} />
      <ContentSection title={values.title} tone="soft">
        <IconCardGrid items={values.items} columns={4} readMore={ui("readMore")} />
      </ContentSection>
      <ContentSection title={journey.title} narrow>
        <TimelineList items={journey.items} />
      </ContentSection>
      <SplitFeature title={organization.title} text={organization.text} image={organization.image} href={organization.href} label={organization.label} reverse={organization.reverse} />
      <ContentSection tone="soft" narrow>
        <blockquote className="border-l-4 border-alert pl-6 text-2xl font-semibold leading-snug">“{quote.text}”<footer className="mt-3 text-sm font-normal text-muted">{quote.author}</footer></blockquote>
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
