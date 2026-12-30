"use client"

import Link from "next/link"
import { ArrowRight, CalendarDays, Images, MapPin, Play, Share2 } from "lucide-react"
import type { FeedPost } from "@/lib/feed-types"

type Props = {
  post: FeedPost
  onPlayVideo?: (post: FeedPost) => void
  /** Hero cards get the social header and share action; grid cards stay compact. */
  variant?: "hero" | "grid" | "social"
  /** Defer image loading for posts that are not initially visible. */
  eager?: boolean
}

async function sharePost(post: FeedPost) {
  const url = post.external ? post.href : new URL(post.href, window.location.origin).toString()
  if (navigator.share) {
    try {
      await navigator.share({ title: post.title, url })
    } catch {
      /* the user dismissed the share sheet */
    }
    return
  }
  await navigator.clipboard?.writeText(url)
}

function PostMedia({ post, eager, onPlayVideo }: { post: FeedPost; eager?: boolean; onPlayVideo?: (p: FeedPost) => void }) {
  const playable = post.kind === "video" && post.youtubeId && onPlayVideo
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-navy">
      {post.imageUrl && (
        <>
          {/* Blurred backdrop lets portrait event posters show uncropped inside a landscape frame. */}
          <img src={post.imageUrl} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-60 blur-xl" />
          <img
            src={post.imageUrl}
            alt={post.title}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            className="relative size-full object-contain"
          />
        </>
      )}
      {post.kind === "video" && (
        <button
          type="button"
          onClick={playable ? () => onPlayVideo!(post) : undefined}
          tabIndex={playable ? 0 : -1}
          aria-label={`Play video: ${post.title}`}
          className="absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors hover:bg-navy/30"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-card/95 text-navy shadow-lg">
            <Play aria-hidden className="ml-1 size-7 fill-current" />
          </span>
        </button>
      )}
      {post.kind === "gallery" && post.photoCount > 0 && (
        <span className="type-caption absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/80 px-3 py-1 font-medium text-primary-foreground backdrop-blur">
          <Images aria-hidden className="size-3.5" />
          {post.photoCount} photos
        </span>
      )}
    </div>
  )
}

function PostCta({ post, onPlayVideo, compact }: { post: FeedPost; onPlayVideo?: (p: FeedPost) => void; compact?: boolean }) {
  const cls = compact
    ? "type-button group inline-flex items-center gap-1.5 text-navy hover:underline"
    : "type-button group inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-primary-foreground transition-colors hover:bg-awaj-red"
  const arrow = <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />

  if (post.kind === "video" && post.youtubeId && onPlayVideo) {
    return (
      <button type="button" onClick={() => onPlayVideo(post)} className={cls}>
        {post.ctaLabel}
        {arrow}
      </button>
    )
  }
  if (post.external) {
    return (
      <a href={post.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {post.ctaLabel}
        <span className="sr-only"> (opens in a new tab)</span>
        {arrow}
      </a>
    )
  }
  return (
    <Link href={post.href} className={cls}>
      {post.ctaLabel}
      <span className="sr-only">: {post.title}</span>
      {arrow}
    </Link>
  )
}

export function FeedPostCard({ post, onPlayVideo, variant = "grid", eager }: Props) {
  if (variant === "social") {
    return (
      <article className="flex h-full flex-col gap-3 rounded-2xl border border-navy/10 bg-card p-4 shadow-sm">
        <header className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-mist">
            <img src="/icon.svg" alt="" aria-hidden className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="type-button text-ink">AWAJ</p>
            <p className="type-caption">{post.postedLabel}</p>
          </div>
          <button
            type="button"
            onClick={() => sharePost(post)}
            aria-label={`Share: ${post.title}`}
            className="flex size-10 items-center justify-center rounded-full text-subtle transition-colors hover:bg-mist hover:text-navy"
          >
            <Share2 aria-hidden className="size-4" />
          </button>
        </header>
        <h3 className="type-post line-clamp-3 text-pretty font-medium text-ink">{post.title}</h3>
        <div className="overflow-hidden rounded-xl">
          <PostMedia post={post} onPlayVideo={onPlayVideo} />
        </div>
        <div className="mt-auto">
          <PostCta post={post} onPlayVideo={onPlayVideo} compact />
        </div>
      </article>
    )
  }

  if (variant === "grid") {
    return (
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-card shadow-sm transition-shadow hover:shadow-md">
        <PostMedia post={post} onPlayVideo={onPlayVideo} />
        <div className="flex flex-1 flex-col gap-2 p-5">
          <p className="type-caption font-medium uppercase tracking-wide text-navy-soft">
            {post.categoryLabel} <span aria-hidden>·</span> <time dateTime={post.sortDate}>{post.dateLabel}</time>
          </p>
          <h3 className="type-h5 line-clamp-2 text-pretty">{post.title}</h3>
          {post.caption && <p className="type-post line-clamp-3 text-pretty">{post.caption}</p>}
          <div className="mt-auto pt-2">
            <PostCta post={post} onPlayVideo={onPlayVideo} compact />
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-card shadow-2xl shadow-navy/15">
      <header className="flex items-center gap-3 px-5 py-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-mist">
          <img src="/icon.svg" alt="" aria-hidden className="size-7" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="type-button truncate text-ink">
            AWAJ <span className="font-normal text-subtle">Asia Web3 Alliance Japan</span>
          </p>
          <p className="type-caption">
            {post.postedLabel} <span aria-hidden>·</span> {post.categoryLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={() => sharePost(post)}
          aria-label={`Share: ${post.title}`}
          className="flex size-11 items-center justify-center rounded-full text-subtle transition-colors hover:bg-mist hover:text-navy"
        >
          <Share2 aria-hidden className="size-5" />
        </button>
      </header>
      <PostMedia post={post} eager={eager} onPlayVideo={onPlayVideo} />
      <div className="flex flex-1 flex-col gap-3 p-5 lg:p-6">
        <h3 className="type-h3 line-clamp-2 text-balance">{post.title}</h3>
        {post.caption && <p className="type-post line-clamp-2 text-pretty">{post.caption}</p>}
        <ul className="type-caption flex flex-wrap gap-x-5 gap-y-1.5">
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden className="size-4 text-navy-soft" />
            <time dateTime={post.sortDate}>{post.dateLabel}</time>
          </li>
          {post.location && (
            <li className="inline-flex min-w-0 items-center gap-1.5">
              <MapPin aria-hidden className="size-4 shrink-0 text-navy-soft" />
              <span className="truncate">{post.location}</span>
            </li>
          )}
        </ul>
        <div className="mt-auto pt-1">
          <PostCta post={post} onPlayVideo={onPlayVideo} />
        </div>
      </div>
    </article>
  )
}
