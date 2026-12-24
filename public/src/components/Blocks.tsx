/* eslint-disable @typescript-eslint/no-explicit-any */
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { FOOTER_GROUPS } from "@/lib/nav";
import { getPages, labelOf, type Block, type Item } from "@/lib/content";
import { Img } from "./ui";
import Forms from "./Forms";
import { Icon, LiveDot } from "./Icons";

const cardBox = "rounded-2xl border border-line bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md";
const colsOf = (n = 3) => (n === 2 ? "sm:grid-cols-2" : n === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-3");

const btnAlert = "rounded-full bg-alert px-6 py-3 font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-alert/40";

function Wrap({ b, children, narrow }: { b: Block; children: React.ReactNode; narrow?: boolean }) {
  return (
    <section className={`py-14 ${b.tone === "soft" ? "bg-soft" : ""}`}>
      <div className={`mx-auto px-4 ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>
        {b.title && <h2 className="text-3xl font-extrabold">{b.title}</h2>}
        {b.text && <p className="mt-3 max-w-2xl text-muted">{b.text}</p>}
        <div className={b.title || b.text ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

function Card({ it, variant, readMore }: { it: Item; variant: string; readMore: string }) {
  let inner: React.ReactNode;
  if (variant === "person") {
    inner = (<div className="p-4 text-center"><Img name={it.image ?? "person-1"} ratio="aspect-[4/5]" className="rounded-xl" alt={it.title} /><h3 className="mt-3 font-bold">{it.title}</h3><p className="text-sm text-muted">{it.text}</p></div>);
  } else if (variant === "logo") {
    inner = (<div className="p-4"><Img name={it.image ?? "logo-1"} ratio="aspect-[2/1]" className="rounded-lg bg-white" alt={it.title} /><p className="mt-2 text-center text-xs font-semibold text-muted">{it.title}</p></div>);
  } else if (variant === "icon") {
    inner = (<div className="p-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{it.tag ?? "•"}</span><h3 className="mt-3 text-lg font-bold">{it.title}</h3><p className="mt-2 text-sm text-muted">{it.text}</p>{it.href && <span className="mt-3 inline-block text-sm font-semibold text-brand">{readMore}</span>}</div>);
  } else {
    inner = (<>{it.image && <Img name={it.image} alt={it.title} />}<div className="p-5">{it.tag && <p className="text-xs font-semibold uppercase text-alert">{it.tag}{it.meta ? <span className="ml-2 font-normal normal-case text-muted">· {it.meta}</span> : null}</p>}<h3 className="mt-1 text-lg font-bold">{it.title}</h3>{it.text && <p className="mt-2 text-sm text-muted">{it.text}</p>}{it.href && <span className="mt-3 inline-block text-sm font-semibold text-brand">{readMore}</span>}</div></>);
  }
  const cls = `${cardBox} block overflow-hidden`;
  return it.href ? <Link href={it.href} className={cls}>{inner}</Link> : <div className={cls}>{inner}</div>;
}

export default async function   Blocks({ blocks }: { blocks: Block[] }) {
  const locale = await getLocale();
  const pages = getPages(locale);
  const ui = await getTranslations("ui");
  const out: React.ReactNode[] = [];

  for (const [i, b] of blocks.entries()) {
    const key = `${b.type}-${i}`;
    switch (b.type) {
      case "prose":
        out.push(<Wrap key={key} b={{ ...b, text: undefined }} narrow><div className="space-y-4 text-lg leading-relaxed text-muted">{(b.paragraphs as string[]).map((p) => <p key={p}>{p}</p>)}</div></Wrap>);
        break;
      case "cards":
        out.push(<Wrap key={key} b={b}><div className={`grid gap-5 ${colsOf(b.cols)}`}>{(b.items as Item[]).map((it) => <Card key={it.title} it={it} variant={b.variant ?? "media"} readMore={ui("readMore")} />)}</div></Wrap>);
        break;
      case "collection": {
        const items = Object.entries(pages).filter(([k, p]) => p.collection === b.name && p.card && k !== b.exclude).slice(0, b.limit ?? 99)
          .map(([k, p]) => ({ ...p.card!, href: `/${k}` }));
        if (!items.length) {
          if (b.empty) out.push(<section key={key} className="py-14"><div className="mx-auto max-w-3xl px-4"><p className="rounded-2xl border border-line bg-card p-6 text-center text-muted">{b.empty}</p></div></section>);
          break;
        }
        out.push(<Wrap key={key} b={b}><div className={`grid gap-5 ${colsOf(b.cols)}`}>{items.map((it) => <Card key={it.href} it={it} variant="media" readMore={ui("readMore")} />)}</div>{b.seeAll && <Link href={b.seeAll} className="mt-6 inline-block font-semibold text-brand hover:underline">{ui("seeAll")} →</Link>}</Wrap>);
        break;
      }
      case "stats":
        out.push(<Wrap key={key} b={b}><dl className={`grid gap-4 text-center ${colsOf(b.cols ?? 4)}`}>{(b.items as { v: string; l: string }[]).map((s) => <div key={s.l} className="rounded-2xl bg-card p-6 ring-1 ring-line"><dd className="text-3xl font-extrabold text-brand">{s.v}</dd><dt className="mt-1 text-sm text-muted">{s.l}</dt></div>)}</dl></Wrap>);
        break;
      case "steps":
        out.push(<Wrap key={key} b={b}><ol className={`grid gap-5 ${colsOf(b.cols)}`}>{(b.items as Item[]).map((s, n) => <li key={s.title} className={`${cardBox} p-6`}><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{n + 1}</span><h3 className="mt-3 font-bold">{s.title}</h3><p className="mt-1 text-sm text-muted">{s.text}</p></li>)}</ol></Wrap>);
        break;
      case "split":
        out.push(<Wrap key={key} b={{ ...b, title: undefined, text: undefined }}><div className="grid items-center gap-10 lg:grid-cols-2"><div className={b.reverse ? "lg:order-2" : ""}><Img name={b.image} ratio="aspect-[4/3]" className="rounded-3xl shadow-lg" alt={b.title} /></div><div><h2 className="text-3xl font-extrabold">{b.title}</h2><p className="mt-3 text-muted">{b.text}</p>{b.bullets && <ul className="mt-5 space-y-2">{(b.bullets as string[]).map((x) => <li key={x} className="flex gap-2"><span className="text-brand">✓</span>{x}</li>)}</ul>}{b.href && <Link href={b.href} className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">{b.label}</Link>}</div></div></Wrap>);
        break;
      case "timeline":
        out.push(<Wrap key={key} b={b} narrow><ol className="space-y-6 border-l-2 border-brand pl-6">{(b.items as { year: string; title: string; text: string }[]).map((s) => <li key={s.title} className="relative"><span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full bg-alert ring-4 ring-surface" /><p className="text-sm font-bold text-brand">{s.year}</p><h3 className="font-bold">{s.title}</h3><p className="text-sm text-muted">{s.text}</p></li>)}</ol></Wrap>);
        break;
      case "quote":
        out.push(<Wrap key={key} b={{ ...b, title: undefined, text: undefined, tone: "soft" }} narrow><blockquote className="border-l-4 border-alert pl-6 text-2xl font-semibold leading-snug">“{b.text}”<footer className="mt-3 text-sm font-normal text-muted">{b.author}</footer></blockquote></Wrap>);
        break;
      case "downloads":
        out.push(<Wrap key={key} b={b} narrow><ul className="divide-y divide-line rounded-2xl border border-line bg-card">{(b.items as Item[]).map((d) => <li key={d.title} className="flex items-center justify-between gap-4 p-4"><div><p className="font-semibold">{d.title}</p><p className="text-xs text-muted">{d.tag} · {d.meta}</p></div><a href="#" className="shrink-0 rounded-full border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-soft">{ui("download")}</a></li>)}</ul></Wrap>);
        break;
      case "gallery":
        out.push(<Wrap key={key} b={b}><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{(b.items as Item[]).map((g, n) => <figure key={g.title} className={`overflow-hidden rounded-2xl ${n % 5 === 0 ? "md:row-span-2" : ""}`}><Img name={g.image!} ratio={n % 5 === 0 ? "aspect-[3/4] md:h-full" : "aspect-[4/3]"} alt={g.title} /><figcaption className="bg-card p-2 text-xs text-muted">{g.title}</figcaption></figure>)}</div></Wrap>);
        break;
      case "faq":
        out.push(<Wrap key={key} b={b} narrow><div className="divide-y divide-line rounded-2xl border border-line bg-card">{(b.items as { q: string; a: string }[]).map((f) => <details key={f.q} className="p-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-sm text-muted">{f.a}</p></details>)}</div></Wrap>);
        break;
      case "image":
        out.push(<Wrap key={key} b={b}><Img name={b.image} ratio="aspect-[21/9]" className="rounded-3xl" alt={b.title ?? ""} /></Wrap>);
        break;
      case "form":
        out.push(<Wrap key={key} b={b}><Forms kind={b.kind} /></Wrap>);
        break;
      case "cta":
        out.push(<section key={key} className="mx-auto max-w-6xl px-4 py-14"><div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-12"><h2 className="text-3xl font-extrabold">{b.title}</h2><p className="mx-auto mt-3 max-w-xl text-white/85">{b.text}</p><Link href={b.href} className="mt-6 inline-block rounded-full bg-alert px-8 py-3 font-semibold shadow-lg hover:brightness-110">{b.label}</Link></div></section>);
        break;
      case "live": {
        const live = b.status === "live";
        out.push(
          <section key={key} className="py-14"><div className="mx-auto max-w-6xl px-4">
            <div className="overflow-hidden rounded-3xl bg-brand-navy text-white shadow-lg">
              <div id="lecteur" className="relative aspect-video">
                <Img name={b.image ?? "hero-news"} ratio="absolute inset-0" className="opacity-40" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 to-transparent" />
                <p className={`absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-widest ${live ? "bg-alert" : "bg-white/20"}`}>
                  <LiveDot live={live} onDark />
                  {live ? ui("live") : ui("offAir")}
                </p>
                <div className="absolute inset-0 flex items-center justify-center"><span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-alert shadow-lg"><Icon name="play" className="ml-1 h-9 w-9" /></span></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8">
                <div className="max-w-2xl"><h2 className="text-2xl font-extrabold">{b.title}</h2><p className="mt-2 text-white/80">{b.text}</p></div>
                <a href={b.href ?? "#lecteur"} className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-lg font-extrabold uppercase tracking-wide text-white shadow-xl hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60 ${live ? "bg-alert ring-4 ring-alert/30" : "bg-white/15 ring-2 ring-white/40"}`}><Icon name="play" />{b.label ?? ui("watchLive")}</a>
              </div>
            </div>
          </div></section>,
        );
        break;
      }
      case "petitions": {
        const nf = new Intl.NumberFormat(locale);
        out.push(
          <Wrap key={key} b={b}>
            <div className="grid gap-6 lg:grid-cols-3">
              {(b.items as { title: string; text: string; signatures?: number; goal?: number }[]).map((it) => {
                const hasCount = typeof it.signatures === "number" && typeof it.goal === "number" && it.goal > 0;
                const pct = hasCount ? Math.min(100, Math.round((it.signatures! / it.goal!) * 100)) : 0;
                return (
                  <article key={it.title} className={`${cardBox} flex flex-col p-6`}>
                    <h3 className="text-xl font-bold">{it.title}</h3>
                    <p className="mt-2 text-sm text-muted">{it.text}</p>
                    {hasCount && (
                      <div className="mt-5">
                        <div className="flex justify-between text-sm font-semibold"><span>{nf.format(it.signatures!)} {ui("signatures")}</span><span className="text-muted">{ui("goal")} : {nf.format(it.goal!)}</span></div>
                        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-alert" style={{ width: `${pct}%` }} /></div>
                      </div>
                    )}
                    <details className="mt-5">
                      <summary className={`${btnAlert} inline-flex w-full cursor-pointer list-none items-center justify-center gap-2`}><Icon name="pen" />{ui("sign")}</summary>
                      <div className="mt-4"><Forms kind="petition" /></div>
                    </details>
                  </article>
                );
              })}
            </div>
          </Wrap>,
        );
        break;
      }
      case "sitemap":
        out.push(<Wrap key={key} b={b}><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{FOOTER_GROUPS.map((g) => <div key={g.title}><ul className="space-y-2 text-sm">{g.keys.map((k) => <li key={k}><Link className="text-brand hover:underline" href={`/${k}`}>{k === "aide" ? ui("aid") : labelOf(pages[k])}</Link></li>)}</ul></div>)}</div></Wrap>);
        break;
    }
  }
  return <>{out}</>;
}
