import { getAllPartners } from "@/app/actions/partners"
import { LogoCarousel, PartnerSectionHeader } from "@/components/awaj/logo-carousel"

type Partner = {
  id: number
  name: string
  tier: string
  logoUrl: string | null
  linkUrl: string | null
}

/** "Our Partners" box: header with red accent bar, then a boxed logo-card carousel. */
export async function InstitutionsStrip({
  title = "Our Partners",
}: {
  title?: string
}) {
  const all = (await getAllPartners()) as Partner[]
  if (all.length === 0) return null

  const ordered = [...all.filter((p) => p.tier === "institution"), ...all.filter((p) => p.tier !== "institution")]

  return (
    <section aria-label={title}>
      <PartnerSectionHeader
        title={title}
        subtitle="Trusted by government, financial institutions and leading organizations."
        ctaLabel="View All Partners"
        ctaHref="/members"
      />
      <LogoCarousel
        label="partners"
        items={ordered.map((p) => ({ id: p.id, name: p.name, logoUrl: p.logoUrl, href: p.linkUrl }))}
      />
    </section>
  )
}
