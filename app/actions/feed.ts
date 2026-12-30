"use server"

import { db } from "@/lib/db"
import { withDb } from "@/lib/db/with-db"
import { events, newsArticles, media, galleries } from "@/lib/db/schema"
import { and, asc, desc, eq, gte, lt, lte } from "drizzle-orm"
import { resolveEventRecord, resolveGalleryRecord, resolveOptionalImage } from "@/lib/images"
import type { FeedPost } from "@/lib/feed-types"

const POST_MEDIA_TYPES = new Set(["Press Release", "Article", "Report"])

function formatDate(value: Date | string) {
  const d = typeof value === "string" ? new Date(value) : value
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
}

function relativeLabel(value: Date | string, now: Date) {
  const d = typeof value === "string" ? new Date(value) : value
  const diffDays = Math.round((now.getTime() - d.getTime()) / 86_400_000)
  if (diffDays < 0) return "Upcoming"
  if (diffDays === 0) return "Today"
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 30) return `${diffDays} days ago`
  return formatDate(d)
}

function youtubeIdFrom(url: string | null) {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null
    if (u.hostname.endsWith("youtube.com")) {
      if (u.searchParams.get("v")) return u.searchParams.get("v")
      const match = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/)
      return match?.[1] ?? null
    }
  } catch {
    return null
  }
  return null
}

function plain(text: string | null | undefined, max = 180) {
  const stripped = (text ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
  return stripped.length > max ? `${stripped.slice(0, max - 1).trimEnd()}…` : stripped
}

type EventRow = typeof events.$inferSelect
type NewsRow = typeof newsArticles.$inferSelect
type MediaRow = typeof media.$inferSelect
type GalleryRow = typeof galleries.$inferSelect

function fromEvent(row: EventRow, now: Date): FeedPost {
  const e = resolveEventRecord(row)
  const upcoming = new Date(e.eventDate) >= new Date(now.toISOString().slice(0, 10))
  return {
    id: `event-${e.id}`,
    kind: "event",
    categoryLabel: "Event",
    title: e.title,
    caption: plain(e.subtitle || e.excerpt),
    imageUrl: e.imageUrl || null,
    href: `/events/${e.slug}`,
    external: false,
    sortDate: new Date(e.eventDate).toISOString(),
    dateLabel: formatDate(e.eventDate),
    postedLabel: upcoming ? "Upcoming event" : relativeLabel(e.createdAt, now),
    location: e.venue || e.location || null,
    photoCount: 0,
    youtubeId: null,
    ctaLabel: upcoming ? "View Event" : "Read Full Post",
  }
}

function fromNews(row: NewsRow, now: Date): FeedPost {
  return {
    id: `news-${row.id}`,
    kind: "news",
    categoryLabel: row.category || "News",
    title: row.title,
    caption: plain(row.excerpt),
    imageUrl: resolveOptionalImage(row.imageUrl),
    href: `/news/${row.slug}`,
    external: false,
    sortDate: row.publishedAt.toISOString(),
    dateLabel: formatDate(row.publishedAt),
    postedLabel: relativeLabel(row.publishedAt, now),
    location: row.location,
    photoCount: 0,
    youtubeId: null,
    ctaLabel: "Read Full Post",
  }
}

function fromMedia(row: MediaRow, now: Date): FeedPost {
  const isVideo = row.type === "Video"
  const youtubeId = isVideo ? youtubeIdFrom(row.url) : null
  const thumb =
    resolveOptionalImage(row.thumbnailUrl) || (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : null)
  return {
    id: `media-${row.id}`,
    kind: isVideo ? "video" : "post",
    categoryLabel: row.type,
    title: row.title,
    caption: plain(row.excerpt || (row.source ? `Featured in ${row.source}` : "")),
    imageUrl: thumb,
    href: row.url || "/media",
    external: Boolean(row.url),
    sortDate: row.publishedAt.toISOString(),
    dateLabel: formatDate(row.publishedAt),
    postedLabel: relativeLabel(row.publishedAt, now),
    location: null,
    photoCount: 0,
    youtubeId,
    ctaLabel: isVideo ? "Watch Video" : "Read Full Post",
  }
}

function fromGallery(row: GalleryRow, now: Date): FeedPost {
  const g = resolveGalleryRecord(row)
  const cover = g.coverImageUrl || g.photos[0]?.imageUrl || null
  const when = g.eventDate ?? g.createdAt
  return {
    id: `gallery-${g.id}`,
    kind: "gallery",
    categoryLabel: "Photo Gallery",
    title: g.title,
    caption: plain(g.description),
    imageUrl: cover,
    href: "/gallery",
    external: false,
    sortDate: new Date(when).toISOString(),
    dateLabel: formatDate(when),
    postedLabel: relativeLabel(g.createdAt, now),
    location: g.location,
    photoCount: g.photos.length,
    youtubeId: null,
    ctaLabel: "View Gallery",
  }
}

/** Loads every published content type the homepage feed can show, from the existing CMS tables. */
async function loadSources() {
  const now = new Date()
  const today = now.toISOString().slice(0, 10)

  const [featuredUpcoming, featuredPast, recentEvents, news, mediaRows, galleryRows] = await Promise.all([
    db
      .select()
      .from(events)
      .where(and(eq(events.isFeatured, true), gte(events.eventDate, today)))
      .orderBy(asc(events.eventDate))
      .limit(4),
    db
      .select()
      .from(events)
      .where(and(eq(events.isFeatured, true), lt(events.eventDate, today)))
      .orderBy(desc(events.eventDate))
      .limit(4),
    db.select().from(events).orderBy(desc(events.eventDate)).limit(12),
    db
      .select()
      .from(newsArticles)
      .where(and(eq(newsArticles.status, "published"), lte(newsArticles.publishedAt, now)))
      .orderBy(desc(newsArticles.publishedAt))
      .limit(12),
    db.select().from(media).where(lte(media.publishedAt, now)).orderBy(desc(media.isFeatured), desc(media.publishedAt)).limit(24),
    db.select().from(galleries).orderBy(desc(galleries.isFeatured), asc(galleries.sortOrder), desc(galleries.createdAt)).limit(8),
  ])

  return { now, featuredUpcoming, featuredPast, recentEvents, news, mediaRows, galleryRows }
}

export async function getHomeFeed(): Promise<{ hero: FeedPost[]; latest: FeedPost[] }> {
  return withDb(
    async () => {
      const s = await loadSources()

      const featuredEvents = [...s.featuredUpcoming, ...s.featuredPast].map((r) => fromEvent(r, s.now))
      const newsPosts = s.news.map((r) => fromNews(r, s.now))
      const mediaPosts = s.mediaRows.map((r) => fromMedia(r, s.now))
      const videos = mediaPosts.filter((p) => p.kind === "video" && p.imageUrl)
      const posts = mediaPosts.filter((p) => p.kind === "post" && POST_MEDIA_TYPES.has(p.categoryLabel))
      const galleryPosts = s.galleryRows.map((r) => fromGallery(r, s.now)).filter((p) => p.imageUrl)

      // Hero: featured events lead, interleaved with the newest news, a video and a gallery.
      const lanes = [featuredEvents.slice(0, 4), newsPosts.slice(0, 2), videos.slice(0, 1), galleryPosts.slice(0, 1)]
      const hero: FeedPost[] = []
      for (let i = 0; hero.length < 7 && lanes.some((l) => l.length > i); i++) {
        for (const lane of lanes) if (lane[i] && hero.length < 7) hero.push(lane[i])
      }

      const seen = new Set<string>()
      const latest = [
        ...s.recentEvents.map((r) => fromEvent(r, s.now)),
        ...newsPosts,
        ...videos.slice(0, 8),
        ...posts,
        ...galleryPosts,
      ]
        .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
        .sort((a, b) => b.sortDate.localeCompare(a.sortDate))

      return { hero: hero.filter((p) => p.imageUrl), latest }
    },
    { hero: [], latest: [] },
  )
}
