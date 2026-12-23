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
    title: string
    description: string
    cancelText: string
    actionText: string
    onAction?: () => void 
    variant: Variant
    icon: React.ReactNode 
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

export default function CustomAlertDialog({
    trigger, 
    title, 
    description, 
    cancelText, 
    actionText, 
    variant,
    onAction, 
    icon}: Props) {

        const styles = variantStyles[variant]
  return (
    <AlertDialog>
        <AlertDialogTrigger asChild>
            <div>
                {trigger}
            </div>
        </AlertDialogTrigger>
        <AlertDialogContent size='sm'>
            <AlertDialogHeader>
                <AlertDialogMedia className={styles.action}>
                    {icon}
                </AlertDialogMedia>
                <AlertDialogTitle className='text-[10px] font-bold '>
                    {title}
                </AlertDialogTitle>
                <AlertDialogDescription className='text-[10px]'>
                    {description} 
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel variant='ghost' className='text-[10px]'>{cancelText}</AlertDialogCancel>
                <AlertDialogAction variant={variant === "destructive"? "destructive" : "default"} className='text-[10px]' onClick={onAction}>{actionText}</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  )
}
