import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getPages, labelOf, pageKeys } from "@/lib/content";
import Blocks from "@/components/Blocks";
import { PageHero } from "@/components/ui";

type Props = { params: Promise<{ locale: string; slug: string[] }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => pageKeys().map((k) => ({ locale, slug: k.split("/") })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = slug.join("/");
  const p = getPages(locale)[key];
  if (!p) return {};
  return {
    title: p.hero.title,
    description: p.hero.text,
    openGraph: { title: p.hero.title, description: p.hero.text },
    alternates: { canonical: `/${locale}/${key}`, languages: { fr: `/fr/${key}`, en: `/en/${key}`, "x-default": `/fr/${key}` } },
  };
}

export default async function ContentPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const pages = getPages(locale);
  const key = slug.join("/");
  const p = pages[key];
  if (!p || key.startsWith("_")) notFound();
  const ui = await getTranslations("ui");
  const aid = (await getTranslations("nav"))("aid");

  const crumbs = slug.map((_, i) => {
    const k = slug.slice(0, i + 1).join("/");
    if (k === "aide") return { label: aid, href: "/aide" };
    return { label: labelOf(pages[k]) || slug[i], href: i < slug.length - 1 && pages[k] ? `/${k}` : undefined };
  });
  const showSample = p.sample && process.env.NEXT_PUBLIC_SHOW_SAMPLE_BANNER !== "false";

  return (
    <>
      {showSample && <p className="bg-amber-100 px-4 py-2 text-center text-sm font-medium text-amber-900">{ui("sample")}</p>}
      <PageHero hero={p.hero} crumbs={crumbs} />
      <Blocks blocks={p.blocks} />
    </>
  );
}
