import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Métadonnées d'une sous-page : titre traduit, canonique et alternates hreflang. */
export async function pageMeta(
  locale: string,
  key: "programme" | "stories" | "aid" | "transparency" | "contact" | "donate",
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "nav" });
  return {
    title: t(key),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { fr: `/fr${path}`, en: `/en${path}`, "x-default": `/fr${path}` },
    },
  };
}
