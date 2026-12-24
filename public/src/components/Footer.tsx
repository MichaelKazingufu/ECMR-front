import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPages, labelOf } from "@/lib/content";
import { FOOTER_GROUPS } from "@/lib/nav";

export default async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const pages = getPages(await getLocale());
  const label = (k: string) => (k === "aide" ? n("aid") : labelOf(pages[k]));
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-5">
        <div className="md:col-span-1">
          <span className="inline-block rounded-md bg-white px-2 py-1"><Image src="/logo.jpg" alt="" width={150} height={35} unoptimized className="h-8 w-auto" /></span>
          <p className="mt-3 text-sm text-muted">{t("tagline")}</p>
          <p className="mt-3 text-xs text-muted">{t("by")} {t("byName")}</p>
        </div>
        {FOOTER_GROUPS.map((g) => (
          <div key={g.title} className="text-sm">
            <h2 className="font-bold">{t(`group_${g.title}`)}</h2>
            <ul className="mt-2 space-y-1 text-muted">
              {g.keys.map((k) => <li key={k}><Link className="hover:text-brand" href={`/${k}`}>{label(k)}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-muted">{t("rights")}</p>
    </footer>
  );
}
