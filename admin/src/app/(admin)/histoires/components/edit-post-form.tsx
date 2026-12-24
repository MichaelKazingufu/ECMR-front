import React, { useEffect, useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { cn } from "@/lib/utils"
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
import { ContentType,  PostStatus} from '@/utils/enums'
import { useAppDispatch, useAppSelector, useAppStore } from '@/lib/hooks'
import { AuthorType, CategoryDataTable, CreatePostDto, GetAuthorType, GetSinglePostReturn, UpdatePostDto } from '@/utils/types'
import { getCategories } from '@/lib/features/categories/categoryReducer'
import { getAuthors } from '@/lib/features/authors/authorReducer'
import { useRouter } from 'next/navigation'
import { cleanData, getErrorMessage } from '@/utils/helpers'
import type {Editor} from '@tiptap/react'
import { createPost, publishPost, updatePost } from '@/lib/features/posts/postReducer'
import { toast } from 'sonner'

const postFormSchema = z.object({
  title: z.string().nonempty(),
  category: z.string().nonempty(),
  postContentType: z.nativeEnum(ContentType),
  coverImage: z.instanceof(File).optional()

})

export type FormValues = z.infer<typeof postFormSchema>

export default function EditPostForm({post}:{post: GetSinglePostReturn}) {
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<{id: string, name: string}[]>()
    const [authors, setAuthors] = useState<AuthorType[]>()
    const dispatch = useAppDispatch()
    const router = useRouter()
    const [editor, setEditor] = useState<Editor | null>(null)
    const [fileError, setFileError] = useState<string>('')
    const [status, setStatus] = useState<PostStatus | null>(null)
    const [postId, setPostId] = useState<string | null>()

    const form = useForm<FormValues>({
        resolver: zodResolver(postFormSchema),
        defaultValues: {
          title: post && post.title,
          category: post && post.category.id,
          postContentType: post && post.contentType,
          coverImage: undefined
        },
    })

    useEffect(()=>{
        if(post){
            setStatus(post.status)
            setCategories(post.categories)
            setAuthors(post.authors)
        }
    },[])

    const onSubmit = async (data: FormValues) =>{
        try {
            // if post content is empty alert error
            if(editor?.isEmpty) alert('post content is empty')

            setLoading(true)

            // clean the data, remove the empty data
            const dataClean = await cleanData(data)


            if(editor){

                const content = editor?.getHTML()

                const parser = new DOMParser()

                const doc = parser.parseFromString(content!, 'text/html')

                const img = doc.querySelector('img')?.getAttribute('src') ?? null

                const split = img?.split('/')

                const thumbnail = split && `${split[3]}/${split[4]}`

                // if content is text, create the dto and submit
                const payload = {
                    postId: post.id,
                    body: {
                        title: dataClean.title,
                        content: editor?.getHTML(),
                        contentType: dataClean.postContentType,
                        categoryId: dataClean.category,
                        ...(thumbnail && {thumbnail})
                    }
                }

                const response = await dispatch(updatePost(payload)).unwrap()

                setLoading(false)

                setStatus(response.post.status)

                setPostId(response.post.id)

                toast.success(response.message)

                router.back()
            }     
    
        } catch (error: unknown) {
            setLoading(false)
            toast.error(getErrorMessage(error))
        }
    
    
    } 

    const handlePublisPost = async (data: FormValues)=>{
        try {
            // if post content is empty alert error
            if(editor?.isEmpty) alert('post content is empty')

            setLoading(true)

            // clean the data, remove the empty data
            const dataClean = await cleanData(data)

            if(editor){
                const content = editor?.getHTML()

                const parser = new DOMParser()

                const doc = parser.parseFromString(content!, 'text/html')

                const img = doc.querySelector('img')?.getAttribute('src') ?? null

                const split = img?.split('/')

                const thumbnail = split && `${split[3]}/${split[4]}`

                // if content is text, create the dto and submit
                const payload = {
                    postId: post.id,
                    body: {
                        title: dataClean.title,
                        content: editor?.getHTML(),
                        contentType: dataClean.postContentType,
                        categoryId: dataClean.category,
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
    
        } catch (error: unknown) {
            setLoading(false)
            console.log(error)
            // toast.error(error)
        }
    }
  return (
    <>
        <Form {...form}>
            <form  onSubmit={status === PostStatus.DRAFT ? form.handleSubmit(handlePublisPost) : form.handleSubmit(onSubmit)}>
                <div className="grid gap-6">
                    <div className="grid gap-4">
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="font-medium text-gray-900">Titre de l&apos;article *</FormLabel>
                            <FormControl>
                            <Input
                                placeholder="Enter post title..."
                                className="w-full rounded-lg border border-gray-300 bg-white/5 px-3.5 py-2.5 text-sm placeholder-gray-500 outline-none transition-colors focus:border-allen-green focus:ring-1 focus:ring-allen-green"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage className="text-[8px]"/>
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className='text-gray-900'>Categorie *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                <SelectTrigger className="cursor-pointer w-full text-gray-900 data-[placeholder]:text-gray-500">
                                    <SelectValue className="text-gray-900" placeholder="categorie"/>
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent className=''>
                                    {categories && categories.map(category => (
                                        <SelectItem key={category.id} className=''  value={category.id}>{category.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-[8px] "/>
                            </FormItem>
                        )}
                        />
                    <FormField
                        control={form.control}
                        name="postContentType"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className='text-gray-900'>Type de contenu *</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                <SelectTrigger className="cursor-pointer w-full text-gray-900 data-[placeholder]:text-gray-500">
                                    <SelectValue className='text-gray-500' placeholder="Type de contenu"/>
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem  value={ContentType.TEXT}>Text</SelectItem>
                                    <SelectItem  value={ContentType.VIDEO}>Video</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-[8px] "/>
                            </FormItem>
                        )}
                        />  
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Contenu de l&apos;article <span className="text-red-500">*</span></label> 
                    <div className='border rounded-lg'>
                        <SimpleEditor onEditorReady={setEditor} content={post && post.content} />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <Button 
                            type='button'
                            onClick={()=> router.back()} 
                            className="border border-gray-300 px-4 py-2.5 text-xs text-gray-700 transition-colors bg-gray-50">
                            Cancel
                        </Button>
                        {status !== PostStatus.DRAFT && (
                            <Button 
                                type='submit'
                                className="inline-flex items-center gap-2 rounded-lg bg-allen-green px-5 py-2.5 text-xs text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed" 
                                disabled={loading} >
                                {loading &&(
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                                )}
                                Save changes
                                <CheckCheckIcon/>
                            </Button>
                        )}
                        {status === PostStatus.DRAFT && (
                            <Button 
                                type='submit'
                                className="inline-flex items-center gap-2 rounded-lg bg-allen-green px-5 py-2.5 text-xs text-white shadow-sm transition-colors hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed" 
                                disabled={loading} >
                                {loading &&(
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                                )}
                                publish post
                                <Send/>
                            </Button>
                        )}
                    </div>
                    </div>
                </div>
            </form>
        </Form>
    </>
  )
}
