import React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import {getRecents } from "@/utils/helpers"
import ArticleBody from "@/components/content/ArticleBody"
import { getSingleTextPost } from "@/lib/api/next-server-api"

type Props = {
    params: Promise<{
        id: string
        slug: string
    }>
}

export async function generateMetadata({params}: Props){
    const {id} = await params

    const data = await getSingleTextPost(id) 

    if(!data){
        return {}
    }

    return{
        title: data.post.title,
        description: data.post.summary,
        openGraph: {
            title: data.post.title,
            description: data.post.summary,
            images: [
                {
                    url: data.post.thumbnail
                }
            ]
        },
        twitter:{
            card: "summary_large_image",
            title: data.post.title,
            description: data.post.summary,
            images: [data.post.thumbnail]
        }
    }
}

export default async function Page({ params }: Props) {

    const {id , slug} = await params
    const data = await getSingleTextPost(id) 
    const popular = data.posts

    if(!data){
        notFound()
    }

    return (
        <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-14">
            <ArticleBody post={data.post} popular={popular} />
        </main>
    )
}
