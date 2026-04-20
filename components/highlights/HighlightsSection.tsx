"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { sortedDestinations } from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { useLanguage } from "@/lib/i18n";

export default function HighlightsSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { once: true, margin: "-60px" });
  const { t } = useLanguage();

  return (
    <section
      id="destinations"
      className="relative py-28 px-6"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Top edge gradient fade */}
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-bg) 0%, transparent 100%)",
          zIndex: 1,
        }}
      />

      <div className="relative max-w-5xl mx-auto" style={{ zIndex: 2 }}>
        {/* Section heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <p
            className="text-xs font-mono tracking-widest uppercase mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            {t.journeyLabel}
          </p>
          <h2
            className="text-5xl md:text-6xl font-bold tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: "var(--color-text)",
            }}
          >
            {t.journeyHeading}
          </h2>
        </motion.div>

        {/* Destination cards */}
        <div className="flex flex-col gap-24">
          {sortedDestinations.map((dest, index) => (
            <DestinationCard key={dest.id} destination={dest} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
