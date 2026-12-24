"use client"

import { useEffect, useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from '@/components/ui/input'
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'
import { CheckCheckIcon, Loader2, Send } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ContentType, PostStatus, PostType} from '@/utils/enums'
import { useAppDispatch } from '@/lib/hooks'
import { CreatePostDto, GetAuthorType, PresignedPayload } from '@/utils/types'
import { getCategories } from '@/lib/features/categories/categoryReducer'
import { getAuthors } from '@/lib/features/authors/authorReducer'
import { useRouter } from 'next/navigation'
import { getErrorMessage } from '@/utils/helpers'
import type {Editor} from '@tiptap/react'
import { createPost, publishPost } from '@/lib/features/posts/postReducer'
import { toast } from 'sonner'
import { VideoPostFields } from './video-post-fields'
import { MAX_FILE_SIZE } from '@/lib/tiptap-utils'
import { getPresignedUrl } from '@/lib/features/dashboard/dashboardReducer'

const postFormSchema = z.object({
  title: z.string().nonempty(),
  category: z.string().nonempty(),
  contentType: z.string().nonempty(),
  coverImage: z.instanceof(File).optional()

})

export type FormValues = z.infer<typeof postFormSchema>

export default function AddPostForm() {
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<{id: string, name: string}[]>()
    const [authors, setAuthors] = useState<GetAuthorType[]>()
    const dispatch = useAppDispatch()
    const router = useRouter()
    const [editor, setEditor] = useState<Editor | null>(null)
    const [fileError, setFileError] = useState<string>('')
    const [status, setStatus] = useState<PostStatus | null>(null)
    const [postId, setPostId] = useState<string>('')

    useEffect(()=>{
        async function getCats(){
            try {
                const res = await dispatch(getCategories()).unwrap()
                console.log(res)
                setCategories(res.categories)
            } catch (error) {
                
            }

        }getCats()
    },[])

    const form = useForm<FormValues>({
        resolver: zodResolver(postFormSchema),
        defaultValues: {
          title: "",
          category: "",
          contentType: "",
          coverImage: undefined
        },
    })

    const postType = form.watch("contentType");

    const onSubmit = async (data: FormValues) =>{
        try {
            // if post content is empty alert error
            if(editor?.isEmpty) alert('post content is empty')

            setLoading(true)

            const content = editor?.getHTML()

            const parser = new DOMParser()

            const doc = parser.parseFromString(content!, 'text/html')

            const img = doc.querySelector('img')?.getAttribute('src') ?? null

            const split = img?.split('/')
            
            const thumbnail = split && `${split[3]}/${split[4]}`

            if(editor){
                const contentType = Object.values(ContentType).find(
                    (value): value is ContentType => value === data.contentType
                )
                if (!contentType) {
                    toast.error("Please select a valid content type")
                    return
                }

                if(contentType !== ContentType.VIDEO){

                    // if content is text, create the dto and submit
                    const payload: CreatePostDto  = {
                        title: data.title,
                        content: editor?.getHTML(),
                        contentType,
                        postType: PostType.HISTOIRE,
                        thumbnail: thumbnail!, 
                        categoryId: data.category,
                    }

                    const response = await dispatch(createPost(payload)).unwrap()
    
                    setLoading(false)

                    setStatus(response.post.status)

                    setPostId(response.post.id)
    
                    return toast.success(response.message)
                }

                if (!data.coverImage) {
                    setFileError("A cover image is required")
                    return
                }

                if (data.coverImage.size > MAX_FILE_SIZE) {
                    setFileError(`File size exceeds maximum allowed (${MAX_FILE_SIZE / (1024 * 1024)}MB)`)
                    return
                }

                // Get signature from  backend
                const presignedPayload: PresignedPayload = {
                    fileName: data.coverImage.name,
                    contentType: data.coverImage.type,
                    payload: "image"
                }
            
                // 1. Fetch the presigned URL from NestJS backend
                const signature = await dispatch(getPresignedUrl(presignedPayload)).unwrap()
                

                if (signature) {

                    // 2. Upload the file binary directly to Cloudflare R2
                    const uploadRes = await fetch(signature.uploadUrl, {
                    method: 'PUT',
                    body: data.coverImage,
                    headers: {
                        'Content-Type': data.coverImage.type, // Critical match for R2 check
                    },
                    })
            
                
                    if(uploadRes.ok){

                        const payload: CreatePostDto  = {
                            title: data.title,
                            content: editor?.getHTML(),
                            contentType,
                            postType: PostType.HISTOIRE,
                            categoryId: data.category,
                            thumbnail: signature.key
                        }

                        const response = await dispatch(createPost(payload)).unwrap()
        
                        setLoading(false)

                        setStatus(response.post.status)

                        setPostId(response.post.id)
        
                        return toast.success(response.message)
                    }
                }
            }     
    
        } catch (error: unknown) {
            console.log(error)
            setLoading(false)
            const msg = getErrorMessage(error)
            toast.error(msg)
        }finally{
            setLoading(false)
        }
    
    
    } 

    const handlePublisPost = async (data: FormValues)=>{
        try {
            // if post content is empty alert error
            if(editor?.isEmpty) alert('post content is empty')

            setLoading(true)
            

            if(editor){
                const contentType = Object.values(ContentType).find(
                    (value): value is ContentType => value === data.contentType
                )
                if (!contentType) {
                    toast.error("Please select a valid content type")
                    return
                }
                const content = editor?.getHTML()

                const parser = new DOMParser()

                const doc = parser.parseFromString(content!, 'text/html')

                const img = doc.querySelector('img')?.getAttribute('src') ?? null

                const split = img?.split('/')

                const thumbnail = split && `${split[3]}/${split[4]}`

                // if content is text, create the dto and submit
                const payload = {
                    postId,
                    body: {
                        title: data.title,
                        ...(content && {content}),
                        contentType,
                        categoryId: data.category,
                        ...(thumbnail && {thumbnail})
                    }
                } 

                const response = await dispatch(publishPost(payload)).unwrap()

                setLoading(false)

                setStatus(response.post.status)

                setPostId(response.post.id)

                toast.success(response.message)

                return router.back()
            }
        } catch (error) {
            setLoading(false)
        }
    }
  return (
    <>
        <Form {...form}>
            <form className="grid gap-6" onSubmit={status === PostStatus.DRAFT ? form.handleSubmit(handlePublisPost) : form.handleSubmit(onSubmit)}>
                    <div className="grid gap-5">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-medium text-foreground">Titre de l&apos;article *</FormLabel>
                            <FormControl>
                            <Input
                                placeholder="Enter post title..."
                                className="h-11 w-full rounded-lg border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/30"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage className="text-xs"/>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className="font-medium text-foreground">Categorie *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                <SelectTrigger className="h-11 w-full cursor-pointer rounded-lg border-input bg-background text-foreground data-[placeholder]:text-muted-foreground">
                                    <SelectValue placeholder="categorie"/>
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categories && categories.map(category => (
                                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-xs"/>
                            </FormItem>
                        )}
                        />
                    <FormField
                        control={form.control}
                        name="contentType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className="font-medium text-foreground">Type de contenu *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                <SelectTrigger className="h-11 w-full cursor-pointer rounded-lg border-input bg-background text-foreground data-[placeholder]:text-muted-foreground">
                                    <SelectValue placeholder="Type de contenu"/>
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem  value={ContentType.TEXT}>Text</SelectItem>
                                <SelectItem  value={ContentType.VIDEO}>Video</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-xs"/>
                            </FormItem>
                        )}
                        />
                    {postType === ContentType.VIDEO && (
                        <VideoPostFields form={form} error={fileError} />
                    )}    
                    <label className="mb-1.5 block text-sm font-medium text-foreground">Contenu de l&apos;article <span className="text-destructive">*</span></label>
                    <div className="overflow-hidden rounded-xl border border-input bg-background focus-within:ring-2 focus-within:ring-primary/20">
                        <SimpleEditor onEditorReady={setEditor} />
                    </div>
                    <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-end">
                        <Button 
                            type="button"
                            variant="outline"
                            onClick={()=> router.back()} 
                            className="h-10 rounded-lg px-4 text-sm">
                            Cancel
                        </Button>
                        {status !== PostStatus.DRAFT && (
                            <Button 
                                type='submit'
                                className="h-10 gap-2 rounded-lg px-5 text-sm shadow-sm" 
                                disabled={loading} >
                                {loading &&(
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                                )}
                                submit post
                                <CheckCheckIcon className="h-4 w-4"/>
                            </Button>
                        )}
                        {status === PostStatus.DRAFT && (
                            <Button 
                                type='submit'
                                className="h-10 gap-2 rounded-lg px-5 text-sm shadow-sm" 
                                disabled={loading} >
                                {loading &&(
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                                )}
                                publish post
                                <Send className="h-4 w-4"/>
                            </Button>
                        )}
                    </div>
                    </div>
            </form>
        </Form>
    </>
  )
}
