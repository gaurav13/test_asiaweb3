import { SiteHeader } from "@/components/awaj/site-header"
import { Hero } from "@/components/awaj/hero"
import { AboutImpact } from "@/components/awaj/about-impact"
import { LatestUpdates } from "@/components/awaj/latest-updates"
import { FocusAreas } from "@/components/awaj/focus-areas"
import { getHomeFeed } from "@/app/actions/feed"
import { GrowthJourney } from "@/components/awaj/growth-journey"
import { Programs } from "@/components/awaj/programs"
import { Offerings } from "@/components/awaj/offerings"
import { Pathways } from "@/components/awaj/pathways"
import { Team } from "@/components/awaj/team"
import { PartnersMarquee } from "@/components/awaj/partners-marquee"
import { InstitutionsStrip } from "@/components/awaj/institutions-strip"
import { MembersSlider } from "@/components/awaj/members-slider"
import { getHomepageMembers } from "@/app/actions/organizations"
import { FeaturedMedia } from "@/components/awaj/featured-media"
import { GallerySection } from "@/components/awaj/gallery-section"
import { JoinCta } from "@/components/awaj/join-cta"
import { SiteFooter } from "@/components/awaj/site-footer"
import { buildPageMetadata } from "@/lib/seo"
import { AdSlot } from "@/components/ads/ad-slot"
import { PageAds } from "@/components/ads/page-ads"

export async function generateMetadata() {
  return buildPageMetadata({ path: "/" })
}

export default async function Page() {
  const [feed, organizations] = await Promise.all([getHomeFeed(), getHomepageMembers()])
  return (
    <main className="min-h-screen bg-ivory">
      <SiteHeader />
      <AdSlot page="home" placement="top" className="px-5 pt-6 lg:px-10" />
      {/* Hero carousel pulls the latest published events, news, videos and galleries from the CMS. */}
      <Hero posts={feed.hero} />
      {/* Mobile follows the app-style order (Latest, About, Focus Areas); desktop keeps About before Latest. */}
      <div className="flex flex-col">
        <div className="order-2 lg:order-1">
          <AboutImpact />
        </div>
        <div className="order-1 lg:order-2">
          <LatestUpdates posts={feed.latest} />
        </div>
        <div className="order-3">
          <FocusAreas />
        </div>
      </div>
      <div className="mx-auto max-w-[1280px] px-5 pb-4 pt-10 lg:px-10 lg:pb-6 lg:pt-16">
        <InstitutionsStrip />
      </div>
      {/* New members slider: 10 latest companies first, then 10 random, refreshed each visit.
          Admins choose which companies are eligible via the "Show in homepage slider" toggle. */}
      <MembersSlider organizations={organizations} />
      <GrowthJourney />
      {/* "Three Pathways. One Ecosystem." and "What We Offer" now follow the Path to IPO
          section and precede the Team section. */}
      <Pathways />
      <Offerings />
      {/* "Our Core Programs" follows the "What We Offer" services cards. */}
      <Programs />
      <AdSlot page="home" placement="mid" className="px-5 py-8 lg:px-10" />
      <Team />
      {/* Full tiered partner marquee follows the ecosystem leaders section. */}
      <PartnersMarquee />
      <GallerySection />
      <FeaturedMedia />
      <JoinCta />
      <AdSlot page="home" placement="bottom" className="px-5 pb-10 lg:px-10" />
      <SiteFooter />
      <PageAds page="home" />
    </main>
  )
}
