"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FishProps {
  position?: [number, number, number];
  color?: string;
  speed?: number;
  offset?: number;
}

function Fish({ position = [0, 0, 0], color = "#ff7a54", speed = 1.2, offset = 0 }: FishProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime * speed + offset;

    groupRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.16;
    groupRef.current.rotation.y = Math.sin(t * 0.8) * 0.35;
    groupRef.current.rotation.z = Math.sin(t * 0.6) * 0.1;
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh castShadow receiveShadow rotation={[0, Math.PI / 2, 0]}>
        <capsuleGeometry args={[0.42, 0.7, 6, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
      </mesh>
      <mesh castShadow receiveShadow position={[-0.72, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <coneGeometry args={[0.16, 0.38, 10]} />
        <meshStandardMaterial color="#ffd8aa" roughness={0.4} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.35, 0.12, 0.16]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial color="#111111" emissive="#111111" emissiveIntensity={0.4} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.42, 0.02, 0.0]} rotation={[0.15, 0.0, 0.0]}>
        <boxGeometry args={[0.12, 0.05, 0.03]} />
        <meshStandardMaterial color="#fff7e7" roughness={0.5} />
      </mesh>
    </group>
  );
}

export default function Fishes() {
  return (
    <group>
      <Fish position={[-1.4, 0.25, 0.8]} color="#ff8f5b" speed={1.1} offset={0.4} />
      <Fish position={[0.8, 0.4, -1.2]} color="#4ec3ff" speed={1.3} offset={1.2} />
      <Fish position={[1.6, 0.2, 1.2]} color="#7dffb5" speed={1.0} offset={2.0} />
      <Fish position={[-0.3, 0.3, 1.8]} color="#ffd166" speed={0.95} offset={2.8} />
    </group>
  );
}
