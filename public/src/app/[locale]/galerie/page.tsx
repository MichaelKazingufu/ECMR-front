import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, CallToAction } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "galerie"); }

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).galerie;
  const [intro, cta] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "galerie", "")} />
      <ContentSection title={intro.title} narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{intro.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <CallToAction title={cta.title} text={cta.text} href={cta.href} label={cta.label} />
    </>
  );
}
