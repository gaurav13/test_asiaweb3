"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, MapPin, Play } from "lucide-react"
import type { FeedPost } from "@/lib/feed-types"
import { VideoDialog } from "./video-dialog"

const AUTOPLAY_MS = 6500

const ctaClass =
  "type-button group inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-5 text-navy transition-colors hover:bg-awaj-red hover:text-primary-foreground"

function BannerCta({ post, onPlayVideo }: { post: FeedPost; onPlayVideo: (p: FeedPost) => void }) {
  const arrow = <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
  if (post.kind === "video" && post.youtubeId) {
    return (
      <button type="button" onClick={() => onPlayVideo(post)} className={ctaClass}>
        <Play aria-hidden className="size-4 fill-current" />
        {post.ctaLabel}
      </button>
    )
  }
  if (post.external) {
    return (
      <a href={post.href} target="_blank" rel="noopener noreferrer" className={ctaClass}>
        {post.ctaLabel}
        <span className="sr-only"> (opens in a new tab)</span>
        {arrow}
      </a>
    )
  }
  return (
    <Link href={post.href} className={ctaClass}>
      {post.ctaLabel}
      <span className="sr-only">: {post.title}</span>
      {arrow}
    </Link>
  )
}

export function MobileHeroBanner({ posts }: { posts: FeedPost[] }) {
  const total = posts.length
  const [active, setActive] = useState(0)
  const [interacting, setInteracting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [video, setVideo] = useState<FeedPost | null>(null)
  const pointerStart = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  const go = useCallback((i: number) => setActive(((i % total) + total) % total), [total])
  const next = useCallback(() => go(active + 1), [active, go])
  const prev = useCallback(() => go(active - 1), [active, go])

  const autoplaying = total > 1 && !interacting && !reducedMotion && !video
  useEffect(() => {
    if (!autoplaying) return
    const id = window.setTimeout(next, AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [autoplaying, next])

  if (total === 0) return null

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Featured from AWAJ"
      onFocus={() => setInteracting(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setInteracting(false)}
      className="relative overflow-hidden bg-navy text-primary-foreground"
    >
      <div
        className="flex touch-pan-y select-none transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${active * 100}%)` }}
        onPointerDown={(e) => (pointerStart.current = e.clientX)}
        onPointerUp={(e) => {
          if (pointerStart.current === null) return
          const dx = e.clientX - pointerStart.current
          pointerStart.current = null
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
        }}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        {posts.map((post, i) => {
          const isActive = i === active
          return (
            <div
              key={post.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={!isActive}
              inert={!isActive}
              className="flex w-full shrink-0 flex-col bg-navy"
            >
              <div className="relative aspect-video w-full bg-navy">
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt=""
                    aria-hidden
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    decoding="async"
                    className="absolute inset-0 size-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col items-start gap-3 px-5 pb-10 pt-5">
                <span className="type-caption inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/40 px-3 py-1 font-semibold uppercase tracking-wide text-primary-foreground">
                  <CalendarDays aria-hidden className="size-3.5" />
                  {post.kind === "event" ? "Featured Event" : post.categoryLabel}
                </span>
                <h2 className="line-clamp-3 text-balance font-sans text-2xl font-bold leading-tight text-primary-foreground">
                  {post.title}
                </h2>
                {post.caption && (
                  <p className="line-clamp-2 text-pretty text-sm leading-relaxed text-primary-foreground/85">{post.caption}</p>
                )}
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs leading-relaxed text-primary-foreground/85">
                  <li className="inline-flex items-center gap-1.5">
                    <CalendarDays aria-hidden className="size-3.5" />
                    <time dateTime={post.sortDate}>{post.dateLabel}</time>
                  </li>
                  {post.location && (
                    <li className="inline-flex min-w-0 items-center gap-1.5">
                      <MapPin aria-hidden className="size-3.5 shrink-0" />
                      <span className="line-clamp-1">{post.location}</span>
                    </li>
                  )}
                </ul>
                <div className="pt-1">
                  <BannerCta post={post} onPlayVideo={setVideo} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-2 top-[28vw] z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-navy shadow-lg transition-colors hover:bg-awaj-red hover:text-primary-foreground"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-2 top-[28vw] z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-card text-navy shadow-lg transition-colors hover:bg-awaj-red hover:text-primary-foreground"
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
          <div className="absolute inset-x-0 bottom-2 z-20 flex justify-center">
            {posts.map((post, i) => (
              <button
                key={post.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${post.title}`}
                aria-current={i === active ? "true" : undefined}
                className="flex size-6 items-center justify-center"
              >
                <span
                  className={`size-2 rounded-full transition-colors ${i === active ? "bg-primary-foreground" : "bg-primary-foreground/40"}`}
                />
              </button>
            ))}
          </div>
        </>
      )}

      <p aria-live={autoplaying ? "off" : "polite"} className="sr-only">
        {`Slide ${active + 1} of ${total}: ${posts[active]?.title}`}
      </p>

      <VideoDialog post={video} onClose={() => setVideo(null)} />
    </div>
  )
}
