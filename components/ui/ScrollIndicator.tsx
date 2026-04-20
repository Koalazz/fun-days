"use client";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
      <span
        className="text-xs tracking-widest uppercase"
        style={{ color: "var(--color-text-muted)", letterSpacing: "0.2em" }}
      >
        Scroll
      </span>
      <div
        className="w-px h-8"
        style={{
          background:
            "linear-gradient(to bottom, rgba(136,153,180,0.6), transparent)",
          animation: "scroll-bounce 1.6s ease-in-out infinite",
        }}
      />
    </div>
  );
}
