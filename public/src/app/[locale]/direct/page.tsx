import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero, Img } from "@/components/ui";
import { Icon, LiveDot } from "@/components/Icons";
import { ContentSection } from "@/components/pages/PagePrimitives";
import { getPages, pageCrumbs } from "@/lib/content";
import { contentPageMetadata } from "@/lib/content-metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return contentPageMetadata(params, "direct"); }

export default async function LiveBroadcastPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = getPages(locale).direct;
  const [broadcast, schedule] = page.blocks;
  const ui = await getTranslations("ui");
  const live = broadcast.status === "live";

  return (
    <>
      <PageHero hero={page.hero} crumbs={pageCrumbs(getPages(locale), "direct", "")} />
      <section className="py-14"><div className="mx-auto max-w-6xl px-4">
        <div className="overflow-hidden rounded-3xl bg-brand-navy text-white shadow-lg">
          <div id="lecteur" className="relative aspect-video">
            <Img name={broadcast.image ?? "hero-news"} ratio="absolute inset-0" className="opacity-40" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 to-transparent" />
            <p className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-widest ${live ? "bg-alert" : "bg-white/20"}`}><LiveDot live={live} onDark />{live ? ui("live") : ui("offAir")}</p>
            <div className="absolute inset-0 flex items-center justify-center"><span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-alert shadow-lg"><Icon name="play" className="ml-1 h-9 w-9" /></span></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
            <div className="max-w-2xl"><h2 className="text-2xl font-extrabold">{broadcast.title}</h2><p className="mt-2 text-white/80">{broadcast.text}</p></div>
            <a href={broadcast.href ?? "#lecteur"} className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-extrabold uppercase tracking-wide text-white shadow-xl hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60 ${live ? "bg-alert ring-4 ring-alert/30" : "bg-white/15 ring-2 ring-white/40"}`}><Icon name="play" />{broadcast.label ?? ui("watchLive")}</a>
          </div>
        </div>
      </div></section>
      <ContentSection title={schedule.title} tone="soft" narrow>
        <div className="space-y-4 text-lg leading-relaxed text-muted">{schedule.paragraphs.map((paragraph: string) => <p key={paragraph}>{paragraph}</p>)}</div>
      </ContentSection>
    </>
  );
}
