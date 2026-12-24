import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPages, liveNow } from "@/lib/content";
import { LiveDot } from "./Icons";

/** Bouton « En direct » flottant, affiché uniquement sur mobile (le bouton de l’en-tête est masqué sous 640 px). */
export default async function LiveFab() {
  const t = await getTranslations("nav");
  const live = liveNow(getPages(await getLocale()));
  return (
    <Link href="/direct" className={`fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-xl sm:hidden ${live ? "bg-alert ring-4 ring-alert/30" : "bg-brand-navy"}`}>
      <LiveDot live={live} onDark />
      {t("live")}
    </Link>
  );
}
