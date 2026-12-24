import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, CallToAction } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "rapports"); }

export default async function ReportsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).rapports;
  const [publications, method, cta] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "rapports", "")} />
      <ContentSection title={publications.title} tone="soft" narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{publications.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <ContentSection title={method.title} narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{method.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
