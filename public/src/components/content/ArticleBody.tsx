"use client"

import React from 'react'
import { useTranslations } from 'next-intl'
import Sidebar from './Sidebar'
import { Eye } from 'lucide-react'
import ShareButtons from './share-buttons'
import BlogContent from './BlogContent'
import { NewsArticle } from '@/types/external-content'

interface Props{
    post: NewsArticle
    popular: NewsArticle[]
}

export default function ArticleBody({post, popular }:Props) {
  const t = useTranslations("ui")

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <article className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_16px_50px_rgba(11,42,74,0.08)] lg:col-span-8">
            <header className="px-6 pb-7 pt-7 sm:px-8 sm:pt-9 md:px-10">
                {post.category && (
                    <div className="mb-4 flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-alert" />
                        <span className="text-xs font-bold uppercase tracking-[0.18em] text-alert">{post.category}</span>
                    </div>
                )}

                <h1 className="max-w-4xl text-lg font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl md:text-[2.25rem]">
                    {post.title}
                </h1>

                <div className="mt-7 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow-sm">
                            ECMR
                        </div>
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wide text-ink">Eastern Congo Media Relief</div>
                            {post.publishedAt && (
                                <time className="mt-0.5 block text-sm text-muted">{post.publishedAt}</time>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {post.views && (
                            <div className="flex items-center gap-1.5 rounded-full bg-soft px-3 py-2 text-sm font-semibold text-muted">
                                <Eye className="h-4 w-4" />
                                <span>{post.views}</span>
                            </div>
                        )}
                        <ShareButtons />
                    </div>
                </div>
            </header>

            <div className="px-6 pb-8 pt-7 sm:px-8 md:px-10 md:pb-12">
                <BlogContent content={post.content} />
            </div>
        </article>

        <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-line bg-card p-5 shadow-sm lg:sticky lg:top-28 sm:p-6">
                <Sidebar popular={popular} heading={t("mostPopular")} />
            </div>
        </aside>
    </div>
  )
}
