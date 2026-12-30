import { cn } from "@/lib/utils"

/**
 * Shows an uploaded banner uncropped. A blurred copy of the same banner fills
 * the leftover space so wide or tall artwork never sits in an empty grey box.
 */
export function PosterFrame({
  src,
  alt,
  className,
  aspect = "aspect-[4/5]",
}: {
  src: string
  alt: string
  className?: string
  aspect?: string
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[28px] bg-navy shadow-[0_24px_60px_-24px_rgba(5,27,51,0.55)] ring-1 ring-navy/10",
        aspect,
        className,
      )}
    >
      <img
        src={src || "/placeholder.svg"}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-navy/25" />
      <img src={src || "/placeholder.svg"} alt={alt} className="relative size-full object-contain" />
    </div>
  )
}
