"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import type { Day, MediaItem as MediaItemType } from "@/types/destination";
import { useLanguage } from "@/lib/i18n";
import { basePath } from "@/lib/basepath";

/** Renders a description string, converting [text](url) markdown links to <a> tags. */
function RichDescription({ text }: { text: string }) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <a
        key={match.index}
        href={match[2]}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "var(--color-text)", textDecoration: "underline", textUnderlineOffset: "3px" }}
      >
        {match[1]}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));

  return (
    <p className="text-base leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
      {nodes}
    </p>
  );
}

/* ── Photo slideshow (groups all images into one rotating slot) ── */
function PhotoSlideshow({
  images,
  imageLeft,
  title,
  description,
}: {
  images: MediaItemType[];
  imageLeft: boolean;
  title: string;
  description?: string;
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % images.length), 2000);
    return () => clearInterval(id);
  }, [images.length]);

  return (
    <figure
      className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
      style={{ flexDirection: imageLeft ? undefined : "row-reverse" } as React.CSSProperties}
    >
      <div
        className="relative w-full md:w-1/2 rounded-xl overflow-hidden flex-shrink-0"
        style={{ background: "var(--color-surface)" }}
      >
        {images.map((item, i) => (
          <Image
            key={item.src}
            src={`${basePath}${item.src}`}
            alt={item.alt}
            width={0}
            height={0}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="w-full h-auto block transition-opacity duration-700"
            style={{
              opacity: i === current ? 1 : 0,
              position: i === 0 ? "relative" : "absolute",
              top: 0,
              left: 0,
            }}
          />
        ))}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background: i === current ? "#fff" : "rgba(255,255,255,0.45)",
                  transform: i === current ? "scale(1.25)" : "scale(1)",
                }}
                aria-label={`Photo ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <figcaption className="w-full md:w-1/2">
        <h3
          className="text-2xl md:text-3xl font-bold leading-tight mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--color-text)" }}
        >
          {title}
        </h3>
        {description && <RichDescription text={description} />}
      </figcaption>
    </figure>
  );
}

/* ── Single video row ── */
function VideoRow({
  item,
  imageLeft,
  locale,
}: {
  item: MediaItemType;
  imageLeft: boolean;
  locale: string;
}) {
  const alt =
    (locale === "zh" && item.altZh) ||
    (locale === "da" && item.altDa) ||
    item.alt;

  return (
    <figure
      className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
      style={{ flexDirection: imageLeft ? undefined : "row-reverse" } as React.CSSProperties}
    >
      <div
        className="w-full md:w-1/2 rounded-xl overflow-hidden flex-shrink-0"
        style={{ background: "var(--color-surface)" }}
      >
        <video
          src={`${basePath}${item.src}`}
          poster={item.poster ? `${basePath}${item.poster}` : undefined}
          controls
          playsInline
          preload="metadata"
          className="w-full h-auto block"
          aria-label={alt}
        />
      </div>
      <figcaption className="w-full md:w-1/2">
        {alt && (
          <p className="text-base leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
            {alt}
          </p>
        )}
      </figcaption>
    </figure>
  );
}

/* ── Day section: photo slideshow + videos in zigzag ── */
interface Props {
  day: Day;
  index: number;
}

export default function DaySlide({ day, index }: Props) {
  const { locale } = useLanguage();

  const title =
    (locale === "zh" && day.titleZh) ||
    (locale === "da" && day.titleDa) ||
    day.title;

  const description =
    (locale === "zh" && day.descriptionZh) ||
    (locale === "da" && day.descriptionDa) ||
    day.description;

  const images = day.media.filter((m) => m.type === "image");
  const videos = day.media.filter((m) => m.type === "video");

  // Build zigzag rows: photo slideshow first, then each video.
  // Row direction alternates, offset by the day's own index so days chain correctly.
  const rows: React.ReactNode[] = [];
  let row = 0;

  if (images.length > 0) {
    rows.push(
      <PhotoSlideshow
        key="photos"
        images={images}
        imageLeft={(index + row) % 2 === 0}
        title={title}
        description={description}
      />
    );
    row++;
  }

  videos.forEach((video, vi) => {
    rows.push(
      <VideoRow
        key={`video-${vi}`}
        item={video}
        imageLeft={(index + row) % 2 === 0}
        locale={locale}
      />
    );
    row++;
  });

  return <div className="flex flex-col gap-16">{rows}</div>;
}
