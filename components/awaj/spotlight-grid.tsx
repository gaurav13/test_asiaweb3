import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export type SpotlightItem = {
  key: string
  title: string
  excerpt?: string
  imageUrl: string
  imageAlt?: string
  href?: string
  external?: boolean
  onActivate?: () => void
  meta: string
  avatarUrl?: string
}

type NotchProps = {
  size: "lg" | "sm"
  label: string
  item: SpotlightItem
}

/**
 * The cut-out corner is painted with `--notch-bg`, so the parent section must
 * set it to its own background colour for the curve to read as a hole.
 */
function Notch({ size, label, item }: NotchProps) {
  const big = size === "lg"
  const radius = big ? 32 : 22
  const box = big ? "size-44" : "size-20"
  const button = big
    ? "size-36 rounded-[28px] bg-awaj-red text-primary-foreground ring-8 ring-awaj-red/15 group-hover:bg-navy group-hover:ring-navy/15"
    : "size-16 rounded-2xl bg-navy text-primary-foreground group-hover:bg-awaj-red"
  const corner = {
    width: radius,
    height: radius,
    background: `radial-gradient(circle at 0 0, transparent ${radius - 0.5}px, var(--notch-bg) ${radius}px)`,
  }

  return (
    <div
      className={cn("absolute right-0 bottom-0 flex items-end justify-end bg-[var(--notch-bg)]", box)}
      style={{ borderTopLeftRadius: radius }}
    >
      <span aria-hidden="true" className="absolute right-0" style={{ ...corner, top: -radius }} />
      <span aria-hidden="true" className="absolute bottom-0" style={{ ...corner, left: -radius }} />
      <ItemAction item={item} label={label} className={cn("flex items-center justify-center transition-colors", button)}>
        <ArrowUpRight className={big ? "size-14" : "size-6"} strokeWidth={2.25} aria-hidden="true" />
      </ItemAction>
    </div>
  )
}

function ItemAction({
  item,
  label,
  className,
  children,
}: {
  item: SpotlightItem
  label: string
  className?: string
  children: React.ReactNode
}) {
  if (item.onActivate) {
    return (
      <button type="button" onClick={item.onActivate} aria-label={label} className={className}>
        {children}
      </button>
    )
  }
  if (item.href) {
    return (
      <Link
        href={item.href}
        aria-label={label}
        className={className}
        {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    )
  }
  return <span className={className}>{children}</span>
}

function Avatar({ url, light }: { url?: string; light?: boolean }) {
  return (
    <span
      className={cn(
        "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2",
        light ? "bg-card ring-card/30" : "bg-card ring-border",
      )}
    >
      <Image src={url || "/icon-192.png"} alt="" fill sizes="36px" className="object-contain p-1" />
    </span>
  )
}

export function SpotlightGrid({ items, ctaLabel }: { items: SpotlightItem[]; ctaLabel: string }) {
  const [featured, ...rest] = items
  if (!featured) return null
  const side = rest.slice(0, 3)

  return (
    <div className="grid grid-cols-[1.12fr_1fr] gap-6">
      <article className="group relative min-h-[560px] overflow-hidden rounded-[36px] bg-navy">
        <Image
          src={featured.imageUrl || "/placeholder.svg"}
          alt={featured.imageAlt ?? featured.title}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/5"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-10 pr-56">
          <h3 className="line-clamp-3 text-balance font-sans text-3xl font-bold leading-[1.12] tracking-tight text-primary-foreground xl:text-4xl">
            {featured.title}
          </h3>
          {featured.excerpt && (
            <p className="line-clamp-2 text-pretty text-base leading-relaxed text-primary-foreground/85">
              {featured.excerpt}
            </p>
          )}
          <div className="mt-2 flex items-center gap-3">
            <Avatar url={featured.avatarUrl} light />
            <span className="text-base font-medium text-primary-foreground">{featured.meta}</span>
          </div>
        </div>
        <Notch size="lg" item={featured} label={`${ctaLabel}: ${featured.title}`} />
      </article>

      <div className="flex flex-col gap-6">
        {side.map((item) => (
          <article key={item.key} className="group grid grid-cols-[minmax(0,46%)_1fr] items-center gap-6">
            <div className="relative isolate h-[200px] overflow-hidden rounded-[26px] bg-navy">
              <Image
                src={item.imageUrl || "/placeholder.svg"}
                alt={item.imageAlt ?? item.title}
                fill
                sizes="(min-width: 1024px) 22vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <Notch size="sm" item={item} label={`${ctaLabel}: ${item.title}`} />
            </div>
            <div className="flex min-w-0 flex-col justify-center gap-2 py-1">
              <h3 className="line-clamp-2 text-balance font-sans text-xl font-bold leading-snug tracking-tight text-navy">
                <ItemAction item={item} label={item.title} className="transition-colors hover:text-awaj-red">
                  {item.title}
                </ItemAction>
              </h3>
              {item.excerpt && (
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.excerpt}</p>
              )}
              <div className="mt-2 flex items-center gap-2.5">
                <Avatar url={item.avatarUrl} />
                <span className="truncate text-sm font-medium text-navy">{item.meta}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
