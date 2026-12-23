"use client"

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import EditPostForm from "../components/edit-post-form";
import { useEffect, useState } from "react";
import { getPostById } from "@/lib/features/posts/postReducer";
import { useAppDispatch } from "@/lib/hooks";
import { GetSinglePostReturn } from "@/utils/types";

export default function Page() {

  const router = useRouter()
  const dispatch = useAppDispatch()
  // get router params
  const params = useParams()
  const postId = params.id as string

  const [post, setPost] = useState<GetSinglePostReturn>()
  const [loader, setLoader] = useState<boolean>()

  useEffect(()=>{
    async function getPost(){
      try {

        setLoader(true)

        const res = await dispatch(getPostById(postId)).unwrap()

        setPost(res.post)
        setLoader(false)
        
      } catch (error) {
        
      }
    }
    getPost()
  },[])
  return (
    <div className="bg-white m-6 p-6 rounded-xl max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-4">
        <Button className="border border-gray-300 px-3 py-1.5 text-sm text-gray-600 bg-gray-50 hover:border-gray-200 hover:bg-gray-100" onClick={()=> router.back()}>
          <ArrowLeft className="h-4 w-4" /> Posts
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Modifier l&apos;Article</h1>
      </div>
      {loader? (
        <div className="items-center justify-center flex">
          <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
        </div>
      ):(
        <>
          {post && <EditPostForm post={post} />}
        </>
      )}
    </div>
  );
}
