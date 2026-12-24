import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, labelOf, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { FOOTER_GROUPS } from "@/lib/nav";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "plan-du-site"); }

export default async function SitemapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages["plan-du-site"];
  const ui = await getTranslations("ui");

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "plan-du-site", "")} />
      <ContentSection>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <ul className="space-y-2 text-sm">
                {group.keys.map((key) => <li key={key}><Link className="text-brand hover:underline" href={`/${key}`}>{key === "aide" ? ui("aid") : labelOf(pages[key])}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </ContentSection>
    </>
  );
}
