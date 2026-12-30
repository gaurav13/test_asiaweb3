"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import type { FeedPost } from "@/lib/feed-types"
import { FeedPostCard } from "./feed-post-card"
import { VideoDialog } from "./video-dialog"

const AUTOPLAY_MS = 6500

/** Signed shortest distance from the active slide, wrapping around the loop. */
function offsetOf(index: number, active: number, total: number) {
  let d = index - active
  if (d > total / 2) d -= total
  if (d < -total / 2) d += total
  return d
}

function slideStyle(offset: number): CSSProperties {
  const abs = Math.abs(offset)
  if (abs > 1) return { opacity: 0, transform: `translateX(calc(${Math.sign(offset)} * var(--peek))) scale(0.7)`, zIndex: 0, pointerEvents: "none" }
  return {
    transform: `translateX(calc(${offset} * var(--peek))) scale(${1 - abs * 0.16}) rotate(${offset * 3}deg)`,
    opacity: abs === 0 ? 1 : 0.55,
    zIndex: 10 - abs,
  }
}

export function PostCarousel({ posts }: { posts: FeedPost[] }) {
  const total = posts.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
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

  const autoplaying = total > 1 && !paused && !hovering && !reducedMotion && !video
  useEffect(() => {
    if (!autoplaying) return
    const id = window.setTimeout(next, AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [autoplaying, next])

  if (total === 0) return null

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Latest from AWAJ"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHovering(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next()
        if (e.key === "ArrowLeft") prev()
      }}
      className="flex flex-col items-center gap-5"
    >
      <div
        className="relative w-full touch-pan-y select-none overflow-x-clip py-4 [--peek:58%] sm:[--peek:40%] lg:[--peek:34%]"
        onPointerDown={(e) => (pointerStart.current = e.clientX)}
        onPointerUp={(e) => {
          if (pointerStart.current === null) return
          const dx = e.clientX - pointerStart.current
          pointerStart.current = null
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
        }}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        {/* Grid stacking keeps the container sized to the tallest card without fixed heights. */}
        <div className="grid">
          {posts.map((post, i) => {
            const offset = offsetOf(i, active, total)
            const isActive = offset === 0
            return (
              <div
                key={post.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
                aria-hidden={!isActive}
                style={slideStyle(offset)}
                className="relative col-start-1 row-start-1 mx-auto w-[86%] max-w-[560px] transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none sm:w-[72%]"
              >
                <div inert={!isActive} className="h-full">
                  <FeedPostCard post={post} variant="hero" eager={i === 0} onPlayVideo={setVideo} />
                </div>
                {Math.abs(offset) === 1 && (
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => go(i)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-3xl"
                    aria-label={`Show ${post.title}`}
                  />
                )}
              </div>
            )
          })}
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous post"
              className="absolute left-0 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-card text-navy shadow-lg transition-transform hover:scale-105 sm:left-2"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next post"
              className="absolute right-0 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-card text-navy shadow-lg transition-transform hover:scale-105 sm:right-2"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            {posts.map((post, i) => (
              <button
                key={post.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show post ${i + 1}: ${post.title}`}
                aria-current={i === active ? "true" : undefined}
                className="group flex size-7 items-center justify-center"
              >
                <span
                  className={`h-2 rounded-full transition-all motion-reduce:transition-none ${
                    i === active ? "w-6 bg-navy" : "w-2 bg-navy/25 group-hover:bg-navy/50"
                  }`}
                />
              </button>
            ))}
          </div>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume automatic slides" : "Pause automatic slides"}
              className="flex size-9 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors hover:bg-mist"
            >
              {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
          )}
        </div>
      )}

      <p aria-live={autoplaying ? "off" : "polite"} className="sr-only">
        {`Post ${active + 1} of ${total}: ${posts[active]?.title}`}
      </p>

      <VideoDialog post={video} onClose={() => setVideo(null)} />
    </section>
  )
}
