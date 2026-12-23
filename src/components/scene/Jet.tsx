"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";

export function Jet({ active }: { active: boolean }) {
  const group = useRef<Group>(null);
  const flame = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = active ? 1 : 0;
    group.current.scale.setScalar(group.current.scale.x + (target - group.current.scale.x) * 0.12);
    group.current.visible = group.current.scale.x > 0.05;
    if (flame.current) {
      flame.current.scale.z = 0.8 + Math.sin(clock.elapsedTime * 18) * 0.25;
    }
  });

  return (
    <group ref={group} scale={0} position={[0, 0.15, 0]}>
      <mesh castShadow rotation={[Math.PI / 2, 0, 0]} position={[0, 0.28, 0]}>
        <capsuleGeometry args={[0.16, 1.15, 6, 12]} />
        <meshStandardMaterial color="#d7c4a3" metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh castShadow position={[0, 0.28, 0.15]}>
        <boxGeometry args={[1.7, 0.05, 0.38]} />
        <meshStandardMaterial color="#9eb7c9" metalness={0.25} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 0.42, -0.62]}>
        <boxGeometry args={[0.08, 0.32, 0.28]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[0, 0.4, 0.18]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshStandardMaterial color="#7ec8c3" emissive="#7ec8c3" emissiveIntensity={0.35} />
      </mesh>
      <group ref={flame} position={[0, 0.28, -0.95]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.08, 0.38, 10]} />
          <meshBasicMaterial color="#e8d5a3" transparent opacity={0.85} />
        </mesh>
      </group>
    </group>
  );
}
