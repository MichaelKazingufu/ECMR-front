"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { CommandSearch, SearchTrigger } from "@/components/command-search"
import { ModeToggle } from "@/components/mode-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import avatar from '../assets/avatar.jpg'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BellDot, BellIcon, CircleUser, LogOut } from "lucide-react"
import Link from "next/link"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { logout } from "@/lib/features/auth/authReducer"
import { toast } from "sonner"
import { getAvatarFallback, playSound } from "@/utils/helpers"
import { useRouter } from "next/navigation"

type User = {
  name: string
  email: string
  telephone: string
  photoPath: string | null
}

export function SiteHeader() {
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [user, setUser] = useState<User>()
  const dispatch = useAppDispatch()

  const getUser = async ()=>{
    const u = localStorage.getItem('user')
    if(u){

      setUser(JSON.parse(u))
    }
  }

  const router = useRouter()

  useEffect(() => {
    getUser()
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const disconnect = async ()=>{
    const user = await dispatch(logout()).unwrap()
    if(user){
      playSound('success')
      toast.success(user.message ,{
          position: 'top-right',
          })
      return router.push('/login')    
    }
  }

  return (
    <>
      <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
        <div className="flex w-full items-center gap-1 px-4 py-3 lg:gap-2 lg:px-6">
          <SidebarTrigger className="-ml-1" />
          <div className="ml-auto flex items-center gap-4">
            <ModeToggle />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Avatar>
                    <AvatarImage
                      className="grayscale"
                      src={user?.photoPath ?? undefined}
                    />
                    <AvatarFallback className="text-xs">
                      {user ? getAvatarFallback(user?.name ?? undefined) : "U"}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <div className="h-8 w-8 rounded-lg">
                      <Avatar>
                        <AvatarImage 
                          className="grayscale"
                          src={user?.photoPath ?? undefined}/>
                        <AvatarFallback>
                          {user && getAvatarFallback(user?.name ?? undefined)}
                        </AvatarFallback>  
                      </Avatar>
                      
                    </div>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-medium text-[10px]">
                        {user?.name}
                      </span>
                      <span className="text-muted-foreground truncate text-[8px]">
                        {user?.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="cursor-pointer text-[10px]">
                  <Button className="h-full" variant='ghost' onClick={()=> disconnect()}>
                    <LogOut />
                    Log out
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> 
          </div>
        </div>
      </header>
      <CommandSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  )
}
