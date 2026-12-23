"use client"

import Link from "next/link";
import {
  Users,
  BookOpen,
  Heart,
  Handshake,
  PenLine,
  ArrowUpRight,
  ShieldCheck,
  File,
  Megaphone,
} from "lucide-react";
import { useAppDispatch } from "@/lib/hooks";
import { useEffect, useState } from "react";
import { getDashboardData } from "@/lib/features/dashboard/dashboardReducer";
import { DashboardDataType } from "@/utils/types";

interface StatCardProps {
  label: string;
  value: number;
  href: string;
  icon: React.ReactNode;
  accent: string;
}

function StatCard({ label, value, href, icon, accent }: StatCardProps) {
  
  return (
    <Link
      href={href}
      className="group flex min-h-3 items-center gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${accent}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-md font-semibold tracking-tight text-foreground tabular-nums">{value}</p>
        <p className="mt-1 text-[10px] font-medium text-muted-foreground">{label}</p>
      </div>
      <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" aria-hidden="true" />
    </Link>
  );
}

export default function Page() {
  const dispatch = useAppDispatch()
  const [data, setData] = useState<DashboardDataType>()
  
  useEffect(()=>{
    async function load(){
      try {
        const res = await dispatch(getDashboardData()).unwrap()
        setData(res)
      } catch (error) {
        
      }
    } load()
  },[])

  return (
    <div className="w-full min-w-0 space-y-8 px-4 md:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-border/80 bg-card p-2 shadow-sm sm:p-4">
        <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative">
          <h1 className="text-md font-semibold tracking-tight text-foreground sm:text-xl">
            Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-[10px] leading-5 text-muted-foreground">
            Overview of ECMR platform activity and key community metrics.
          </p>
        </div>
      </header>

      <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                Platform stats
              </h2>
              <p className="text-xs text-muted-foreground">
                A snapshot of activity across your platform.
              </p>
            </div>
            <span className="text-[10px] font-medium text-muted-foreground">
              8 key metrics
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total Users"
              value={data?.totalUsers ?? 0}
              href="/admin/users"
              icon={<Users className="size-5" />}
              accent="bg-primary/10 text-primary"
            />
            <StatCard
              label="Active Admins"
              value={data?.admins ?? 0}
              href="/admin/users"
              icon={<ShieldCheck className="size-5" />}
              accent="bg-chart-1/10 text-chart-1"
            />
            <StatCard
              label="Histoires"
              value={data?.publications ?? 0}
              href="/admin/posts"
              icon={<BookOpen className="size-5" />}
              accent="bg-chart-2/10 text-chart-2"
            />
            <StatCard
              label="Actualites"
              value={data?.presse ?? 0}
              href="/admin/posts"
              icon={<BookOpen className="size-5" />}
              accent="bg-chart-3/10 text-chart-3"
            />
            <StatCard
              label="Videos"
              value={data?.videoPosts ?? 0}
              href="/admin/posts"
              icon={<Heart className="size-5" />}
              accent="bg-chart-4/10 text-chart-4"
            />
            <StatCard
              label="Ressources"
              value={data?.reports ?? 0}
              href="/admin/rapport"
              icon={<File className="size-5" />}
              accent="bg-chart-5/10 text-chart-5"
            />
            <StatCard
              label="Categories"
              value={data?.categories ?? 0}
              href="/admin/categories"
              icon={<Handshake className="size-5" />}
              accent="bg-primary/10 text-primary"
            />
            <StatCard
              label="Subscribers"
              value={data?.subscribers ?? 0}
              href="/admin/news"
              icon={<Users className="size-5" />}
              accent="bg-chart-2/10 text-chart-2"
            />
          </div>
      </section>

      <section className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card p-2 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <PenLine className="size-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Quick actions</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Create and share a new post with your community.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-nowrap gap-2 overflow-x-auto pb-1 sm:w-auto">
          <Link
            href="/histoires/new"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <BookOpen className="size-4" />
            Nouvelle histoire
          </Link>
          <Link
            href="/actualites"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Megaphone className="size-4" />
            Actualités
          </Link>
          <Link
            href="/clients"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Users className="size-4" />
            Ressources
          </Link>
        </div>
      </section>
    </div>
  );
}
