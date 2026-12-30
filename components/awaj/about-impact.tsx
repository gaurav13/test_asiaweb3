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
            <h2 className="type-h3 border-l-4 border-gold pl-3 text-awaj-red">About AWAJ</h2>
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

      <div className="mx-auto hidden max-w-[1440px] px-10 py-12 lg:block">
        <div className="flex items-center rounded-2xl border border-navy/10 bg-card px-10 py-9 shadow-[0_8px_30px_-12px_rgba(5,27,51,0.18)] xl:px-12">
          <div className="flex w-[30%] shrink-0 flex-col items-start gap-3 border-r border-navy/15 pr-10">
            <h2 className="font-sans text-4xl font-extrabold leading-tight tracking-tight text-awaj-red xl:text-[2.75rem]">
              About AWAJ
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-ink">
              A cross-border industry alliance that accelerates innovation, investment and real-world adoption of Web3
              and AI across Asia, with Japan as a key hub.
            </p>
            <Link
              href="/team"
              className="group mt-1 inline-flex items-center gap-2 text-base font-bold text-navy transition-colors hover:text-awaj-red"
            >
              Learn More About AWAJ
              <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="flex flex-1 items-stretch pl-4">
            {STATS.map(({ icon: Icon, value, label, sub }) => (
              <li
                key={label}
                className="flex flex-1 flex-col items-center px-3 text-center [&+&]:border-l [&+&]:border-navy/15"
              >
                <span className="relative mb-4 flex size-14 items-center justify-center">
                  <span aria-hidden className="absolute -bottom-1 -right-3 size-11 rounded-full bg-mist" />
                  <Icon aria-hidden className="relative size-12 text-navy" strokeWidth={1.6} />
                </span>
                <p className="font-sans text-4xl font-extrabold leading-none tracking-tight text-navy tabular-nums xl:text-[2.75rem]">
                  {value}
                </p>
                <p className="mt-2 text-balance text-lg leading-snug text-ink">{label}</p>
                {sub ? <span className="sr-only">{sub}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
