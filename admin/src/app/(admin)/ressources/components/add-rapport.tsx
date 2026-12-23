"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Loader2, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { toast } from "sonner"
import { createStaff, createUser } from "@/lib/features/users/userReducer"
import { DropzoneUpload } from "./dropzone-upload"
import { api } from "@/lib/api"
import { CreateStaffDto, PresignedPayload } from "@/utils/types"
import { getPresignedUrl, uploadRapport } from "@/lib/features/dashboard/dashboardReducer"

type AssetUrl = {
  secure_url: string
  public_id: string
}

export function AddRapport({load}:{load: ()=> void}) {
  // dialog state
  const [open, setOpen] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState<AssetUrl | null>(null)

  // init redux
  const [loading, setLoading] = useState<boolean>(false)
  const dispatch = useAppDispatch()

  async function onSubmit() {

    try {

      setLoading(true)
  
      if(file !== null){

        const presignedPayload: PresignedPayload = {
          fileName: file.name,
          contentType: file.type,
          payload: "report"
        }
  
        // 1. Fetch the presigned URL from NestJS backend
        const signature = await dispatch(getPresignedUrl(presignedPayload)).unwrap()
      
        if (signature) {
          // 2. Upload the file binary directly to Cloudflare R2
          const uploadRes = await fetch(signature.uploadUrl, {
            method: 'PUT',
            body: file,
            headers: {
              'Content-Type': file.type, // Critical match for R2 check
            },
          })

          if (uploadRes.ok) {
            const payload = {
              fileName: file.name,
              fileKey: signature.key,
              url: uploadRes.url,
              mimeType: file.type,
              size: file.size  
            }
            const response = await dispatch(uploadRapport(payload)).unwrap() 
            setFile(null)
            load()
            toast.success(response.message)
            setLoading(false)
            setOpen(false)
            return 
          } else {
            toast.error('upload failed')
            setLoading(false)
            return
          }
        }
      }
  
      toast.error("file should not be empty")
      setLoading(false)
    } catch {
      setLoading(false)
      toast.error('upload failed')
    }


  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-10 cursor-pointer rounded-lg px-4 text-sm">
          <Plus className="h-4 w-4" />
          Add Ressources
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl border-border bg-card text-card-foreground">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-foreground">Ajouter un rapport</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Sélectionnez un fichier PDF à partager dans vos ressources.
          </DialogDescription>
        </DialogHeader>
          <DropzoneUpload setFile={setFile} />
          <Button onClick={()=>onSubmit()} className="mt-4 h-10 cursor-pointer rounded-lg px-4 text-sm" disabled={loading}>
            {loading &&(
              <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
            )}
            Sauvergarder
          </Button>
      </DialogContent>
    </Dialog>
  )
}
