"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import type { FeedPost } from "@/lib/feed-types"

/** Native <dialog> gives a focus trap, Escape-to-close and an inert page for free. */
export function VideoDialog({ post, onClose }: { post: FeedPost | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (post && !dialog.open) dialog.showModal()
    if (!post && dialog.open) dialog.close()
  }, [post])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={post ? `Video: ${post.title}` : "Video"}
      className="m-auto w-[min(960px,calc(100vw-2rem))] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-navy/80"
    >
      {post?.youtubeId && (
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <p className="type-h5 text-pretty text-primary-foreground">{post.title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-card text-navy"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div className="aspect-video overflow-hidden rounded-2xl bg-navy">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}?autoplay=1&rel=0`}
              title={post.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          </div>
        </div>
      )}
    </dialog>
  )
}
