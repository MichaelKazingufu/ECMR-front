"use client";
import {
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  XShareButton,
  XIcon,
  WhatsappShareButton,
  WhatsappIcon,
  InstapaperShareButton,
  InstapaperIcon,
  TelegramShareButton,
  TelegramIcon,
} from "react-share";
import { usePathname } from "next/navigation";

export default function ShareButtons() {

  const pathname = usePathname()
  

  const postUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${pathname}`;

  return (
    <div className="flex items-center gap-1.5">
      <FacebookShareButton url={postUrl} >
        <FacebookIcon size={40}  className="rounded-lg"/>
      </FacebookShareButton>

      <WhatsappShareButton url={postUrl}>
        <WhatsappIcon size={40}  className="rounded-lg"/>
      </WhatsappShareButton>

      <LinkedinShareButton url={postUrl}>
        <LinkedinIcon size={40} className="rounded-lg" />
      </LinkedinShareButton>

      <XShareButton url={postUrl}>
        <XIcon size={40} className="rounded-lg" />
      </XShareButton>
      <TelegramShareButton url={postUrl} >
        <TelegramIcon size={40} className="rounded-lg"/>
      </TelegramShareButton>
    </div>
  );
}