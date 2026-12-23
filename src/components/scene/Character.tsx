"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, MathUtils } from "three";

interface CharacterProps {
  walking: boolean;
  flying?: boolean;
}

export function Character({ walking, flying = false }: CharacterProps) {
  const root = useRef<Group>(null);
  const leftArm = useRef<Group>(null);
  const rightArm = useRef<Group>(null);
  const leftLeg = useRef<Group>(null);
  const rightLeg = useRef<Group>(null);
  const torso = useRef<Group>(null);

  const materials = useMemo(
    () => ({
      coat: "#3d4a5c",
      skin: "#cbb39a",
      accent: "#d7c4a3",
      shoe: "#0e1218",
    }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const swing = walking && !flying ? Math.sin(t * 8.2) : Math.sin(t * 1.4) * 0.08;
    const bounce = flying
      ? Math.sin(t * 6) * 0.02
      : walking
        ? Math.abs(Math.sin(t * 8.2)) * 0.045
        : Math.sin(t * 1.6) * 0.012;

    if (torso.current) {
      torso.current.position.y = 0.92 + bounce;
      torso.current.rotation.z = walking && !flying ? Math.sin(t * 8.2) * 0.04 : 0;
    }
    if (leftArm.current) leftArm.current.rotation.x = flying ? -0.9 : swing * 0.7;
    if (rightArm.current) rightArm.current.rotation.x = flying ? -0.9 : -swing * 0.7;
    if (leftLeg.current) leftLeg.current.rotation.x = flying ? 0.35 : -swing * 0.75;
    if (rightLeg.current) rightLeg.current.rotation.x = flying ? 0.35 : swing * 0.75;
  });

  return (
    <group ref={root}>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[0.38, 20]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.28} />
      </mesh>

      <group ref={torso} position={[0, 0.92, 0]}>
        <mesh castShadow position={[0, 0.18, 0]}>
          <capsuleGeometry args={[0.18, 0.38, 6, 12]} />
          <meshStandardMaterial color={materials.coat} roughness={0.55} />
        </mesh>
        <mesh castShadow position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.145, 16, 16]} />
          <meshStandardMaterial color={materials.skin} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.6, 0.02]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#1a1612" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.22, 0.16]}>
          <boxGeometry args={[0.16, 0.04, 0.04]} />
          <meshStandardMaterial color={materials.accent} />
        </mesh>

        <group ref={leftArm} position={[-0.24, 0.32, 0]}>
          <mesh castShadow position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.05, 0.26, 4, 8]} />
            <meshStandardMaterial color={materials.coat} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.24, 0.32, 0]}>
          <mesh castShadow position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.05, 0.26, 4, 8]} />
            <meshStandardMaterial color={materials.coat} />
          </mesh>
        </group>
      </group>

      <group ref={leftLeg} position={[-0.09, 0.58, 0]}>
        <mesh castShadow position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.055, 0.34, 4, 8]} />
          <meshStandardMaterial color="#151b24" />
        </mesh>
        <mesh position={[0, -0.48, 0.04]}>
          <boxGeometry args={[0.1, 0.06, 0.18]} />
          <meshStandardMaterial color={materials.shoe} />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.09, 0.58, 0]}>
        <mesh castShadow position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.055, 0.34, 4, 8]} />
          <meshStandardMaterial color="#151b24" />
        </mesh>
        <mesh position={[0, -0.48, 0.04]}>
          <boxGeometry args={[0.1, 0.06, 0.18]} />
          <meshStandardMaterial color={materials.shoe} />
        </mesh>
      </group>
    </group>
  );
}

export function NarratorFigure({ visible }: { visible: boolean }) {
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const target = visible ? 1 : 0;
    group.current.scale.setScalar(MathUtils.lerp(group.current.scale.x, target, 0.08));
    group.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.03;
    group.current.visible = group.current.scale.x > 0.05;
  });

  return (
    <group ref={group} scale={0}>
      <mesh castShadow position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.16, 0.42, 6, 12]} />
        <meshStandardMaterial color="#2a241c" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial color="#d2b79a" />
      </mesh>
      <mesh position={[0, 1.18, 0.12]}>
        <boxGeometry args={[0.22, 0.03, 0.03]} />
        <meshStandardMaterial color="#e8d5a3" emissive="#e8d5a3" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}
