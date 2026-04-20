"use client";

import dynamic from "next/dynamic";

const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className="w-48 h-48 rounded-full animate-pulse"
        style={{
          background:
            "radial-gradient(circle, rgba(79,142,247,0.12) 0%, rgba(8,12,20,0) 70%)",
        }}
      />
    </div>
  ),
});

export default function GlobeWrapper() {
  return <Globe />;
}
