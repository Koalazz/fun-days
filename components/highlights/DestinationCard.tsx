"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import type { Destination } from "@/types/destination";
import { useLanguage } from "@/lib/i18n";
import { basePath } from "@/lib/basepath";

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export default function DestinationCard({
  destination,
  index,
}: DestinationCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { locale } = useLanguage();
  const name =
    (locale === "zh" && destination.nameZh) ||
    (locale === "da" && destination.nameDa) ||
    destination.name;
  const country =
    (locale === "zh" && destination.countryZh) ||
    (locale === "da" && destination.countryDa) ||
    destination.country;
  const summary =
    (locale === "zh" && destination.summaryZh) ||
    (locale === "da" && destination.summaryDa) ||
    destination.summary;

  // Even index (0, 2, 4…): image left, text right
  // Odd index  (1, 3, 5…): text left, image right
  const imageOnLeft = index % 2 === 0;

  const textVariants = {
    hidden: { opacity: 0, x: imageOnLeft ? 40 : -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: imageOnLeft ? -40 : 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  const imageBlock = (
    <motion.div
      variants={imageVariants}
      className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden flex-shrink-0"
      style={{
        boxShadow: "0 0 40px rgba(79,142,247,0.08), 0 20px 60px rgba(0,0,0,0.5)",
      }}
    >
      <Image
        src={`${basePath}${destination.imagePath}`}
        alt={destination.imageAlt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={(e) => {
          // Fallback gradient if image not found
          const target = e.currentTarget as HTMLImageElement;
          target.style.display = "none";
        }}
      />
      {/* Image overlay for depth */}
      <div
        className="absolute inset-0"
        style={{
          background: imageOnLeft
            ? "linear-gradient(to right, rgba(8,12,20,0) 60%, rgba(8,12,20,0.4) 100%)"
            : "linear-gradient(to left, rgba(8,12,20,0) 60%, rgba(8,12,20,0.4) 100%)",
        }}
      />
      {/* Placeholder gradient shown when image is missing */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #0d2040 0%, #1a3a6e 50%, #0d1321 100%)",
        }}
      />
    </motion.div>
  );

  const textBlock = (
    <motion.div
      variants={textVariants}
      className="flex flex-col justify-center w-full md:w-1/2 py-4"
    >
      {/* Date badge */}
      <div className="flex items-center gap-2 mb-4">
        <span
          className="text-xs font-mono tracking-widest uppercase px-3 py-1 rounded-full"
          style={{
            background: "rgba(79,142,247,0.1)",
            border: "1px solid rgba(79,142,247,0.25)",
            color: "#4f8ef7",
          }}
        >
          {destination.date}
        </span>
        <span
          className="text-xs tracking-wide"
          style={{ color: "var(--color-text-muted)" }}
        >
          {country}
        </span>
      </div>

      {/* City name */}
      <h3
        className="text-4xl md:text-5xl font-bold mb-5 leading-none tracking-tight"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          color: "var(--color-text)",
        }}
      >
        {name}
      </h3>

      {/* Divider */}
      <div
        className="w-12 h-px mb-5"
        style={{ background: "rgba(79,142,247,0.4)" }}
      />

      {/* Summary */}
      <p
        className="text-base leading-relaxed"
        style={{ color: "var(--color-text-muted)", maxWidth: "480px" }}
      >
        {summary}
      </p>
    </motion.div>
  );

  return (
    <Link href={`/destinations/${destination.id}`} className="block group">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-col md:flex-row gap-8 md:gap-14 items-center transition-opacity duration-300 group-hover:opacity-90"
      >
        {imageOnLeft ? (
          <>
            {imageBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {imageBlock}
          </>
        )}
      </motion.div>
    </Link>
  );
}
