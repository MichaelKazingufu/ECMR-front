import React, { useState } from 'react'
import { Loader2, Pencil, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { boolean, z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useAppDispatch } from '@/lib/hooks'
import { cleanData, playSound } from '@/utils/helpers'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { resetPassword } from '@/lib/features/auth/authReducer'
import { toast } from 'sonner'

const userFormSchema = z.object({
  oldPassword: z.string().nonempty(),
  newPassword: z.string().min(8, 'le mot de passe doit contenir au moins 8 caratères').nonempty(),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword,{
    message: "le mot de passe ne correspond pas",
    path: ["confirmPassword"]
})

type FormValues = z.infer<typeof userFormSchema>

export default function Security() {
    const dispatch = useAppDispatch()
    const [loading, setLoading] = useState<boolean>(false)

    //initial state for the form
    const form = useForm<FormValues>({
        resolver: zodResolver(userFormSchema),
        defaultValues: {
            oldPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    })

    async function onSubmit(data: FormValues) {
    
        try {
            setLoading(true)
            const body = {
                oldPassword: data.oldPassword,
                newPassword: data.newPassword
            }
          
          // send data to redux thunk for api call
          const response = await dispatch(resetPassword(body)).unwrap()
          setLoading(false)

          if(response.success){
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
    <div className="border rounded-xl m-4 p-6">
        <div>
            <div className='text-xs mb-1'>Modifier le mot de passe</div>
            <div className='text-gray-500 text-[10px] '>Choississez un mot de passe fort pour assurer la protection de votre compte </div>
        </div>
        <Form {...form} >
            <form onSubmit={form.handleSubmit(onSubmit)}  className="space-y-4 mt-4">
                <FormField
                    control={form.control}
                    name="oldPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-[10px]">Mot de passe actuel</FormLabel>
                        <FormControl>
                        <Input 
                            type='password' 
                            className="!text-[10px] placeholder:text-[8px] " 
                            placeholder='Entrez votre mot de passe actuel'
                            {...field} />
                        </FormControl>
                        <FormMessage className="text-[8px] "/>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-[10px] ">Nouveau mot de passe</FormLabel>
                        <FormControl>
                        <Input 
                            type='password' 
                            className="!text-[10px] placeholder:text-[8px]"  
                            placeholder='Entrez votre nouveau mot de passe'
                            {...field} />
                        </FormControl>
                        <FormMessage className="text-[8px] "/>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="text-[10px] ">Confirmation de mot de passe</FormLabel>
                        <FormControl>
                        <Input 
                            type='password' 
                            className="!text-[10px] placeholder:text-[8px]"  
                            placeholder='confirmez votre mot de passe en le tapant de nouveau'
                            {...field} />
                        </FormControl>
                        <FormMessage className="text-[8px] "/>
                    </FormItem>
                    )}
                />
                <div className='flex justify-end'>
                    <Button type="submit" className="cursor-pointer text-[10px]">
                        {loading &&(
                            <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                        )}
                        Sauvergarder
                    </Button> 
                </div>
            </form>
        </Form>
    </div>
  )
}
