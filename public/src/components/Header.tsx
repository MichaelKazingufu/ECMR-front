import Image from "next/image";
import { Heart, Menu } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPages, labelOf, liveNow } from "@/lib/content";
import { MORE, PRIMARY } from "@/lib/nav";
import { LiveDot } from "./Icons";
import LocaleSwitcher from "./LocaleSwitcher";

export default async function Header() {
  const t = await getTranslations("nav");
  const ui = await getTranslations("ui");
  const pages = getPages(await getLocale());
  const live = liveNow(pages);
  const label = (k: string) => (k === "aide" ? t("aid") : labelOf(pages[k]));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4">
        <Link href="/" aria-label="Eastern Congo Media Relief" className="min-w-0 shrink rounded-md bg-white px-2 py-1">
          <Image src="/logo.jpg" alt="Eastern Congo Media Relief" width={170} height={40} unoptimized priority className="h-auto w-[clamp(5rem,34vw,8rem)] sm:h-10 sm:w-auto" />
        </Link>
        <nav className="hidden items-center gap-4 whitespace-nowrap text-sm font-medium xl:flex" aria-label={ui("primaryNavigation")}>
          {PRIMARY.map((k) => <Link key={k} href={`/${k}`} className="shrink-0 hover:text-brand">{label(k)}</Link>)}
          <details className="relative">
            <summary className="cursor-pointer list-none whitespace-nowrap hover:text-brand">{t("more")} ▾</summary>
            <div className="absolute right-0 mt-3 w-52 rounded-xl border border-line bg-card p-2 shadow-lg">
              {MORE.map((k) => <Link key={k} href={`/${k}`} className="block rounded-lg px-3 py-2 leading-snug hover:bg-soft">{label(k)}</Link>)}
            </div>
          </details>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LocaleSwitcher />
          {/* <Link href="/direct" className={`hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-extrabold uppercase tracking-wide shadow hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-alert/50 sm:inline-flex ${live ? "bg-alert text-white ring-2 ring-alert/40" : "bg-ink text-surface"}`}><LiveDot live={live} onDark />{t("live")}</Link> */}
          <Link href="/soutenir" aria-label={t("donate")} className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-alert px-2 py-2 text-sm font-semibold text-white shadow hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-alert/40 sm:px-4">
            <Heart aria-hidden="true" className="h-4 w-4 sm:hidden" />
            <span className="hidden sm:inline">{t("donate")}</span>
          </Link>
          <details className="relative xl:hidden">
            <summary aria-label={t("menu")} className="flex cursor-pointer list-none items-center justify-center whitespace-nowrap rounded-md border border-line px-2 py-2 text-sm font-semibold sm:px-3">
              <Menu aria-hidden="true" className="h-4 w-4 sm:hidden" />
              <span className="sr-only sm:not-sr-only">{t("menu")}</span>
            </summary>
            <div className="absolute right-0 mt-2 max-h-[70vh] w-72 max-w-[calc(100vw-2rem)] overflow-auto rounded-xl border border-line bg-card p-2 shadow-lg">
              {[...PRIMARY, ...MORE].map((k) => <Link key={k} href={`/${k}`} className="block rounded-lg px-3 py-2 text-sm leading-snug hover:bg-soft">{label(k)}</Link>)}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
