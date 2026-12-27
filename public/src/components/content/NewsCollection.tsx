"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Icon } from "@/components/Icons";
import type { NewsArticle } from "@/types/external-content";
import { dateFormater } from "@/utils/helpers";
import { useRouter } from "next/navigation";

export default function NewsCollection({
  items,
  emptyMessage,
  // errorMessage,
}: {
  items: NewsArticle[];
  emptyMessage: string;
  errorMessage?: string;
}) {
  const router  = useRouter()
  const locale = useLocale()
  if (!items.length) {
    return <div className="mx-auto max-w-3xl"><p className="rounded-2xl border border-line bg-card p-6 text-center text-muted">{emptyMessage}</p></div>;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((article) => (
        <article 
          key={article.id} 
          className="overflow-hidden rounded-2xl border border-line bg-card shadow-sm" 
          onClick={()=> router.push(`/actualites/${article.id}/${article.slug}`)}>
          {article.thumbnail && (
            <div className="relative aspect-video">
              <Image src={article.thumbnail} alt={article.title} fill unoptimized className="object-cover" />
              {article.contentType === "VIDEO" && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-alert shadow-lg">
                    <span className="absolute inset-0 rounded-full bg-white/70 animate-ping" />
                    <Icon name="play" className="relative z-10 ml-1 h-6 w-6" />
                  </span>
                </span>
              )}
            </div>
          )}
          <div className="p-5">
            {(article.category || article.publishedAt) && <p className="text-xs font-semibold uppercase text-alert">{article.category}{article.category && article.publishedAt ? " · " : ""}{article.publishedAt && <time>{dateFormater(article.publishedAt, locale)}</time>}</p>}
            <h2 className="mt-1 text-lg font-bold">{article.title}</h2>
            <p className="mt-2 text-sm text-muted">{article.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
