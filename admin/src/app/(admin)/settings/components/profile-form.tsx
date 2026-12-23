"use client"

import { useEffect, useState } from "react"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2, Pencil, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddWasherDto, UserProfileType } from "@/types/apiTypes"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { addNewWasher } from "@/lib/features/washers/washersReducer"
import { cleanData, playSound } from "@/utils/helpers"
import { toast } from "sonner"
import { updateAdmin } from "@/lib/features/admin/adminReducer"

const userFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  telephone: z.string(),
})

type FormValues = z.infer<typeof userFormSchema>

type  Props = {
  profile: UserProfileType
  setProfile: (data: UserProfileType)=> void
}

export function ProfileForm({profile, setProfile}:Props) {
  // dialog state
  const [open, setOpen] = useState(false)

  // init redux
  const {loading } = useAppSelector(state => state.washers)
  const dispatch = useAppDispatch()
  
  //initial state for the form
  const form = useForm<FormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: "",
      email: "",
      telephone: "",
    },
  })

  useEffect(()=>{
    if (profile) {
      form.reset({
        name: profile.name,
        email: profile.email,
        telephone: profile.telephone
      })
    }
  },[form, profile])

  async function onSubmit(data: FormValues) {

    // clean data and remove empty data
    const cleanedData = cleanData(data)

    try {
      
      // send data to redux thunk for api call
      const res = await dispatch(updateAdmin(cleanedData)).unwrap()
  
      //check if it worked
      if(res.success){
        setProfile(res.user)
        form.reset()
        setOpen(false)
        playSound('success')
        toast.success(res.message ,{
          position: 'top-right',
        })
        return    
      }
    } catch (error: any) {
      
      playSound('fail')
      toast.error(error ,{
        position: 'top-right',
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant='outline' className="text-[10px]" >
            <Pencil className="mr-1 size-3" />
            Editer
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xs">Modifier vos informations</DialogTitle>
          <DialogDescription className="text-[10px] ">
            Les mis à jour seront appliqué immediatemment! 
          </DialogDescription>
        </DialogHeader>
        <Form {...form} >
          <form onSubmit={form.handleSubmit(onSubmit)}  className="space-y-4 mt-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px]">Nom complet</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px] " placeholder="John doe" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telephone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Telephone</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px]" placeholder="+243 983727872" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Email</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px]" placeholder="Johndoe@outlook.com" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />

              <Button type="submit" className="cursor-pointer text-[10px]">
                {loading &&(
                  <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                )}
                Sauvergarder
              </Button> 
            
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
