"use client";

import type { MediaItem as MediaItemType } from "@/types/destination";
import MediaItem from "./MediaItem";
import { useLanguage } from "@/lib/i18n";

interface Props {
  items: readonly MediaItemType[];
  cityName: string;
  startIndex?: number;
}

export default function MediaGallery({ items, cityName, startIndex = 0 }: Props) {
  const { t } = useLanguage();
  if (!items.length) return null;

  return (
    <section aria-labelledby="gallery-heading" className="max-w-6xl mx-auto px-6 pb-16">
      <h2
        id="gallery-heading"
        className="text-xs font-mono tracking-widest uppercase mb-10"
        style={{ color: "var(--color-text-muted)", letterSpacing: "0.25em" }}
      >
        {t.gallery} — {cityName}
      </h2>
      <div className="flex flex-col gap-16">
        {items.map((item, i) => (
          <MediaItem key={`${item.src}-${i}`} item={item} index={startIndex + i} />
        ))}
      </div>
    </section>
  );
}
