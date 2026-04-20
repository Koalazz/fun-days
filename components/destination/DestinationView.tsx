"use client";

import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/types/destination";
import { useLanguage } from "@/lib/i18n";
import { basePath } from "@/lib/basepath";
import DaySlide from "@/components/media/DaySlide";

interface Props {
  dest: Destination;
  imageLeft: boolean;
}

export default function DestinationView({ dest, imageLeft }: Props) {
  const { locale, t } = useLanguage();
  const pinColor = dest.pinColor ?? "#c1440e";

  const name =
    (locale === "zh" && dest.nameZh) ||
    (locale === "da" && dest.nameDa) ||
    dest.name;
  const country =
    (locale === "zh" && dest.countryZh) ||
    (locale === "da" && dest.countryDa) ||
    dest.country;

  const summary =
    (locale === "zh" && dest.summaryZh) ||
    (locale === "da" && dest.summaryDa) ||
    dest.summary;

  return (
    <main style={{ background: "var(--color-bg)", minHeight: "100vh", color: "var(--color-text)" }}>
      {/* Back link — pt-20 clears the fixed Navbar (h-14 = 56px) */}
      <div className="px-6 pt-20 max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-mono tracking-wide transition-opacity hover:opacity-70"
          style={{ color: "var(--color-text-muted)" }}
        >
          {t.backToGlobe}
        </Link>
      </div>

      {/* Hero + summary */}
      <article className="max-w-6xl mx-auto px-6 py-12">
        <div
          className="flex flex-col md:flex-row gap-10 md:gap-16 items-center"
          style={{ flexDirection: imageLeft ? undefined : "row-reverse" } as React.CSSProperties}
        >
          {/* Hero media */}
          <div
            className="w-full md:w-1/2 rounded-xl overflow-hidden flex-shrink-0"
            style={{ background: "var(--color-surface)" }}
          >
            {dest.heroVideo ? (
              <video
                src={`${basePath}${dest.heroVideo}`}
                poster={`${basePath}${dest.imagePath}`}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto block"
                aria-label={dest.imageAlt}
              />
            ) : (
              <Image
                src={`${basePath}${dest.imagePath}`}
                alt={dest.imageAlt}
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto block"
                priority
              />
            )}
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2">
            <p
              className="text-xs font-mono tracking-widest uppercase mb-3"
              style={{ color: "#fef08a", letterSpacing: "0.25em" }}
            >
              {dest.date}
            </p>
            <h1
              className="text-4xl md:text-6xl font-bold leading-none mb-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: pinColor }}
            >
              {name}
            </h1>
            <p className="text-sm mb-8" style={{ color: "var(--color-text-muted)" }}>
              {country}
            </p>
            <p className="text-base leading-relaxed" style={{ color: "var(--color-text)" }}>
              {summary}
            </p>
          </div>
        </div>
      </article>

      {/* Day sections */}
      {dest.days && dest.days.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 pb-16">
          <div className="flex flex-col gap-16">
            {dest.days.map((day, i) => (
              <DaySlide key={day.title} day={day} index={imageLeft ? i + 1 : i} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
