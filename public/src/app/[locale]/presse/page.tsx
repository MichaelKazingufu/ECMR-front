import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "presse"); }

export default async function PressPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).presse;
  const [intro, contacts] = page.blocks;
  const ui = await getTranslations("ui");

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "presse", "")} />
      <ContentSection title={intro.title} narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{intro.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <ContentSection title={contacts.title} tone="soft">
        <IconCardGrid items={contacts.items} columns={2} readMore={ui("readMore")} />
      </ContentSection>
    </>
  );
}
