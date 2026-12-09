"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { photoLocal, photoUrl } from "@/lib/format";

type Props = { name: string; alt: string; className?: string; style?: CSSProperties; loading?: "lazy" | "eager"; priority?: boolean };

/** A listing photo from Supabase Storage: WebP where supported, JPEG otherwise, and the copy bundled with the site
 *  if Supabase fails (also when the failure happened before the page became interactive). */
export function Photo({ name, alt, className, style, loading, priority }: Props) {
  const [local, setLocal] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setLocal(true);
  }, []);
  const img = (src: string) => (
    <img ref={ref} src={src} alt={alt} className={className} style={style} loading={priority ? "eager" : loading} fetchPriority={priority ? "high" : undefined} decoding="async"
      onError={local ? undefined : () => setLocal(true)} />
  );
  if (local) return img(photoLocal(name));
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={photoUrl(name, "webp")} />
      {img(photoUrl(name))}
    </picture>
  );
}
