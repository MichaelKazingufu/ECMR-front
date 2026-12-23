"use client"

import { useEffect } from 'react'
import { DataTable } from './components/data-table'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { createCategory, getCategories } from '@/lib/features/categories/categoryReducer'
import { toast } from 'sonner'
import { getErrorMessage } from '@/utils/helpers'

export default function Page() {

    // init redux
    const{categories} = useAppSelector((state)=> state.categories)
    const dispatch = useAppDispatch()

    const load = async ()=>{

        // if not present, start loader and fetch data
        await dispatch(getCategories())
    }

    const newCategory = async (value: string)=>{
        try {
            const newCat = await dispatch(createCategory(value)).unwrap()

            if(newCat.success){
                await load()
                toast.success(newCat.message)
            }
            
        } catch (error: unknown) {
            console.log(error)
            toast.error(getErrorMessage(error))
        }
    }

    useEffect(()=>{
        load()
    },[])

  return (
    <div className="flex min-h-[calc(100dvh-var(--header-height)-2rem)] w-full min-w-0 flex-col gap-6 px-4 md:min-h-[calc(100dvh-var(--header-height)-3rem)] md:px-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Categories</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {categories && categories.length.toLocaleString()}{" "}
            {categories && categories.length === 1 ? "categorie" : "categories"}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="w-full flex-1 rounded-xl border bg-card p-4 text-card-foreground md:p-6">
        <DataTable 
            categories={categories}
            newCategory={newCategory}
            />
      </div>
    </div>
  )
}
