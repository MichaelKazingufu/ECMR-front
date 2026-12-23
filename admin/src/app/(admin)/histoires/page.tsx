"use client"

import { useEffect } from "react"
import { useTopLoader } from "nextjs-toploader"
import { toast } from "sonner"
import { DataTable } from "./components/data-table"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { deletePost, getPosts } from "@/lib/features/posts/postReducer"
import { getErrorMessage } from "@/utils/helpers"
import { PostType } from "@/utils/enums"

export default function HistoiresPage() {
  const { posts } = useAppSelector((state) => state.posts)
  const dispatch = useAppDispatch()
  const loader = useTopLoader()

  const load = async () => {
    loader.start()
    try {
      await dispatch(getPosts(PostType.HISTOIRE)).unwrap()
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    } finally {
      loader.done()
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const result = await dispatch(deletePost(id)).unwrap()
      toast.success(result.message)
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  useEffect(() => {
    void load()
  }, [])

  return (
    <div className="@container/main w-full min-w-0 px-4 lg:px-6">
      <header className="mb-6 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Histoires des journalistes
        </h1>
        <p className="text-sm text-muted-foreground">
          Découvrez et gérez les récits partagés par les journalistes.
        </p>
      </header>
      <DataTable posts={posts} onDelete={handleDelete} />
    </div>
  )
}
