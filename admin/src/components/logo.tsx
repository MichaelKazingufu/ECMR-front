import Image from "next/image"
import * as React from "react"
import LogoImage from '@/assets/logo.jpg'
import { cn } from "@/lib/utils"

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
}

export function Logo({ size = 30, className, style, ...props }: LogoProps) {
  const imageWidth = Math.round(size * (LogoImage.width / LogoImage.height))

  return (
    <div
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-white p-1.5 shadow-sm",
        className,
      )}
      style={{ width: imageWidth + 12, height: size + 12, ...style }}
    >
      <Image
        src={LogoImage}
        alt="ECMR"
        width={imageWidth}
        height={size}
        className="h-full w-full rounded-md object-contain"
      />
    </div>
  )
}
