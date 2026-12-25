import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LiveFab from "@/components/LiveFab";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: "%s | Eastern Congo Media Relief" },
    description: t("description"),
    alternates: { canonical: `/${locale}`, languages: { fr: "/fr", en: "/en", "x-default": "/fr" } },
    openGraph: { type: "website", siteName: "Eastern Congo Media Relief", locale: locale === "fr" ? "fr_FR" : "en_US", title: t("title"), description: t("description") },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const messages = (await getMessages()) as Record<string, unknown>;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: "Eastern Congo Media Relief",
    slogan: (await getTranslations({ locale, namespace: "hero" }))("slogan"),
    description: t("description"),
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/logo.jpg`,
    parentOrganization: { "@type": "Organization", name: "Media for Development" },
    areaServed: "Eastern Democratic Republic of the Congo",
  };
  return (
    <html lang={locale}>
      <body className="font-sans antialiased">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded focus:bg-brand focus:px-3 focus:py-2 focus:text-white">{nav("skip")}</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <NextIntlClientProvider messages={{ aid: messages.aid, ui: messages.ui, ReportsPage: messages.ReportsPage } as never}>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <LiveFab />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
