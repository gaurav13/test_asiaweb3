import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, MapPin, Calendar, ExternalLink, Newspaper } from "lucide-react"
import { DetailHero, InfoCard } from "@/components/awaj/detail-hero"
import { SiteHeader } from "@/components/awaj/site-header"
import { SiteFooter } from "@/components/awaj/site-footer"
import { RichContent } from "@/components/awaj/rich-content"
import { getNewsBySlug, getRelatedNews, getNewsOrganizations } from "@/app/actions/news"
import { dateParts, formatLongDate } from "@/lib/format-date"
import { buildPageMetadata, getArticleSchema, getBreadcrumbSchema } from "@/lib/seo"
import { JsonLd } from "@/components/seo/json-ld"
import { AdSlot } from "@/components/ads/ad-slot"
import { PageAds } from "@/components/ads/page-ads"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = await getNewsBySlug(slug)
  if (!article) return { title: "Article not found | AWAJ" }
  return buildPageMetadata({
    path: `/news/${slug}`,
    title: article.title,
    description: article.excerpt,
    image: article.imageUrl,
    type: "article",
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getNewsBySlug(slug)
  if (!article) notFound()

  const [related, linkedOrgs] = await Promise.all([getRelatedNews(slug, 3), getNewsOrganizations(article.id)])

  const [articleSchema, breadcrumbSchema] = await Promise.all([
    getArticleSchema({
      path: `/news/${slug}`,
      title: article.title,
      description: article.excerpt,
      image: article.imageUrl,
      datePublished: article.publishedAt,
      section: article.category,
    }),
    getBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "News", path: "/news" },
      { name: article.title, path: `/news/${slug}` },
    ]),
  ])

  return (
    <main className="min-h-svh bg-ivory">
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <SiteHeader />

      <div className="mx-auto max-w-[1180px] px-5 pt-7 lg:px-8 lg:pt-10">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy-text transition-colors hover:text-awaj-red"
        >
          <ArrowLeft className="h-4 w-4" />
          All News
        </Link>

        <DetailHero
          poster={article.imageUrl || "/placeholder.svg"}
          posterAlt={article.title}
          posterAspect="aspect-[4/3]"
          badgeIcon={Newspaper}
          badge={article.category || "AWAJ News"}
          title={article.title}
          description={article.excerpt}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <InfoCard icon={Calendar} label="Published">
              <p className="text-lg font-bold leading-snug text-navy-text">{formatLongDate(article.publishedAt)}</p>
            </InfoCard>
            <InfoCard icon={MapPin} label="Location">
              <p className="text-lg font-bold leading-snug text-navy-text">{article.location || "Japan"}</p>
            </InfoCard>
          </div>
        </DetailHero>
      </div>

      <article className="mx-auto max-w-[820px] px-5 py-10 lg:py-14">
        {article.content ? <RichContent html={article.content} /> : null}

        <AdSlot page="news" placement="in-content" className="mt-10" />

        {article.externalUrl ? (
          <div className="mt-8 rounded-2xl border border-gold/20 bg-white p-6">
            <p className="text-sm text-navy-text/70">
              {article.source
                ? `This story was originally published by ${article.source}.`
                : "This story was originally published externally."}
            </p>
            <a
              href={article.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-awaj-red px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-opacity hover:opacity-90"
            >
              Read the full coverage
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : null}

        {linkedOrgs.length > 0 ? (
          <div className="mt-10 rounded-2xl border border-gold/20 bg-white p-6">
            <h2 className="font-serif text-lg font-bold uppercase tracking-wide text-navy-text">Featured Companies</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {linkedOrgs.map((org) => {
                const Inner = (
                  <div className="flex items-center gap-3 rounded-xl border border-gold/20 bg-ivory p-3 transition-shadow hover:shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gold/20 bg-white">
                      {org.logoUrl ? (
                        <img
                          src={org.logoUrl || "/placeholder.svg"}
                          alt={`${org.name} logo`}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="font-serif text-sm font-bold text-navy-text/50">{org.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-navy-text">{org.name}</p>
                      {org.role ? (
                        <p className="text-xs font-medium uppercase tracking-wide text-gold">{org.role}</p>
                      ) : null}
                    </div>
                  </div>
                )
                return org.websiteUrl ? (
                  <a key={org.id} href={org.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {Inner}
                  </a>
                ) : (
                  <div key={org.id}>{Inner}</div>
                )
              })}
            </div>
          </div>
        ) : null}
      </article>

      {related.length > 0 && (
        <section className="border-t border-gold/20 bg-white">
          <div className="mx-auto max-w-[1280px] px-5 py-12 lg:px-10">
            <h2 className="mb-6 font-serif text-xl font-bold uppercase tracking-wide text-navy-text">More News</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((n) => {
                const d = dateParts(n.publishedAt)
                return (
                  <Link
                    key={n.id}
                    href={`/news/${n.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-ivory transition-shadow hover:shadow-md"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={n.imageUrl || "/placeholder.svg?height=400&width=600&query=news"}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gold">
                        {d.month} {d.day}, {d.year}
                      </p>
                      <h3 className="mt-2 text-balance font-serif text-base font-bold leading-snug text-navy-text">
                        {n.title}
                      </h3>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
      <PageAds page="news" />
    </main>
  )
}
