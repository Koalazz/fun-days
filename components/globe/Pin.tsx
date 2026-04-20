"use client";

import { useRef, useMemo, useState } from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { latLngToVector3 } from "@/lib/geo";

interface PinProps {
  lat: number;
  lng: number;
  label: string;
  sublabel?: string;
  href?: string;
  color?: string;
  radius: number;
}

const DEFAULT_COLOR = "#c1440e";

export default function Pin({ lat, lng, label, sublabel, href, color = DEFAULT_COLOR, radius }: PinProps) {
  const ringRef = useRef<THREE.Mesh>(null!);
  const router = useRouter();
  const [labelVisible, setLabelVisible] = useState(true);

  const { position, quaternion } = useMemo(() => {
    const pos = latLngToVector3(lat, lng, radius);
    const normal = pos.clone().normalize();
    const quat = new THREE.Quaternion();
    quat.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    return { position: pos, quaternion: quat };
  }, [lat, lng, radius]);

  useFrame(({ clock, camera }) => {
    if (ringRef.current) {
      const t = clock.getElapsedTime() * 2;
      ringRef.current.scale.setScalar(1 + 0.5 * Math.abs(Math.sin(t)));
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.7 * (1 - Math.abs(Math.sin(t)));
    }
    // Show label only when pin is on the front hemisphere facing the camera
    const dot = position.dot(camera.position);
    setLabelVisible(dot > 0);
  });

  const handleClick = () => {
    if (href) router.push(href);
  };

  const handlePointerOver = () => {
    if (href) document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "default";
  };

  return (
    <group
      position={position}
      quaternion={quaternion}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Stem */}
      <mesh position={[0, 0.016, 0]} renderOrder={5}>
        <cylinderGeometry args={[0.0018, 0.0018, 0.032, 6]} />
        <meshBasicMaterial color={color} depthWrite={false} />
      </mesh>

      {/* Head dot */}
      <mesh position={[0, 0.034, 0]} renderOrder={5}>
        <sphereGeometry args={[0.007, 12, 12]} />
        <meshBasicMaterial color={color} depthWrite={false} />
      </mesh>

      {/* Pulse ring */}
      <mesh
        ref={ringRef}
        position={[0, 0.001, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        renderOrder={5}
      >
        <ringGeometry args={[0.009, 0.014, 24]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.6}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Label — occluded by the globe sphere so it hides on the back side */}
      <Html
        position={[0.02, 0.042, 0]}
        center={false}
        distanceFactor={1.5}
        style={{ display: labelVisible ? "block" : "none" }}
      >
        <div
          onClick={handleClick}
          style={{
            background: "rgba(8, 12, 20, 0.9)",
            border: `1px solid ${color}99`,
            borderRadius: "4px",
            padding: "3px 8px",
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            cursor: href ? "pointer" : "default",
          }}
        >
          <div style={{ fontSize: "10px", color: color, letterSpacing: "0.05em", fontWeight: 600 }}>
            {label}
          </div>
          {sublabel && (
            <div style={{ fontSize: "8px", color: "#fef08a", letterSpacing: "0.06em", marginTop: "1px", opacity: 0.85 }}>
              {sublabel}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
