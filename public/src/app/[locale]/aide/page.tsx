import { getTranslations, setRequestLocale } from "next-intl/server";
import AidForm from "@/components/AidForm";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMeta(locale, "aid", "/aide");
}

export default async function AidPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aid");
  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">{t("eyebrow")}</p>
      <h1 className="mt-2 text-4xl font-extrabold">{t("title")}</h1>
      <p className="mt-3 mb-8 text-muted">{t("text")}</p>
      <AidForm />
    </section>
  );
}
