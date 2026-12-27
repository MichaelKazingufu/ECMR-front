import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { img } from "@/lib/images";
import type { PageDef } from "@/lib/content";

export function Img({ name, alt = "", ratio = "aspect-video", className = "", priority = false }: { name: string; alt?: string; ratio?: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${ratio} ${className}`}>
      <Image src={img(name)} alt={alt} fill unoptimized priority={priority} sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
    </div>
  );
}

export async function PageHero({ hero, crumbs }: { hero: PageDef["hero"]; crumbs: { label: string; href?: string }[] }) {
  const ui = await getTranslations("ui");
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy text-white">
      {/* {hero.image && <Img name={hero.image} ratio="absolute inset-0" className="opacity-40" priority />} */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-brand-dark/40" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <nav aria-label={ui("breadcrumb")} className="mb-4 text-xs text-white/75">
          <Link href="/" className="hover:underline">{ui("home")}</Link>
          {crumbs.map((c) => (
            <span key={c.label}> / {c.href ? <Link href={c.href} className="hover:underline">{c.label}</Link> : <span className="text-white">{c.label}</span>}</span>
          ))}
        </nav>
        {hero.eyebrow && (
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/80">
            <span className="h-2.5 w-2.5 rounded-full bg-alert" />{hero.eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{hero.title}</h1>
        {hero.text && <p className="mt-4 max-w-2xl text-lg text-white/85">{hero.text}</p>}
      </div>
    </section>
  );
}
