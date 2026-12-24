import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui";
import { Icon } from "@/components/Icons";
import Forms from "@/components/Forms";
import { ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "petitions"); }

export default async function PetitionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).petitions;
  const [petitionList, cta] = page.blocks;
  const ui = await getTranslations("ui");
  const numberFormat = new Intl.NumberFormat(locale);
  const buttonClass = "rounded-full bg-alert px-6 py-3 font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-alert/40";

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "petitions", "")} />
      <ContentSection title={petitionList.title} text={petitionList.text}>
        <div className="grid gap-6 lg:grid-cols-3">
          {petitionList.items.map((item: { title: string; text: string; signatures?: number; goal?: number }) => {
            const hasCount = typeof item.signatures === "number" && typeof item.goal === "number" && item.goal > 0;
            const progress = hasCount ? Math.min(100, Math.round((item.signatures! / item.goal!) * 100)) : 0;
            return (
              <article key={item.title} className="flex flex-col rounded-2xl border border-line bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
                {hasCount && <div className="mt-5">
                  <div className="flex justify-between text-sm font-semibold"><span>{numberFormat.format(item.signatures!)} {ui("signatures")}</span><span className="text-muted">{ui("goal")} : {numberFormat.format(item.goal!)}</span></div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-alert" style={{ width: `${progress}%` }} /></div>
                </div>}
                <details className="mt-5">
                  <summary className={`${buttonClass} inline-flex w-full cursor-pointer list-none items-center justify-center gap-2`}><Icon name="pen" />{ui("sign")}</summary>
                  <div className="mt-4"><Forms kind="petition" /></div>
                </details>
              </article>
            );
          })}
        </div>
      </ContentSection>
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-12">
          <h2 className="text-3xl font-extrabold">{cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{cta.text}</p>
          <Link href={cta.href} className="mt-6 inline-block rounded-full bg-alert px-8 py-3 font-semibold shadow-lg hover:brightness-110">{cta.label}</Link>
        </div>
      </section>
    </>
  );
}
