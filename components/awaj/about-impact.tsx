import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { STATS } from "./stats"

export function AboutImpact() {
  return (
    <section aria-labelledby="about-title" className="bg-card">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 lg:grid-cols-[30fr_70fr] lg:items-center lg:gap-12 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-4">
          <h2 id="about-title" className="type-h2">
            About AWAJ
          </h2>
          <p className="type-body type-measure text-pretty">
            A cross-border industry alliance that accelerates innovation, investment and real-world adoption of Web3 and
            AI across Asia, with Japan as a key hub.
          </p>
          <Link href="/team" className="type-button group inline-flex items-center gap-2 text-navy hover:underline">
            Meet the people behind AWAJ
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-3">
          {STATS.map(({ icon: Icon, value, label, sub }) => (
            <li key={label} className="flex flex-col items-center gap-1.5 bg-card px-4 py-6 text-center">
              <span className="mb-1 flex size-12 items-center justify-center rounded-full bg-mist text-navy-soft">
                <Icon aria-hidden className="size-6" strokeWidth={1.5} />
              </span>
              <p className="type-h2 tabular-nums">{value}</p>
              <p className="type-button text-ink">{label}</p>
              <p className="type-caption">{sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
