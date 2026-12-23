"use client"

import { FileText } from "lucide-react";
import { DataTable } from "./components/data-table";
import { RapportsDataTable } from "@/utils/types";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/lib/hooks";
import { AddRapport } from "./components/add-rapport";
import { getRapports } from "@/lib/features/dashboard/dashboardReducer";

export default function Page() {
    const [rapports, setRapports] = useState<RapportsDataTable[]>([])
    const dispatch = useAppDispatch()

    const load = async () => {
        try {
        const res = await dispatch(getRapports()).unwrap()
        setRapports(res)
        } catch (error) {
        
        }
    }

    useEffect(()=>{
        load()
    },[])


    return (
        <div className="w-full min-w-0 space-y-6 px-4 md:px-6">
            <header className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-4">
                <div className="flex items-start gap-4">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <FileText className="size-4" />
                    </div>
                    <div className="min-w-0">
                        <h1 className="mt-1 text-xs font-semibold tracking-tight text-foreground sm:text-xs">
                            Ressources
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Gérez et partagez les rapports de votre organisation.
                        </p>
                        <span className="mt-3 inline-flex rounded-full border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            {rapports.length.toLocaleString()}{" "}
                            {rapports.length === 1 ? "rapport" : "rapports"}
                        </span>
                    </div>
                </div>
                <AddRapport load={load} />
            </header>

            <section className="overflow-hidden rounded-2xl border border-border/80 bg-card p-3 shadow-sm sm:p-5">
                <div className="mb-4 px-1">
                    <h2 className="text-xs">
                        Documents disponibles
                    </h2>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                        Parcourez les rapports PDF partagés avec votre équipe.
                    </p>
                </div>
                <DataTable rapports={rapports} load={load} />
            </section>
        </div>
    );
}
