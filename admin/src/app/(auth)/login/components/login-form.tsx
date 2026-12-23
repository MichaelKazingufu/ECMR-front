"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { cleanData } from "@/utils/helpers"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { login} from "@/lib/features/auth/authReducer"
import { useRouter } from "next/navigation"
import AlertError from "./alert-error"
import { Loader2, LogIn } from "lucide-react"

const loginFormSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

type LoginFormValues = z.infer<typeof loginFormSchema>

export function LoginForm() {

  const router = useRouter()

  const {error, loading} = useAppSelector(state => state.auth)
  const dispatch = useAppDispatch()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormValues) =>{
    try {
      
      const dataClean = await cleanData(data)
  
      const user = await dispatch(login(dataClean)).unwrap()
  
      form.reset()
  
      return router.push('/')

    } catch (error) {
      console.log('error from login form: ', error)
    }


  } 

  return (
    <div className={cn("flex flex-col gap-6")} >
      <Card>
        {error && <AlertError error={error}/>}

        <CardHeader className="text-center">
          <CardTitle className="text-sm font-bold">Bon retour !</CardTitle>
          <CardDescription className="text-[10px] ">
            Entrer vos identifiants pour vous connecter 
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} >
              <div className="grid gap-6">
                <div className="grid gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px]">Email</FormLabel>
                        <FormControl>
                          <Input
                            className="placeholder:text-[10px] "
                            placeholder="test@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-[8px]"/>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center">
                          <FormLabel className="text-[10px] ">Mot de Passe</FormLabel>
                          <a
                            href="/auth/forgot-password"
                            className="ml-auto text-sm underline-offset-4 hover:underline text-[10px]"
                          >
                            Mot de passe oublié?
                          </a>
                        </div>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage className="text-[8px]" />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full mt-4 bg-cyan-700 dark:bg-white hover:bg-cyan-500 text-[10px]" disabled={loading} >
                    {loading &&(
                      <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                    )}
                    Connexion
                    <LogIn/>
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
