"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";
import { buildBorderLines, buildLandMesh } from "@/lib/geo";
import { basePath } from "@/lib/basepath";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Topology = any;

const RADIUS = 1;

export default function Earth() {
  const [landGeo, setLandGeo] = useState<THREE.BufferGeometry | null>(null);
  const [borderGeo, setBorderGeo] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    fetch(`${basePath}/geo/countries-110m.json`)
      .then((r) => r.json())
      .then((topo: Topology) => {
        setLandGeo(buildLandMesh(topo, RADIUS));
        setBorderGeo(buildBorderLines(topo, RADIUS));
      })
      .catch(console.error);
  }, []);

  return (
    <group>
      {/* Outer atmosphere glow — rendered first, back-facing */}
      <mesh renderOrder={0}>
        <sphereGeometry args={[RADIUS * 1.1, 48, 48]} />
        <meshBasicMaterial
          color="#1a3a6e"
          transparent
          opacity={0.08}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Solid dark sphere — gives the globe a body and hides back-side geometry */}
      <mesh renderOrder={1}>
        <sphereGeometry args={[RADIUS, 64, 64]} />
        <meshBasicMaterial color="#080c14" />
      </mesh>

      {/* Subtle lat/lng grid on sphere surface */}
      <mesh renderOrder={2}>
        <sphereGeometry args={[RADIUS * 1.001, 24, 12]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.04}
          depthWrite={false}
          wireframe
        />
      </mesh>

      {/* Land fill — front-side only so back continents don't bleed through */}
      {landGeo && (
        <mesh geometry={landGeo} renderOrder={3}>
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.18}
            depthWrite={false}
            side={THREE.FrontSide}
          />
        </mesh>
      )}

      {/* Country border lines */}
      {borderGeo && (
        <lineSegments geometry={borderGeo} renderOrder={4}>
          <lineBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.5}
          />
        </lineSegments>
      )}
    </group>
  );
}

export { RADIUS };
