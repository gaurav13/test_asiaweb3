"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CalendarDays, FileText, Images, LayoutGrid, Newspaper, PlayCircle, type LucideIcon } from "lucide-react"
import type { FeedFilter, FeedPost } from "@/lib/feed-types"
import { FeedPostCard } from "./feed-post-card"
import { VideoDialog } from "./video-dialog"

const FILTERS: { id: FeedFilter; label: string; icon: LucideIcon }[] = [
  { id: "all", label: "All", icon: LayoutGrid },
  { id: "post", label: "Posts", icon: FileText },
  { id: "event", label: "Events", icon: CalendarDays },
  { id: "video", label: "Videos", icon: PlayCircle },
  { id: "news", label: "News", icon: Newspaper },
  { id: "gallery", label: "Gallery", icon: Images },
]

const PAGE_SIZE = 8

export function LatestUpdates({ posts }: { posts: FeedPost[] }) {
  const [filter, setFilter] = useState<FeedFilter>("all")
  const [video, setVideo] = useState<FeedPost | null>(null)

  const available = FILTERS.filter((f) => f.id === "all" || posts.some((p) => p.kind === f.id))
  const visible = (filter === "all" ? posts : posts.filter((p) => p.kind === filter)).slice(0, PAGE_SIZE)

  return (
    <section aria-labelledby="latest-title" className="bg-mist">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-14 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <h2 id="latest-title" className="type-h2">
              Latest from AWAJ
            </h2>
            <p className="type-body">Updates, events, insights and stories from our ecosystem.</p>
          </div>
          <Link href="/news" className="type-button group inline-flex items-center gap-2 text-navy hover:underline">
            View All Updates
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div role="group" aria-label="Filter updates" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
          {available.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className="type-button inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-navy/15 bg-card px-5 text-ink transition-colors hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-primary-foreground"
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((post) => (
              <li key={post.id}>
                <FeedPostCard post={post} onPlayVideo={setVideo} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="type-body rounded-2xl bg-card p-8 text-center">Nothing published here yet.</p>
        )}
      </div>
      <VideoDialog post={video} onClose={() => setVideo(null)} />
    </section>
  )
}
