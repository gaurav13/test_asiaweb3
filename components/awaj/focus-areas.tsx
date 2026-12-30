import Link from "next/link"
import { ChevronRight, FileText, Network, Rocket, Users, type LucideIcon } from "lucide-react"

const AREAS: { title: string; description: string; href: string; icon: LucideIcon }[] = [
  {
    title: "Accelerator Programs",
    description: "Support high-potential startups to scale globally.",
    href: "/programs",
    icon: Rocket,
  },
  {
    title: "Ecosystem Partnerships",
    description: "Collaborate with industry, government and global organizations.",
    href: "/members",
    icon: Network,
  },
  {
    title: "Membership",
    description: "Join a global community of innovators and industry leaders.",
    href: "/membership",
    icon: Users,
  },
  {
    title: "Policy & Research",
    description: "Industry insights, regulatory updates and thought leadership.",
    href: "/news",
    icon: FileText,
  },
]

/** Mobile-only quick links that mirror the app-style home layout. */
export function FocusAreas() {
  return (
    <section aria-labelledby="focus-title" className="bg-card lg:hidden">
      <div className="flex flex-col gap-4 px-5 pb-10 pt-2">
        <h2 id="focus-title" className="type-h3 border-l-4 border-navy pl-3 text-awaj-red">
          Our Focus Areas
        </h2>
        <ul className="grid grid-cols-2 gap-3">
          {AREAS.map(({ title, description, href, icon: Icon }) => (
            <li key={title}>
              <Link
                href={href}
                className="group flex h-full flex-col gap-2 rounded-2xl border border-navy/10 bg-card p-4 shadow-sm transition-colors hover:border-awaj-red"
              >
                <span className="flex items-center justify-between">
                  <Icon aria-hidden className="size-7 text-navy" strokeWidth={1.5} />
                  <ChevronRight aria-hidden className="size-4 text-subtle transition-colors group-hover:text-awaj-red" />
                </span>
                <span className="type-button text-ink">{title}</span>
                <span className="type-caption text-pretty">{description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
