import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { Pencil, Plus } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { AddAdminForm } from './add-admin'
import { useAppDispatch } from '@/lib/hooks'
import { getAdmins } from '@/lib/features/admin/adminReducer'
import { AdminUserType } from '@/types/apiTypes'
import { AdminDataTable } from './admin-data-table'


export default function Administration() {

    const [admins, setAdmins] = useState<AdminUserType[]>([])
    const dispatch = useAppDispatch()

    const load = async ()=>{
        try {
            const res = await dispatch(getAdmins()).unwrap()
            setAdmins(res.admins)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        load()
    },[])

    return (
        <div className="border rounded-xl m-4 p-6">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <CardTitle className="text-xs">Administration</CardTitle>
                    <CardDescription className="text-[10px]">Explorer la liste des tous les admin avec toutes les informations.</CardDescription>
                </div>
                <AddAdminForm load={load} />
            </div>
            <AdminDataTable admins={admins} load={load}/>
        </div>
    )
}
