import type { Metadata } from "next";
import { getPages } from "@/lib/content";

export async function contentPageMetadata(params: Promise<{ locale: string }>, pageKey: string): Promise<Metadata> {
  const { locale } = await params;
  const page = getPages(locale)[pageKey];
  if (!page) return {};
  return {
    title: page.hero.title,
    description: page.hero.text,
    openGraph: { title: page.hero.title, description: page.hero.text },
    alternates: {
      canonical: `/${locale}/${pageKey}`,
      languages: { fr: `/fr/${pageKey}`, en: `/en/${pageKey}`, "x-default": `/fr/${pageKey}` },
    },
  };
}
