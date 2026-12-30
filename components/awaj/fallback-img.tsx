"use client"

import { useState, type ImgHTMLAttributes, type ReactNode } from "react"

type FallbackImgProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
  fallback: ReactNode
}

/** Renders `fallback` instead of a broken-image icon when `src` is empty or fails to load. */
export function FallbackImg({ src, fallback, alt = "", ...props }: FallbackImgProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (!src || failedSrc === src) return <>{fallback}</>
  return <img {...props} src={src} alt={alt} onError={() => setFailedSrc(src)} />
}
