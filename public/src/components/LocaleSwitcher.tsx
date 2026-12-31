"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const LOCALES = ["fr", "en"] as const;

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  return (
    <div className="flex overflow-hidden rounded-full border border-line text-xs font-semibold" role="group" aria-label="Langue / Language">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          onClick={() => router.replace(pathname, { locale: l })}
          className={`px-2 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-3 ${l === locale ? "bg-brand text-white" : "text-muted hover:text-brand"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
