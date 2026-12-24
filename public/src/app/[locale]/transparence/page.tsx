import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "transparence"); }

export default async function TransparencyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).transparence;
  const [information, reports, cta] = page.blocks;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "transparence", "")} />
      <ContentSection title={information.title} text={information.text} tone="soft">
        <IconCardGrid items={information.items} columns={4} />
      </ContentSection>
      <ContentSection title={reports.title} tone="soft" narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{reports.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-12">
          <h2 className="text-3xl font-extrabold">{cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{cta.text}</p>
          <Link href={cta.href} className="mt-6 inline-block rounded-full bg-alert px-8 py-3 font-semibold shadow-lg hover:brightness-110">{cta.label}</Link>
        </div>
      </section>
    </>
  );
}
