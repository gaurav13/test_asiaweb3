export type FeedKind = "event" | "news" | "post" | "video" | "gallery"

export type FeedPost = {
  id: string
  kind: FeedKind
  categoryLabel: string
  title: string
  caption: string
  imageUrl: string | null
  href: string
  external: boolean
  /** ISO timestamp used for sorting. */
  sortDate: string
  /** Human-readable publication or event date, formatted on the server. */
  dateLabel: string
  /** Relative "posted" label, e.g. "2 days ago". */
  postedLabel: string
  location: string | null
  /** Number of photos for gallery posts. */
  photoCount: number
  /** YouTube video id when the post is a playable YouTube video. */
  youtubeId: string | null
  ctaLabel: string
}

export type FeedFilter = "all" | "post" | "event" | "video" | "news" | "gallery"
