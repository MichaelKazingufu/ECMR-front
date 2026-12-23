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
import { AddWasherDto } from "@/types/apiTypes"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { addNewWasher } from "@/lib/features/washers/washersReducer"
import { cleanData, playSound } from "@/utils/helpers"
import { toast } from "sonner"
import { Role } from "@/utils/enums"
import { addNewAdmin } from "@/lib/features/admin/adminReducer"

const userFormSchema = z.object({
  name: z.string().nonempty('ce champs est obligatoire'),
  email: z.string().email('adresse email invalide').nonempty(),
  telephone: z.string().nonempty('ce champs est obligatoire'),
  role: z.enum(Role, 'Veuillez selectionner un role')
})

type FormValues = z.infer<typeof userFormSchema>

export function AddAdminForm({load}:{load: ()=> void}) {
  // dialog state
  const [open, setOpen] = useState(false)

  // init redux
  const [loading, setLoading] = useState<boolean>(false)
  const dispatch = useAppDispatch()
  
  //initial state for the form
  const form = useForm<FormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: "",
      email: "",
      telephone: "",
      role: undefined,
    },
  })

    async function onSubmit(data: FormValues) {

        try {

            setLoading(true)
            const response = await dispatch(addNewAdmin(data)).unwrap()
            setLoading(false)
        
            //check if it worked
            if(response.success){
                load()
                form.reset()
                setOpen(false)
                playSound('success')
                toast.success(response.message ,{
                    position: 'top-right',
                })
                return    
            }
        } catch (error: any) {
            setLoading(false)
            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
            })
        }
    }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" className="cursor-pointer text-[10px]">
            <Plus/>
            Add admin
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
            <DialogTitle className="text-xs">Ajouter un nouvel administrateur</DialogTitle>
            <DialogDescription className="text-[10px] ">
                Ajouter un nouvel admin en toute securite et octroyer lui un role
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
                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] ">Role</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl className="text-[8px]">
                          <SelectTrigger className="cursor-pointer w-full">
                            <SelectValue placeholder="Selectionnez un role"/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem 
                            className="text-[10px]" 
                            value={Role.SUPER_ADMIN}>SUPER ADMIN</SelectItem>
                          <SelectItem 
                            className="text-[10px]" 
                            value={Role.ADMIN}>ADMIN</SelectItem>
                        </SelectContent>
                      </Select>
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
