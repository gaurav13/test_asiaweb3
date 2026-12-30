"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, CalendarDays, FileText, Images, LayoutGrid, Newspaper, PlayCircle, type LucideIcon } from "lucide-react"
import type { FeedFilter, FeedPost } from "@/lib/feed-types"
import { FeedPostCard } from "./feed-post-card"
import { SpotlightGrid } from "./spotlight-grid"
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
  const scrollerRef = useRef<HTMLUListElement>(null)
  const [activeCard, setActiveCard] = useState(0)

  const cardStep = () => {
    const el = scrollerRef.current
    const first = el?.firstElementChild as HTMLElement | null
    return first ? first.offsetWidth + 16 : 1
  }
  const onScroll = () => {
    const el = scrollerRef.current
    if (el) setActiveCard(Math.round(el.scrollLeft / cardStep()))
  }
  const scrollToCard = (i: number) => scrollerRef.current?.scrollTo({ left: i * cardStep(), behavior: "smooth" })

  return (
    <section aria-labelledby="latest-title" className="bg-card lg:bg-mist">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-8 lg:gap-8 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8 lg:rounded-3xl lg:bg-card lg:px-10 lg:py-7 lg:shadow-[0_8px_30px_-12px_rgba(6,27,51,0.18)]">
          <div className="flex items-start justify-between gap-3 lg:shrink-0 lg:border-r lg:border-navy/15 lg:pr-8">
            <div className="flex flex-col gap-1 border-l-4 border-navy pl-3 lg:gap-2 lg:border-l-0 lg:pl-0">
              <h2 id="latest-title" className="type-h3 text-awaj-red lg:type-h2 lg:text-awaj-red">
                Latest from AWAJ
              </h2>
              <p className="type-caption lg:type-body lg:max-w-xs">Updates, events, insights and stories from our ecosystem.</p>
            </div>
            <Link
              href="/news"
              className="type-caption group inline-flex min-h-11 shrink-0 items-center gap-1 font-semibold text-navy hover:text-awaj-red lg:hidden"
            >
              View All
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div
            role="group"
            aria-label="Filter updates"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-1 lg:flex-wrap lg:px-0 lg:pb-0"
          >
            {available.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setFilter(id)
                  setActiveCard(0)
                  scrollerRef.current?.scrollTo({ left: 0 })
                }}
                aria-pressed={filter === id}
                className="type-button inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-navy/15 bg-card px-5 text-ink transition-colors hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-primary-foreground"
              >
                <Icon aria-hidden className="size-4" />
                {label}
              </button>
            ))}
          </div>

          <Link
            href="/news"
            className="type-button group hidden shrink-0 items-center gap-2 text-navy hover:text-awaj-red lg:inline-flex"
          >
            View All Updates
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {visible.length > 0 ? (
          <>
            <ul
              ref={scrollerRef}
              onScroll={onScroll}
              className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:hidden"
            >
              {visible.map((post) => (
                <li key={post.id} className="w-[80%] shrink-0 snap-start">
                  <FeedPostCard post={post} variant="social" onPlayVideo={setVideo} />
                </li>
              ))}
            </ul>
            {visible.length > 1 && (
              <div className="-mt-2 flex justify-center sm:hidden">
                {visible.map((post, i) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => scrollToCard(i)}
                    aria-label={`Show update ${i + 1}: ${post.title}`}
                    aria-current={i === activeCard ? "true" : undefined}
                    className="flex size-6 items-center justify-center"
                  >
                    <span className={`size-2 rounded-full transition-colors ${i === activeCard ? "bg-navy" : "bg-navy/20"}`} />
                  </button>
                ))}
              </div>
            )}
            <ul className="hidden gap-5 sm:grid sm:grid-cols-2 lg:hidden">
              {visible.map((post) => (
                <li key={post.id}>
                  <FeedPostCard post={post} onPlayVideo={setVideo} />
                </li>
              ))}
            </ul>
            <div className="hidden lg:block [--notch-bg:var(--color-mist)]">
              <SpotlightGrid
                ctaLabel="Open update"
                items={visible.slice(0, 4).map((post) => ({
                  key: post.id,
                  title: post.title,
                  excerpt: post.caption,
                  imageUrl: post.imageUrl ?? "",
                  href: post.href,
                  external: post.external,
                  onActivate: post.kind === "video" && post.youtubeId ? () => setVideo(post) : undefined,
                  meta: `AWAJ · ${post.dateLabel || post.postedLabel}`,
                }))}
              />
            </div>
          </>
        ) : (
          <p className="type-body rounded-2xl bg-card p-8 text-center">Nothing published here yet.</p>
        )}
      </div>
      <VideoDialog post={video} onClose={() => setVideo(null)} />
    </section>
  )
}
