import { Link } from "@/i18n/navigation";
import type { Item } from "@/lib/content";
import { Img } from "@/components/ui";

const cardBox = "rounded-2xl border border-line bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md";
const gridColumns = (count = 3) =>
  count === 2 ? "sm:grid-cols-2" : count === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : count === 6 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-3";

export function ContentSection({
  children,
  title,
  text,
  tone,
  narrow = false,
}: {
  children: React.ReactNode;
  title?: string;
  text?: string;
  tone?: "soft";
  narrow?: boolean;
}) {
  return (
    <section className={`py-14 ${tone === "soft" ? "bg-soft" : ""}`}>
      <div className={`mx-auto px-4 ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>
        {title && <h2 className="text-3xl font-extrabold">{title}</h2>}
        {text && <p className="mt-3 max-w-2xl text-muted">{text}</p>}
        <div className={title || text ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function IconCardGrid({ items, columns = 3, readMore }: { items: Item[]; columns?: number; readMore?: string }) {
  return (
    <div className={`grid gap-5 ${gridColumns(columns)}`}>
      {items.map((item) => {
        const content = (
          <div className="p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{item.tag ?? "•"}</span>
            <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.text}</p>
            {item.href && readMore && <span className="mt-3 inline-block text-sm font-semibold text-brand">{readMore}</span>}
          </div>
        );
        return item.href ? (
          <Link key={item.title} href={item.href} className={`${cardBox} block overflow-hidden`}>{content}</Link>
        ) : (
          <div key={item.title} className={`${cardBox} overflow-hidden`}>{content}</div>
        );
      })}
    </div>
  );
}

export function MediaCardGrid({ items, columns = 3, readMore }: { items: Item[]; columns?: number; readMore?: string }) {
  return (
    <div className={`grid gap-5 ${gridColumns(columns)}`}>
      {items.map((item) => {
        const content = (
          <>
            {item.image && <Img name={item.image} alt={item.title} />}
            <div className="p-5">
              {item.tag && <p className="text-xs font-semibold uppercase text-alert">{item.tag}{item.meta && <span className="ml-2 font-normal normal-case text-muted">· {item.meta}</span>}</p>}
              <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
              {item.text && <p className="mt-2 text-sm text-muted">{item.text}</p>}
              {item.href && readMore && <span className="mt-3 inline-block text-sm font-semibold text-brand">{readMore}</span>}
            </div>
          </>
        );
        return item.href ? (
          <Link key={item.title} href={item.href} className={`${cardBox} block overflow-hidden`}>{content}</Link>
        ) : (
          <div key={item.title} className={`${cardBox} overflow-hidden`}>{content}</div>
        );
      })}
    </div>
  );
}

export function NumberedSteps({ items, columns = 3 }: { items: Item[]; columns?: number }) {
  return (
    <ol className={`grid gap-5 ${gridColumns(columns)}`}>
      {items.map((item, index) => (
        <li key={item.title} className={`${cardBox} p-6`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{index + 1}</span>
          <h3 className="mt-3 font-bold">{item.title}</h3>
          <p className="mt-1 text-sm text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((item) => (
        <details key={item.q} className="p-5">
          <summary className="cursor-pointer font-semibold">{item.q}</summary>
          <p className="mt-2 text-sm text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function SplitFeature({
  title,
  text,
  image,
  bullets,
  reverse = false,
  href,
  label,
}: {
  title?: string;
  text?: string;
  image?: string;
  bullets?: string[];
  reverse?: boolean;
  href?: string;
  label?: string;
}) {
  if (typeof title !== "string" || typeof text !== "string" || typeof image !== "string") {
    throw new Error("SplitFeature requires title, text, and image.");
  }

  return (
    <ContentSection>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className={reverse ? "lg:order-2" : ""}><Img name={image} ratio="aspect-[4/3]" className="rounded-3xl shadow-lg" alt={title} /></div>
        <div>
          <h2 className="text-3xl font-extrabold">{title}</h2>
          <p className="mt-3 text-muted">{text}</p>
          {bullets && <ul className="mt-5 space-y-2">{bullets.map((bullet) => <li key={bullet} className="flex gap-2"><span className="text-brand">✓</span>{bullet}</li>)}</ul>}
          {href && label && <Link href={href} className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">{label}</Link>}
        </div>
      </div>
    </ContentSection>
  );
}

export function TimelineList({ items }: { items: { year: string; title: string; text: string }[] }) {
  return (
    <ol className="space-y-6 border-l-2 border-brand pl-6">
      {items.map((item) => (
        <li key={item.title} className="relative">
          <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full bg-alert ring-4 ring-surface" />
          <p className="text-sm font-bold text-brand">{item.year}</p>
          <h3 className="font-bold">{item.title}</h3>
          <p className="text-sm text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CallToAction({ title, text, href, label }: { title?: string; text?: string; href?: string; label?: string }) {
  if (typeof title !== "string" || typeof text !== "string" || typeof href !== "string" || typeof label !== "string") {
    throw new Error("CallToAction requires title, text, href, and label.");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="rounded-3xl bg-gradient-to-r from-brand-dark to-brand-navy p-8 text-center text-white sm:p-12">
        <h2 className="text-3xl font-extrabold">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">{text}</p>
        <Link href={href} className="mt-6 inline-block rounded-full bg-alert px-8 py-3 font-semibold shadow-lg hover:brightness-110">{label}</Link>
      </div>
    </section>
  );
}
