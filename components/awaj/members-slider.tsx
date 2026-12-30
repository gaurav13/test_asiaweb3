"use client"

import { useEffect, useState } from "react"
import type { DirectoryOrganization } from "@/lib/organization-types"
import { latestNThenRandomM, recencyMs } from "@/lib/shuffle"
import { LogoCarousel, PartnerSectionHeader } from "@/components/awaj/logo-carousel"

// The slider shows the 10 most-recently added/updated companies first, followed by
// 10 randomly-selected companies from the rest (re-randomized on every visit).
const LATEST_COUNT = 10
const RANDOM_COUNT = 10

export function MembersSlider({ organizations }: { organizations: DirectoryOrganization[] }) {
  // Randomized AFTER mount so the SSR HTML matches first paint (avoids hydration mismatches).
  const [ordered, setOrdered] = useState<DirectoryOrganization[]>(() =>
    organizations.slice(0, LATEST_COUNT + RANDOM_COUNT),
  )
  useEffect(() => {
    setOrdered(latestNThenRandomM(organizations, LATEST_COUNT, RANDOM_COUNT, (o) => recencyMs(o.createdAt, o.updatedAt)))
  }, [organizations])

  if (organizations.length === 0) return null

  return (
    <section aria-label="New partners joining" className="bg-ivory">
      <div className="mx-auto max-w-[1280px] px-5 pb-6 pt-10 lg:px-10 lg:pb-10 lg:pt-14">
        <PartnerSectionHeader
          title="New Partners Joining"
          subtitle="Expanding our ecosystem with new strategic partners from Japan, Asia and beyond."
          ctaLabel="View All New Partners"
          ctaHref="/members"
          ctaVariant="solid"
        />
        <LogoCarousel
          label="new partners"
          showNames
          items={ordered.map((o) => ({ id: o.id, name: o.name, logoUrl: o.logoUrl, href: o.websiteUrl }))}
        />
      </div>
    </section>
  )
}
