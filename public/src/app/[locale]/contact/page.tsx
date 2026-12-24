import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui";
import Forms from "@/components/Forms";
import { ContentSection, IconCardGrid } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "contact"); }

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).contact;
  const [coordinates, form] = page.blocks;
  const ui = await getTranslations("ui");
  const showSample = page.sample && process.env.NEXT_PUBLIC_SHOW_SAMPLE_BANNER !== "false";

  return (
    <>
      {showSample && <p className="bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900">{ui("sample")}</p>}
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "contact", "")} />
      <ContentSection title={coordinates.title}>
        <IconCardGrid items={coordinates.items} columns={3} />
      </ContentSection>
      <ContentSection title={form.title} tone="soft">
        <Forms kind="contact" />
      </ContentSection>
    </>
  );
}
