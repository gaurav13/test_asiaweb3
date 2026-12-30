import type { LucideIcon } from "lucide-react"
import { ArrowRight, ExternalLink } from "lucide-react"
import { PosterFrame } from "./poster-frame"

export function DetailHero({
  poster,
  posterAlt,
  posterAspect,
  badge,
  badgeIcon: BadgeIcon,
  title,
  subtitle,
  description,
  children,
}: {
  poster: string
  posterAlt: string
  posterAspect?: string
  badge: string
  badgeIcon: LucideIcon
  title: string
  subtitle?: string | null
  description?: string | null
  children?: React.ReactNode
}) {
  return (
    <section className="mt-6 grid grid-cols-1 gap-8 rounded-[32px] border border-navy/10 bg-card p-5 shadow-[0_20px_60px_-30px_rgba(5,27,51,0.35)] md:p-8 lg:grid-cols-[minmax(0,440px)_1fr] lg:gap-12 lg:p-10">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <PosterFrame src={poster} alt={posterAlt} aspect={posterAspect} />
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-navy/15 bg-card px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-navy-text">
            <BadgeIcon className="size-4 text-awaj-red" aria-hidden="true" />
            {badge}
          </span>
          <h1 className="text-balance font-sans text-4xl font-extrabold leading-[1.05] tracking-tight text-navy-text md:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="border-l-4 border-awaj-red pl-4 text-pretty font-sans text-xl font-bold leading-snug text-navy-text/80 md:text-2xl">
              {subtitle}
            </p>
          ) : null}
          {description ? (
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-navy-text/75 md:text-lg">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

export function InfoCard({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-navy/10 bg-card p-5 shadow-[0_6px_20px_-12px_rgba(5,27,51,0.25)]">
      <div className="mb-1 flex items-center gap-2">
        <Icon className="size-5 text-navy-text" aria-hidden="true" />
        <span className="text-xs font-bold uppercase tracking-wider text-navy-text/55">{label}</span>
      </div>
      {children}
    </div>
  )
}

export function DetailCta({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex flex-1 items-center justify-center gap-3 rounded-2xl bg-navy px-6 py-4 text-base font-semibold text-primary-foreground shadow-[0_12px_30px_-12px_rgba(5,27,51,0.6)] transition-colors hover:bg-awaj-red md:text-lg"
    >
      <ExternalLink className="size-5 shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
      <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </a>
  )
}
