import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { CallToAction, ContentSection, FaqList, IconCardGrid } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "soutenir/don";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function DonationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const [notice, cta, benefits, faq] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, "")} />
      <ContentSection title={notice.title} narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{notice.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
      <ContentSection title={benefits.title} tone="soft">
        <IconCardGrid items={benefits.items} columns={3} />
      </ContentSection>
      <ContentSection title={faq.title} narrow>
        <FaqList items={faq.items} />
      </ContentSection>
    </>
  );
}
