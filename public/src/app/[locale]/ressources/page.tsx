import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { ContentSection, IconCardGrid } from "@/components/pages/PagePrimitives";
import ResourcesCollection from "@/components/content/ResourcesCollection";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";
import { apiLoadErrorMessage, getResources } from "@/lib/external-content.server";
import { ReportList } from "./components/report-list";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "ressources"); }

export default async function ResourcesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const page = pages.ressources;

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(pages, "ressources", "")} />
      <ReportList/>
    </>
  );
}
