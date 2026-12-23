"use client"

import * as React from "react"
import {
  LayoutPanelLeft,
  LayoutDashboard,
  Mail,
  CheckSquare,
  MessageCircle,
  Calendar,
  Shield,
  AlertTriangle,
  Settings,
  HelpCircle,
  CreditCard,
  LayoutTemplate,
  Users,
  Package,
  Sparkles,
  Wallet,
  BadgePercent,
  Megaphone,
  Tag,
  BadgeDollarSign,
  SettingsIcon,
  Receipt,
  Banknote,
  ShieldCheck,
} from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"
import { SidebarNotification } from "@/components/sidebar-notification"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "ShadcnStore",
    email: "store@example.com",
    avatar: "",
  },
  navGroups: [
    {
      label: "Home",
      items: [
        {
          title: "Tableau de bord",
          url: "/dashboard",
          icon: LayoutPanelLeft,
          color: 'text-purple-900'
        },
      ],
    },
    {
      label: "Menu",
      items: [
        {
          title: "Categories",
          url: "/categories",
          icon: Package,
          color: 'text-amber-500'
        },
        {
          title: "Histoire",
          url: "/histoires",
          icon: Package,
          color: 'text-amber-500'
        },
        {
          title: "Actualites",
          url: "/actualites",
          icon: Sparkles,
          color: 'text-amber-900'
        },
        {
          title: "Ressources",
          url: "/ressources",
          icon: Users,
          color: 'text-cyan-500'
        },
      ],
    },
    {
      label: "Settings",
      items: [
        {
          title: "Paramètres",
          url: "/settings",
          icon: SettingsIcon,
          color: 'text-purple-500'
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <Logo className="text-current" />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navGroups.map((group) => (
          <NavMain key={group.label} label={group.label} items={group.items} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarNotification />
      </SidebarFooter>
    </Sidebar>
  )
}
