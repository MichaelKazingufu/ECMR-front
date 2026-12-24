import React, { useMemo } from "react"

type Props = {
  content: string
}

export default function BlogContent({ content }: Props) {

  return (
    <div className="
      prose 
      prose-lg 
      max-w-none 
      dark:prose-invert
      prose-img:rounded-xl
      [&_h1]:mb-4
      [&_h2]:mb-3
      [&_h2]:mt-6
      [&_h3]:mb-2
      [&_h3]:mt-5

      [&_p]:my-3

      [&_blockquote]:my-4

      [&_ul]:my-3
      [&_ol]:my-3

      [&_img]:my-5
       ">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  )
}
