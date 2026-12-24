import { getTranslations, setRequestLocale } from "next-intl/server";
import Blocks from "@/components/Blocks";
import { getPages } from "@/lib/content";
import { AidCta, Axes, Faq, Hero, QuickActions, Support, Transparency, Why } from "@/components/Sections";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "faq" });
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: (t.raw("items") as { q: string; a: string }[]).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero />
      <QuickActions />
      <Why />
      <Axes />
      <Blocks blocks={getPages(locale)._home.blocks} />
      <AidCta />
      <Support />
      <Transparency />
      <Faq />
    </>
  );
}
