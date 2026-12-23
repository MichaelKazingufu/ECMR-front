"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent,CardHeader, CardTitle } from "@/components/ui/card"
import Profile from "./components/profile"
import Security from "./components/security"
import { LogOut, Pencil, Plus } from "lucide-react"
import Administration from "./components/administration"
import { UserProfileType } from "@/types/apiTypes"
import { useAppDispatch } from "@/lib/hooks"
import { getMe } from "@/lib/features/admin/adminReducer"



const menuItems = [
  { id: "profile", label: "Mon Profil" },
  { id: "password", label: "Mot de passe" },
  { id: "administration", label: "Administration" },
  { id: "logout", label: "Deconnexion" },
] as const

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<(typeof menuItems)[number]["id"]>("profile")

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em]">Paramètres</p>
          <h1 className="text-sm font-semibold">Gerer votre compte en toute securité</h1>
          <p className="max-w-2xl text-[10px]">Utiliser le menu à gauche pour naviguer dans les differentes options.</p>
        </div>

        <Card className="rounded-xl p-4 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                <div className="space-y-4 m-4">
                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                        const isActive = activeTab === item.id
                        const isLogout = item.id === "logout"
                        return (
                            <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveTab(item.id)}
                            className={`flex w-full items-center justify-between rounded-sm py-2 px-3 text-left text-[10px] transition ${
                                isActive
                                ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                                : "hover:bg-amber- "
                            } ${isLogout ? "text-rose-600 hover:bg-rose-50" : ""}`}
                            >
                            <span>{item.label}</span>
                            </button>
                        )
                        })}
                    </nav>
                </div>

                <section className="space-y-6">
                    {activeTab === "profile" && (
                      <Profile />
                        
                    )}

                    {activeTab === "password" && (
                        <Security/>
                    )}

                    {activeTab === "administration" && (
                        <Administration/>
                    )}

                    {activeTab === "logout" && (
                    <Card className="overflow-hidden">
                        <CardHeader>
                        <div>
                            <CardTitle className="text-xs">Deconnexion</CardTitle>
                        </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                        <p className="text-[10px]">
                            vous pouvez facilement vous deconnecter à tout moment. votre session sera terminé et vous serez redirigé à la page de connexion. 
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-4">
                            <Button variant='outline' className="text-[10px]" onClick={()=> setActiveTab("profile")}>
                                Retour au profile
                            </Button>
                            <Button variant='destructive' className="text-[10px]" >
                                <LogOut className="mr-1 size-3" />
                                Deconnexion
                            </Button>
                        </div>
                        </CardContent>
                    </Card>
                    )}
                </section>
            </div>
        </Card>

      </div>
    </div>
  )
}
