import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { pageKeys } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/aide", ...pageKeys().map((k) => `/${k}`)];
  return paths.flatMap((p) =>
    routing.locales.map((l) => ({
      url: `${SITE_URL}/${l}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.split("/").length > 2 ? 0.5 : 0.7,
      alternates: { languages: Object.fromEntries(routing.locales.map((x) => [x, `${SITE_URL}/${x}${p}`])) },
    })),
  );
}
