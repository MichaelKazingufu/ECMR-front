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
      prose-headings:text-ink
      prose-p:text-muted
      prose-a:text-brand
      prose-strong:text-ink
      prose-li:text-muted
      prose-img:my-7
      prose-img:rounded-2xl
      prose-blockquote:rounded-r-xl
      prose-blockquote:border-brand
      prose-blockquote:bg-soft
      prose-blockquote:px-5
      prose-blockquote:py-1
      prose-blockquote:not-italic
      [&_h1]:mb-5
      [&_h2]:mb-4
      [&_h2]:mt-9
      [&_h2]:leading-tight
      [&_h3]:mb-3
      [&_h3]:mt-7
      [&_p]:my-5
      [&_p]:leading-8
      [&_blockquote]:my-7
      [&_ul]:my-5
      [&_ol]:my-5
      [&_li]:my-1
      [&_img]:rounded-2xl
      [&_img]:overflow-hidden
      [&_img]:shadow-md
       ">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </div>
  )
}
