"use client";

import ScrollIndicator from "@/components/ui/ScrollIndicator";
import HighlightsSection from "@/components/highlights/HighlightsSection";
import GlobeWrapper from "@/components/globe/GlobeWrapper";
import { useLanguage } from "@/lib/i18n";

export default function Home() {
  const { t } = useLanguage();
  return (
    <main
      className="flex flex-col"
      style={{ background: "var(--color-bg)", minHeight: "100vh" }}
    >
      {/* ── Hero: Globe ── */}
      <section
        className="relative w-full overflow-hidden"
        style={{ height: "100vh" }}
      >
        {/* Radial ambient glow behind globe */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(20,40,80,0.5) 0%, rgba(8,12,20,0) 70%)",
          }}
        />

        {/* Globe canvas */}
        <GlobeWrapper />

        {/* Hero text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p
            className="font-mono tracking-widest uppercase mb-3"
            style={{ color: "var(--color-text-muted)", letterSpacing: "0.3em", fontSize: "0.95rem" }}
          >
            {t.heroTagline}
          </p>
          <p
            className="text-center"
            style={{ color: "var(--color-text-muted)", fontSize: "0.7rem", letterSpacing: "0.08em" }}
          >
            {t.heroCta}
          </p>
        </div>

        {/* Scroll indicator */}
        <ScrollIndicator />

        {/* Bottom fade to section below */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, var(--color-bg) 100%)",
          }}
        />
      </section>

      {/* ── Highlights ── */}
      <HighlightsSection />

      {/* Footer */}
      <footer
        className="py-10 text-center"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          color: "var(--color-text-muted)",
          fontSize: "0.75rem",
          letterSpacing: "0.05em",
        }}
      >
        <p>{t.footer(new Date().getFullYear())}</p>
      </footer>
    </main>
  );
}
