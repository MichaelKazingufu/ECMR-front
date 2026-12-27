"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { useLocale } from "next-intl"
import { dateFormater } from "@/utils/helpers"
import { Icon } from "@/components/Icons"
import { NewsArticle } from "@/types/external-content"

interface PopularItem {
    id: string
    title: string,
    publishedAt: string,
    thumbnail: string,
    views: number,
    comments:number
    category: string
    slug: string
}

interface Props{
    popular: NewsArticle[]
    heading: string
}

export default function Sidebar({ popular, heading }: Props) {
  const locale = useLocale()

  return (
    <aside>
      <div className="mb-6 flex items-center gap-4">
        <div className="rounded-lg bg-brand-navy px-4 py-2 text-xs font-bold tracking-[0.12em] text-white">{heading}</div>
        <div className="h-px flex-1 bg-line" />
      </div>

      <div className="space-y-1">
        {popular.map((p) => (
            <Link key={p.id} href={`/actualites/${p.id}/${p.slug}`} className="group flex items-start gap-4 rounded-2xl p-2 transition-colors hover:bg-soft">
                {p.thumbnail && (
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-soft">
                        <Image src={p.thumbnail} alt={p.title} fill unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" />
                        {p.contentType === "VIDEO" && (
                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-alert shadow-lg">
                                    <span className="absolute inset-0 rounded-full bg-white/70 animate-ping" />
                                    <Icon name="play" className="relative z-10 ml-1 h-6 w-6" />
                                </span>
                            </span>
                        )}
                    </div>
                )}

                <div className="min-w-0 py-1">
                    <p className="line-clamp-2 text-sm font-bold leading-snug text-ink transition-colors group-hover:text-brand">{p.title}</p>
                    <div className="mt-2 text-xs font-medium text-muted">{dateFormater(p.publishedAt, locale)}</div>
                </div>
            </Link>
        ))}
      </div>
    </aside>
  )
}
