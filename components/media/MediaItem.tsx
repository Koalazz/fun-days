"use client";

import Image from "next/image";
import type { MediaItem as MediaItemType } from "@/types/destination";
import { useLanguage } from "@/lib/i18n";
import { basePath } from "@/lib/basepath";

interface Props {
  item: MediaItemType;
  index: number;
}

export default function MediaItem({ item, index }: Props) {
  const { locale } = useLanguage();
  const imageLeft = index % 2 === 0;
  const caption =
    (locale === "zh" && item.captionZh) ||
    (locale === "da" && item.captionDa) ||
    item.caption;
  const description =
    (locale === "zh" && item.altZh) ||
    (locale === "da" && item.altDa) ||
    item.alt;

  return (
    <figure
      className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
      style={{ flexDirection: imageLeft ? undefined : "row-reverse" } as React.CSSProperties}
    >
      {/* Media */}
      <div className="w-full md:w-1/2 rounded-xl overflow-hidden flex-shrink-0" style={{ background: "var(--color-surface)" }}>
        {item.type === "video" ? (
          <video
            src={`${basePath}${item.src}`}
            poster={item.poster ? `${basePath}${item.poster}` : undefined}
            controls
            playsInline
            preload="metadata"
            className="w-full h-auto block"
            aria-label={item.alt}
          />
        ) : (
          <Image
            src={`${basePath}${item.src}`}
            alt={item.alt}
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-auto block"
          />
        )}
      </div>

      {/* Text */}
      <figcaption className="w-full md:w-1/2">
        {caption && (
          <p
            className="text-xl md:text-2xl font-semibold leading-snug mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--color-text)" }}
          >
            {caption}
          </p>
        )}
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          {description}
        </p>
      </figcaption>
    </figure>
  );
}
