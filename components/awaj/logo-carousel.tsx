"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Building2, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

export type LogoItem = {
  id: string | number
  name: string
  logoUrl: string | null
  href: string | null
}

export function PartnerSectionHeader({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  ctaVariant = "outline",
}: {
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
  ctaVariant?: "outline" | "solid"
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-4">
        <span aria-hidden="true" className="mt-1 w-1.5 shrink-0 self-stretch rounded-sm bg-awaj-red sm:max-h-10" />
        <div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-navy-text md:text-4xl">{title}</h2>
          <p className="mt-1 text-pretty text-base leading-relaxed text-navy-text/80">{subtitle}</p>
        </div>
      </div>
      <Link
        href={ctaHref}
        className={cn(
          "group inline-flex shrink-0 items-center gap-2 self-start rounded-full px-6 py-3 text-sm font-semibold transition-colors sm:self-auto",
          ctaVariant === "solid"
            ? "bg-navy-text text-white hover:bg-awaj-red"
            : "border border-navy-text text-navy-text hover:border-awaj-red hover:text-awaj-red",
        )}
      >
        {ctaLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  )
}

function LogoCard({ item, showName }: { item: LogoItem; showName: boolean }) {
  const inner = (
    <>
      {item.logoUrl ? (
        <img
          src={item.logoUrl || "/placeholder.svg"}
          alt={showName ? "" : item.name}
          className={cn(
            "w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105",
            showName ? "max-h-12" : "max-h-16",
          )}
        />
      ) : (
        <Building2 aria-hidden="true" className="h-10 w-10 text-navy-text" />
      )}
      {(showName || !item.logoUrl) && (
        <span className="line-clamp-1 px-2 text-center text-sm font-bold text-navy-text">{item.name}</span>
      )}
    </>
  )
  const className =
    "group flex h-32 w-[180px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md sm:w-[210px]"

  return item.href ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.name}
      data-logo-card
      className={className}
    >
      {inner}
    </a>
  ) : (
    <div data-logo-card className={className}>
      {inner}
    </div>
  )
}

export function LogoCarousel({
  items,
  label,
  showNames = false,
  footer,
}: {
  items: LogoItem[]
  label: string
  showNames?: boolean
  footer?: ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  function step(el: HTMLDivElement) {
    const card = el.querySelector<HTMLElement>("[data-logo-card]")
    return card ? card.offsetWidth + 16 : el.clientWidth * 0.8
  }

  function scroll(dir: 1 | -1) {
    const el = trackRef.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
    const atStart = el.scrollLeft <= 8
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" })
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" })
    else el.scrollBy({ left: dir * step(el), behavior: "smooth" })
  }

  useEffect(() => {
    if (paused || items.length <= 1) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => scroll(1), 2800)
    return () => window.clearInterval(id)
  }, [paused, items.length])

  if (items.length === 0) return null

  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-navy-text shadow-md transition-colors hover:bg-awaj-red hover:text-white"

  return (
    <div
      className="relative mt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="rounded-3xl border border-border bg-white p-4 shadow-[0_8px_30px_-12px_rgba(5,27,51,0.15)] md:px-10 md:py-6">
        <div
          ref={trackRef}
          role="region"
          aria-label={label}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <LogoCard key={item.id} item={item} showName={showNames} />
          ))}
        </div>
        {footer}
      </div>
      <button type="button" aria-label={`Previous ${label}`} onClick={() => scroll(-1)} className={cn(arrow, "-left-3 md:-left-6")}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button type="button" aria-label={`Next ${label}`} onClick={() => scroll(1)} className={cn(arrow, "-right-3 md:-right-6")}>
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}
