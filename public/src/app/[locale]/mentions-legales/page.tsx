import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "mentions-legales";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function LegalNoticePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const [legal] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, "")} />
      <ContentSection narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{legal.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
    </>
  );
}
