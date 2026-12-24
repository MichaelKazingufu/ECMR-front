"use client";

import {
  Facebook,
  Linkedin,
  Twitter,
  Link2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FaXTwitter, FaLinkedinIn, FaWhatsapp  } from "react-icons/fa6";
import {
  FacebookShareButton,
  FacebookIcon,
  LinkedinShareButton,
  LinkedinIcon,
  TwitterShareButton,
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
    <div className="flex gap-2">
      <FacebookShareButton url={postUrl} >
        <FacebookIcon size={40}  className="rounded-lg"/>
      </FacebookShareButton>

      <WhatsappShareButton url={postUrl}>
        <WhatsappIcon size={40}  className="rounded-lg"/>
      </WhatsappShareButton>

      <LinkedinShareButton url={postUrl}>
        <LinkedinIcon size={40} className="rounded-lg" />
      </LinkedinShareButton>

      <TwitterShareButton url={postUrl}>
        <XIcon size={40} className="rounded-lg" />
      </TwitterShareButton>
      <TelegramShareButton url={postUrl} >
        <TelegramIcon size={40} className="rounded-lg"/>
      </TelegramShareButton>
    </div>
  );
}