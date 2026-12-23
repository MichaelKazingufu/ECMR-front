import { XCircle } from 'lucide-react'
import React from 'react'

export default function AlertError({error}:{error: string}) {
  return (
    <div className='p-2 px-4 mx-6 rounded-lg border'>
        <div className="flex flex-row">
            <XCircle className='size-3 mr-2 text-red-500'/>
            <div className='flex flex-col'>
                <div className='text-[10px] font-bold text-red-500'>Validation Error !</div>
                <div className='text-[8px]'>{error}</div>
            </div>
        </div>
    </div>
  )
}
