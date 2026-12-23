import CustomAlertDialog from '@/components/custom-alert-dialog'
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
import { changeAdminStatus } from '@/lib/features/admin/adminReducer'
import { deleteWasher } from '@/lib/features/washers/washersReducer'
import { useAppDispatch } from '@/lib/hooks'
import { playSound } from '@/utils/helpers'
import { Pencil, Trash2, Trash2Icon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTopLoader } from 'nextjs-toploader'
import React from 'react'
import { toast } from 'sonner'

type PropsType = {
    load: ()=> void
    adminUserId: number
}

export default function DisableAdmin({load, adminUserId}: PropsType) {

    const loader = useTopLoader()
    const dispatch = useAppDispatch()

    //delete washer
    const handleDisableAdmin = async ()=>{
        try {
            loader.start()
            const response = await dispatch(changeAdminStatus(adminUserId)).unwrap()
            loader.done()
            playSound('success')
            toast.success(response.message ,{
                position: 'top-right',
            })
            load()   
            return       
        } catch (error: any) {
            loader.done()
            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
                })
        }

    }
  return (
    <CustomAlertDialog
        trigger={
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
            >
              <Pencil className="size-4" />
              <span className="sr-only">Edit user</span>
            </Button>
        }
        icon={<Trash2 className='size-5'/>}
        variant='destructive'
        title="Attention !"
        description="Cette action entrainera la desactivation / activation de cet admin. êtes vous sûr de continuer ?"
        cancelText='Annuller'
        actionText='Confirmer'
        onAction={handleDisableAdmin}
    />

  )
}
