import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import Forms from "@/components/Forms";
import { ContentSection, IconCardGrid, SplitFeature } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
const pageKey = "soutenir/partenariat";
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, pageKey); }

export default async function PartnershipPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale)[pageKey];
  const [why, partnerTypes, contact] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), pageKey, "")} />
      <SplitFeature title={why.title} text={why.text} image={why.image} bullets={why.bullets} />
      <ContentSection title={partnerTypes.title} tone="soft">
        <IconCardGrid items={partnerTypes.items} columns={4} />
      </ContentSection>
      <ContentSection title={contact.title}>
        <Forms kind="contact" />
      </ContentSection>
    </>
  );
}
