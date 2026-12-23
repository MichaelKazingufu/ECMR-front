import Image from "next/image"
import * as React from "react"
import LogoImage from '@/assets/logo-2.png'

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function HomeLogo() {
  return (
    <div className='pt-0 justify-center' >
        <Image 
        alt='logo'
        // style={{width:'100%', height: '100%' }} 
        // resizeMode='contain' 
        width={120}
        height={40}
        src={LogoImage}
        />
    </div>
    // <Image src={LogoImage} alt="my logo" className=""/>
    
  )
}
