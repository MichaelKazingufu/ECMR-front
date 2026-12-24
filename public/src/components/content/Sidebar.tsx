"use client"

import React from "react"
import Link from "next/link"
import AsideArticle from "./aside-article"
import { BlogType } from "@/utils/types"
import { dateFormater } from "@/utils/helpers"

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
    popular: BlogType[]
    heading: string
}

export default function Sidebar({ popular, heading }: Props) {
  return (
    <aside>
      <div className="flex items-center gap-6 mb-6 ">
        <div className="bg-black rounded-lg text-white px-4 py-2 font-semibold text-sm">{heading}</div>
        <div className="flex-1 h-[2px] bg-stone-300" />
      </div>

      <div className="space-y-6">
        {popular.map((p) => (
            <Link key={p.id} href={`/blog/articles/${p.id}/${p.slug}`} className="flex items-start gap-4">
                <div className="w-24 h-20 relative rounded-xl flex-shrink-0 overflow-hidden rounded">
                    <img src={p.thumbnail} alt={p.title} className="object-cover w-full h-full" />
                </div>

                <div>
                    <p className="text-md font-bold leading-tight">{p.title}</p>
                    <div className="text-sm text-muted-foreground mt-1">{dateFormater(p.publishedAt)}</div>
                </div>
            </Link>
        ))}
      </div>
    </aside>
  )
}
