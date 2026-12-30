import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { STATS } from "./stats"

export function AboutImpact() {
  return (
    <section aria-label="About AWAJ" className="bg-card">
      <div className="px-5 py-6 lg:hidden">
        <div className="relative overflow-hidden rounded-2xl bg-mist">
          <img
            src="/images/hero-tokyo.png"
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-y-0 right-0 h-full w-[42%] object-cover [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]"
          />
          <div className="relative z-10 flex max-w-[66%] flex-col items-start gap-3 p-5">
            <h2 className="type-h3 border-l-4 border-gold pl-3">About AWAJ</h2>
            <p className="type-caption text-pretty text-body">
              A global alliance based in Japan, bridging FinTech, Web3, AI and startup ecosystems across Asia and the world.
            </p>
            <Link
              href="/team"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-awaj-red"
            >
              Learn More About AWAJ
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto hidden max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 lg:grid lg:grid-cols-[minmax(0,28fr)_minmax(0,72fr)] lg:items-center lg:gap-0 lg:px-10 lg:py-16">
        <div className="flex flex-col gap-4 lg:border-r lg:border-navy/15 lg:pr-10">
          <h2 className="type-h2">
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

        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/10 sm:grid-cols-3 lg:flex lg:gap-0 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent">
          {STATS.map(({ icon: Icon, value, label, sub }) => (
            <li
              key={label}
              className="flex flex-col items-center gap-1.5 bg-card px-4 py-6 text-center lg:flex-1 lg:bg-transparent lg:px-3 lg:py-2 lg:[&+&]:border-l lg:[&+&]:border-navy/15"
            >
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
