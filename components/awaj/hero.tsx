import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { FeedPost } from "@/lib/feed-types"
import { PostCarousel } from "./post-carousel"

export function Hero({ posts }: { posts: FeedPost[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-card via-mist to-card">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-12 lg:grid-cols-[35fr_65fr] lg:gap-8 lg:px-10 lg:py-16">
        <div className="flex max-w-xl flex-col gap-6">
          <p className="type-caption flex items-center gap-3 font-semibold uppercase tracking-[0.3em] text-navy-soft">
            Japan <span aria-hidden>·</span> Asia <span aria-hidden>·</span> Global
            <span aria-hidden className="h-px w-12 bg-navy/30" />
          </p>
          <h1 id="hero-title" className="type-h1 text-balance">
            Connecting Japan with <span className="text-navy-soft">Global Innovation</span>
          </h1>
          <p className="type-body type-measure text-pretty">
            Asia Web3 &amp; AI Alliance Japan (AWAJ) is a General Incorporated Association bridging FinTech, Web3, AI
            and startup ecosystems across Asia and the world, with Japan as the hub.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/membership"
              className="type-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-7 text-primary-foreground transition-opacity hover:opacity-90"
            >
              Join AWAJ
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/programs"
              className="type-button group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-navy/30 bg-card px-7 text-ink transition-colors hover:border-navy"
            >
              Explore Our Programs
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <PostCarousel posts={posts} />
        </div>
      </div>
    </section>
  )
}
