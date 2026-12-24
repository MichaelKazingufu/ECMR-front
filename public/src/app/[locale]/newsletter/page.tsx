import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import Forms from "@/components/Forms";
import { ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "newsletter"); }

export default async function NewsletterPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).newsletter;
  const [signup, commitment] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "newsletter", "")} />
      <ContentSection>
        <Forms kind="newsletter" />
      </ContentSection>
      <ContentSection title={commitment.title} tone="soft" narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{commitment.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
    </>
  );
}
