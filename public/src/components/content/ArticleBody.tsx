"use client"

import React, { useEffect } from 'react'
import Sidebar from './Sidebar'
import { Eye, MessageCircle } from 'lucide-react'
import ShareButtons from './share-buttons'
import BlogContent from './BlogContent'
import { NewsArticle } from '@/types/external-content'

interface Props{
    post: NewsArticle
    popular: NewsArticle[]
}

export default function ArticleBody({post, popular }:Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <article className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
                {/* <Badge className="bg-rose-600 text-white">{post.category}</Badge> */}
                <h1 className="text-3xl md:text-4xl font-serif font-semibold">{post.title}</h1>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-emerald-600 flex items-center justify-center text-white font-semibold">A</div>
                        <div>
                            <div className="text-xs">{post.publishedAt}</div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                <   ShareButtons/>
                </div>
                
            </div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span>{post.views}</span>
                </div>
            </div>
            <BlogContent content={post.content} />
        </article>

        <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-28">
                <Sidebar popular={popular} heading='MOST POPULAR' />
            </div>
        </aside>
    </div>
  )
}
