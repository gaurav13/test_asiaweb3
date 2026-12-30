"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react"
import { Logo } from "./logo"

type NavChild = { label: string; href: string }
type NavItem = { label: string; href?: string; children?: NavChild[] }

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About AWAJ",
    children: [
      { label: "Our Leadership", href: "/team" },
      { label: "Membership", href: "/membership" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    label: "Ecosystem",
    children: [
      { label: "List of Members", href: "/members" },
      { label: "List of Leaders", href: "/team" },
      { label: "Become a Member", href: "/membership" },
      { label: "Apply for Membership", href: "/membership/apply" },
    ],
  },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "News & Insights", href: "/news" },
  {
    label: "Media",
    children: [
      { label: "Media Coverage", href: "/media" },
      { label: "Image Gallery", href: "/gallery" },
    ],
  },
  { label: "Contact", href: "/contact" },
]

function isActive(pathname: string, item: NavItem) {
  if (item.href) return item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
  return item.children?.some((c) => pathname.startsWith(c.href)) ?? false
}

/** EN is the only published locale; JP is shown as upcoming rather than as a dead control. */
function LanguageToggle() {
  return (
    <div role="group" aria-label="Language" className="flex items-center rounded-full border border-navy/15 bg-mist p-0.5">
      <span
        aria-disabled="true"
        title="Japanese version coming soon"
        className="type-caption cursor-not-allowed rounded-full px-2.5 py-1 font-semibold"
      >
        JP<span className="sr-only"> (coming soon)</span>
      </span>
      <span aria-current="true" className="type-caption rounded-full bg-navy px-2.5 py-1 font-semibold text-primary-foreground">
        EN
      </span>
    </div>
  )
}

export function Header({ logoUrl }: { logoUrl?: string }) {
  const pathname = usePathname() ?? "/"
  const [open, setOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)

  function closeMobile() {
    setOpen(false)
    setOpenSection(null)
  }

  const linkBase = "type-nav relative inline-flex items-center gap-1 py-2 transition-colors hover:text-navy"
  const activeUnderline =
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-navy after:content-['']"

  return (
    <header
      style={{ top: "var(--sticky-ad-height, 0px)" }}
      className="sticky z-50 w-full border-b border-navy/10 bg-card/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10">
        <Link href="/" aria-label="AWAJ home" className="shrink-0">
          <Logo imageUrl={logoUrl} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {NAV.map((item) => {
            const active = isActive(pathname, item)
            const tone = active ? `font-semibold text-ink ${activeUnderline}` : "text-body"
            return item.children ? (
              <div key={item.label} className="group relative">
                <button type="button" aria-haspopup="true" className={`${linkBase} ${tone}`}>
                  {item.label}
                  <ChevronDown aria-hidden className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="flex flex-col rounded-2xl border border-navy/10 bg-card p-2 shadow-xl shadow-navy/10">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="type-nav rounded-xl px-4 py-2.5 text-body transition-colors hover:bg-mist hover:text-navy"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href!} aria-current={active ? "page" : undefined} className={`${linkBase} ${tone}`}>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageToggle />
          <Link
            href="/membership"
            className="type-button group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-primary-foreground transition-colors hover:bg-awaj-red"
          >
            Join AWAJ
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="ml-auto mr-2 xl:hidden">
          <LanguageToggle />
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex size-11 items-center justify-center rounded-full border border-navy/15 text-ink xl:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-navy/10 bg-card px-5 py-4 xl:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setOpenSection((s) => (s === item.label ? null : item.label))}
                    aria-expanded={openSection === item.label}
                    className="type-nav flex min-h-11 items-center justify-between rounded-lg px-3 text-ink hover:bg-mist"
                  >
                    {item.label}
                    <ChevronDown aria-hidden className={`size-4 transition-transform ${openSection === item.label ? "rotate-180" : ""}`} />
                  </button>
                  {openSection === item.label && (
                    <div className="ml-3 flex flex-col border-l border-navy/10 pl-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={closeMobile}
                          className="type-nav flex min-h-11 items-center rounded-lg px-3 text-body hover:bg-mist"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={closeMobile}
                  aria-current={isActive(pathname, item) ? "page" : undefined}
                  className="type-nav flex min-h-11 items-center rounded-lg px-3 text-ink hover:bg-mist aria-[current=page]:font-semibold aria-[current=page]:text-navy"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-navy/10 pt-4">
              <LanguageToggle />
              <Link
                href="/membership"
                onClick={closeMobile}
                className="type-button inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-primary-foreground transition-colors hover:bg-awaj-red"
              >
                Join AWAJ
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
