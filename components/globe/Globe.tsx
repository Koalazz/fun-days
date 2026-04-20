"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import Earth, { RADIUS } from "./Earth";
import Pin from "./Pin";
import { destinations } from "@/data/destinations";
import { useLanguage } from "@/lib/i18n";

export default function Globe() {
  const { locale } = useLanguage();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const controlsRef = useRef<any>(null!);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{
          position: [2.7, 0.3, -0.7],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        style={{ background: "transparent" }}
      >
        {/* Ambient light */}
        <ambientLight intensity={0.6} />
        {/* Key light from upper right */}
        <directionalLight position={[3, 3, 2]} intensity={0.8} color="#c8d8ff" />
        {/* Fill light */}
        <pointLight position={[-3, -2, -3]} intensity={0.3} color="#1a3a6e" />

        {/* Star field */}
        <Stars
          radius={80}
          depth={50}
          count={3000}
          factor={3}
          saturation={0}
          fade
          speed={0.3}
        />

        <Suspense fallback={null}>
          <Earth />
          {destinations.map((dest) => (
            <Pin
              key={dest.id}
              lat={dest.coordinates.lat}
              lng={dest.coordinates.lng}
              label={
                (locale === "zh" && dest.nameZh) ||
                (locale === "da" && dest.nameDa) ||
                dest.name
              }
              sublabel={dest.date}
              href={`/destinations/${dest.id}`}
              color={dest.pinColor}
              radius={RADIUS}
            />
          ))}
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableZoom
          enablePan={false}
          enableRotate
          autoRotate
          autoRotateSpeed={0.4}
          minDistance={1.6}
          maxDistance={5}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
        />
      </Canvas>
    </div>
  );
}
