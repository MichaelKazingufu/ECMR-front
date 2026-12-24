import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { CallToAction, ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "campagnes"); }

export default async function CampaignsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).campagnes;
  const [status, petitions, support] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "campagnes", "")} />
      <ContentSection title={status.title} narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{status.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <CallToAction title={petitions.title} text={petitions.text} href={petitions.href} label={petitions.label} />
      <CallToAction title={support.title} text={support.text} href={support.href} label={support.label} />
    </>
  );
}
