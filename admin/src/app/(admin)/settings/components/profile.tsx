import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CalendarDays, Loader, Mail, Pencil, Phone, User } from 'lucide-react'
import UploadPhotoDialog from './upload-photo-dialog'
import { ProfileForm } from './profile-form'
import { dateFormater, getAvatarFallback } from '@/utils/helpers'
import { UserProfileType } from '@/types/apiTypes'
import { useAppDispatch } from '@/lib/hooks'
import { useEffect, useState } from 'react'
import { getMe } from '@/lib/features/admin/adminReducer'
import { toast } from 'sonner'

type ProfileType = {
    icon: any,
    caption: string,
    label: string | null
}

export default function Profile() {
    const [profile, setProfile] = useState<UserProfileType | null>(null)
    const [loading, setLoading] = useState(false)

    const dispatch = useAppDispatch()

    const profiles: ProfileType[] = [
        {
            icon: <User className='size-4 text-gray-500'/>,
            caption: 'Nom complet',
            label: profile && profile.name
        },
        {
            icon:  <Phone className='size-4 text-gray-500'/>,
            caption: 'Telephone',
            label: profile && profile.telephone
        },
        {
            icon: <Mail className='size-4 text-gray-500'/>,
            caption: 'E-mail',
            label: profile && profile.email
        },
        {
            icon: <CalendarDays className='size-4 text-gray-500'/>,
            caption: 'Date de creation',
            label: profile && dateFormater(profile.createdAt)
        },
        {
            icon: <CalendarDays className='size-4 text-gray-500'/>,
            caption: 'Date de mis à jour',
            label: profile && dateFormater(profile.updatedAt)
        },
    ]

    
    const load = async ()=>{
        try {
            setLoading(true)
            const res = await dispatch(getMe()).unwrap()
            setLoading(false)
            setProfile(res.user)
        } catch (error: any) {
            setLoading(false)
            toast.error(error ,{
                position: 'top-right',
            })
        }
    }
    
    useEffect(()=>{
        load()
    },[])
  return (
    <>
        {loading? (
            <div className='flex items-center justify-center p-4'>
                <Loader className="border my-auto h-6 w-6 animate-spin"/>
            </div>
        ):(
            <>  
                <div className="border rounded-xl m-4 p-4">
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                            <Avatar className="w-15 h-15 border-white ">
                                {profile && profile.photoPath && (<AvatarImage className="grayscale" src={profile.photoPath}/>)}
                                <AvatarFallback>
                                    {profile && getAvatarFallback(profile.name)}
                                </AvatarFallback>  
                            </Avatar>
                            <div className='ml-4'>
                                <div className='text-xs'>{profile && profile.name}</div>
                                <div className='text-[10px] text-gray-500x'>{profile && profile.email}</div>
                            </div>
                        </div>
                        <div>
                            <UploadPhotoDialog
                                trigger={
                                    <Button variant='outline' className="text-[10px]" >
                                        <Pencil className="mr-1 size-3" />
                                        Modifier
                                    </Button>
                                }
                            />
                        </div>
                    </div>
        
                </div>
                <div className="border rounded-xl m-4 p-4">
                    <div className='flex justify-between items-center '>
                    <span className='text-[10px] font-bold ml-4'>Information personnelle</span>
                        {profile && <ProfileForm profile={profile} setProfile={setProfile}/>}
                    </div>
                    <div className='grid grid-cols-2 p-4'>
                        {profiles.map(profile => (
                            <div key={profile.caption} className='flex flex-row mb-4'>
                                <div className='flex items-center mr-2'>
                                    {profile.icon}
                                </div>
                                <div className='flex flex-col'>
                                    <span className='text-gray-400 text-[8px]'>{profile.caption}</span>
                                    <span className='text-[9px] font-bold'>{profile.label}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        )}
    </>
  )
}
