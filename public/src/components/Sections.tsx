import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { AXES } from "@/lib/nav";
import { getPages, liveNow } from "@/lib/content";
import { Icon, LiveDot } from "./Icons";

type Item = { t: string; d: string };
const card = "rounded-2xl border border-line bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md";
const btnAlert = "rounded-full bg-alert px-6 py-3 font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-alert/40";

export async function Hero() {
  const t = await getTranslations("hero");
  const stats = t.raw("stats") as { v: string; l: string }[];
  const live = liveNow(getPages(await getLocale()));
  return (
    <section className="bg-gradient-to-br from-brand-dark via-brand-dark to-brand-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 lg:grid-cols-5 lg:items-center">
        <div className="lg:col-span-3">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80">
            <span className="h-2.5 w-2.5 rounded-full bg-alert" />{t("eyebrow")}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{t("title")}</h1>
          <p className="mt-4 text-xl font-semibold">{t("slogan")}</p>
          <p className="mt-5 max-w-2xl text-lg text-white/85">{t("text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/soutenir" className={btnAlert}>{t("ctaDonate")}</Link>
            <Link href="/direct" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-extrabold uppercase tracking-wide text-brand-navy shadow-lg hover:bg-white/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50"><LiveDot live={live} />{t("ctaLive")}</Link>
            <Link href="/aide" className="rounded-full border-2 border-white/70 px-6 py-3 font-semibold hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50">{t("ctaAid")}</Link>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-3 text-center lg:col-span-2 lg:grid-cols-1">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/20">
              <dt className="text-xs uppercase tracking-wide text-white/75">{s.l}</dt>
              <dd className="text-3xl font-extrabold">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export async function QuickActions() {
  const t = await getTranslations("quick");
  const live = liveNow(getPages(await getLocale()));
  const tile = "group flex items-center gap-4 rounded-2xl p-5 shadow-xl transition hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40";
  const ico = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full";
  return (
    <section aria-label={t("live.t")} className="relative z-10 mx-auto -mt-8 max-w-6xl px-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/direct" className={`${tile} text-white ${live ? "bg-alert ring-4 ring-alert/20" : "bg-brand-navy"}`}>
          <span className={`${ico} bg-white/20`}><Icon name="play" className="ml-0.5 h-6 w-6" /></span>
          <span><span className="block text-lg font-extrabold uppercase tracking-wide">{t("live.t")}</span><span className="block text-sm text-white/85">{t("live.d")}</span></span>
        </Link>
        <Link href="/rapports" className={`${tile} bg-brand-dark text-white`}>
          <span className={`${ico} bg-white/20`}><Icon name="doc" className="h-6 w-6" /></span>
          <span><span className="block text-lg font-extrabold">{t("reports.t")}</span><span className="block text-sm text-white/85">{t("reports.d")}</span></span>
        </Link>
        <Link href="/petitions" className={`${tile} border-2 border-alert bg-card text-ink`}>
          <span className={`${ico} bg-alert text-white`}><Icon name="pen" className="h-6 w-6" /></span>
          <span><span className="block text-lg font-extrabold">{t("petitions.t")}</span><span className="block text-sm text-muted">{t("petitions.d")}</span></span>
        </Link>
      </div>
    </section>
  );
}

export async function Why() {
  const t = await getTranslations("why");
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-extrabold">{t("title")}</h2>
        <p className="mt-3 text-muted">{t("text")}</p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {(t.raw("items") as Item[]).map((i) => (
          <div key={i.t} className="rounded-2xl border-l-4 border-alert bg-card p-6 shadow-sm">
            <h3 className="font-bold">{i.t}</h3>
            <p className="mt-2 text-sm text-muted">{i.d}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-lg font-semibold text-brand">{t("closing")}</p>
    </section>
  );
}

export async function Axes() {
  const t = await getTranslations("axes");
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold">{t("title")}</h2>
        <p className="mt-3 text-muted">{t("text")}</p>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(t.raw("items") as Item[]).map((i, n) => (
          <li key={i.t}><Link href={`/programme/${AXES[n]}`} className={`${card} block`}>
            <span className="text-sm font-extrabold text-brand">{String(n + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-lg font-bold">{i.t}</h3>
            <p className="mt-2 text-sm text-muted">{i.d}</p>
          </Link></li>
        ))}
      </ul>
    </section>
  );
}

export async function AidCta() {
  const t = await getTranslations("aid");
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 rounded-3xl border border-line bg-card p-8 shadow-sm lg:grid-cols-2 lg:p-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">{t("eyebrow")}</p>
          <h2 className="mt-2 text-3xl font-extrabold">{t("title")}</h2>
          <p className="mt-3 text-muted">{t("text")}</p>
          <Link href="/aide" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white shadow hover:bg-brand-dark focus:outline-none focus-visible:ring-4 focus-visible:ring-brand/40">{t("cta")}</Link>
        </div>
        <ol className="space-y-4">
          {(t.raw("steps") as Item[]).map((s, n) => (
            <li key={s.t} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{n + 1}</span>
              <p><strong>{s.t}</strong> <span className="text-muted">{s.d}</span></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export async function Support() {
  const t = await getTranslations("support");
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-14">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{t("title")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{t("text")}</p>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-white/90">
          {(t.raw("items") as string[]).map((i) => <li key={i}>✓ {i}</li>)}
        </ul>
        <p className="mt-4 text-sm text-white/75">{t("note")}</p>
        <p className="mx-auto mt-6 max-w-xl rounded-xl bg-white/10 p-4 text-sm">{t("soon")}</p>
        <Link href="/contact" className={`${btnAlert} mt-6 inline-block`}>{t("contact")}</Link>
      </div>
    </section>
  );
}

export async function Transparency() {
  const t = await getTranslations("transparency");
  return (
    <section className="bg-soft py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-extrabold">{t("title")}</h2>
          <p className="mt-3 text-muted">{t("text")}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {(t.raw("stats") as string[]).map((s) => (
            <li key={s} className="rounded-2xl bg-card p-4 text-center text-sm font-semibold ring-1 ring-line">{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function Faq() {
  const t = await getTranslations("faq");
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-3xl font-extrabold">{t("title")}</h2>
      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card">
        {(t.raw("items") as { q: string; a: string }[]).map((f) => (
          <details key={f.q} className="p-5">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 text-sm text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
