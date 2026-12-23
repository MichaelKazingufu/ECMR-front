import React from 'react'
import { 
    AlertDialog, 
    AlertDialogAction, 
    AlertDialogCancel, 
    AlertDialogContent, 
    AlertDialogDescription, 
    AlertDialogFooter, 
    AlertDialogHeader, 
    AlertDialogMedia, 
    AlertDialogTitle, 
    AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { LucideIcon, Trash2, Trash2Icon } from 'lucide-react'
import { title } from 'node:process'

type Variant = 'destructive' | 'warning' | 'default'

interface Props {
    trigger: React.ReactNode
    onAction?: () => void 
}

const variantStyles: Record<
    Variant,
    {title: string, action: string}
    > = {
        default:{
            title: 'text-gray-900',
            action: 'h-10 w-10 bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive'
        },
        destructive:{
            title: 'text-gray-900',
            action: 'h-12 w-12 bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive'
        },
        warning:{
            title: 'text-gray-900',
            action: 'h-12 w-12 bg-yellow/10 text-yellow-900 dark:bg-yellow-900/20 dark:text-yellow'
        }
    }

export default function UploadPhotoDialog({
    trigger, 
    onAction, }: Props) {
  return (
    <AlertDialog>
        <AlertDialogTrigger asChild>
            <div>
                {trigger}
            </div>
        </AlertDialogTrigger>
        <AlertDialogContent size='default'>
            <AlertDialogHeader className='flex items-center justify-center'>
                <AlertDialogTitle className='text-[10px] font-bold '>
                    Modifier ma photo
                </AlertDialogTitle>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel variant='ghost' className='text-[10px]'>Annuller</AlertDialogCancel>
                <AlertDialogAction variant="outline" className='text-[10px]' onClick={onAction}>Sauvegarder</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  )
}
