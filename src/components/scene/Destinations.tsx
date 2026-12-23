"use client";

import { Billboard, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group, SRGBColorSpace } from "three";
import { destinations, type DestinationId } from "@/data/portfolio";
import { destinationWorldPosition } from "@/lib/road";
import { useExperience } from "@/state/experience-context";

function Pulse({ color, active }: { color: string; active: boolean }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const scale = active ? 1 + Math.sin(clock.elapsedTime * 2.2) * 0.06 : 1;
    ref.current.scale.setScalar(scale);
  });
  return (
    <group ref={ref}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[1.5, 1.72, 32]} />
        <meshBasicMaterial color={color} transparent opacity={active ? 0.7 : 0.28} />
      </mesh>
    </group>
  );
}

function CompanySign({ src, y }: { src: string; y: number }) {
  const texture = useTexture(src, (loaded) => {
    loaded.colorSpace = SRGBColorSpace;
  });

  return (
    <Billboard position={[0, y, 0]} follow>
      <mesh position={[0, 0, -0.03]}>
        <circleGeometry args={[0.92, 32]} />
        <meshBasicMaterial color="#f7f4ee" />
      </mesh>
      <mesh>
        <planeGeometry args={[1.45, 1.45]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
    </Billboard>
  );
}

function DaxiLandmark() {
  return (
    <group>
      <mesh castShadow position={[0, 1.15, 0]}>
        <boxGeometry args={[3.6, 2.3, 2.6]} />
        <meshStandardMaterial color="#f3efe6" roughness={0.62} />
      </mesh>
      <mesh castShadow position={[0, 2.45, 0]}>
        <boxGeometry args={[3.9, 0.28, 2.9]} />
        <meshStandardMaterial color="#1aa6e0" />
      </mesh>
      <mesh position={[0, 2.15, 1.45]} rotation={[0.35, 0, 0]}>
        <boxGeometry args={[3.7, 0.08, 0.9]} />
        <meshStandardMaterial color="#0d7fb3" />
      </mesh>
      <mesh position={[0, 0.85, 1.32]}>
        <planeGeometry args={[0.85, 1.5]} />
        <meshStandardMaterial color="#1b2833" />
      </mesh>
      {[-1.15, 1.15].map((x) => (
        <mesh key={x} position={[x, 1.35, 1.32]}>
          <planeGeometry args={[0.85, 0.95]} />
          <meshStandardMaterial color="#9fe0ff" emissive="#1aa6e0" emissiveIntensity={0.28} />
        </mesh>
      ))}
      <mesh castShadow position={[-1.7, 0.38, 1.55]}>
        <boxGeometry args={[0.42, 0.55, 0.28]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>
      <mesh castShadow position={[1.65, 0.32, 1.6]}>
        <boxGeometry args={[0.5, 0.42, 0.34]} />
        <meshStandardMaterial color="#c9844a" />
      </mesh>
      <mesh position={[1.15, 0.72, 1.5]}>
        <boxGeometry args={[0.55, 0.38, 0.08]} />
        <meshStandardMaterial color="#10202a" emissive="#1aa6e0" emissiveIntensity={0.35} />
      </mesh>
      <CompanySign src="/logos/daxi.jpg" y={3.55} />
    </group>
  );
}

function VrexLandmark() {
  const screens = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (screens.current) screens.current.rotation.y = clock.elapsedTime * 0.22;
  });

  return (
    <group>
      <mesh castShadow position={[0, 0.85, 0]}>
        <cylinderGeometry args={[1.9, 2.15, 1.7, 6]} />
        <meshStandardMaterial color="#163a6b" roughness={0.4} metalness={0.18} />
      </mesh>
      <mesh position={[0, 1.85, 0]}>
        <torusGeometry args={[0.72, 0.08, 12, 28]} />
        <meshStandardMaterial color="#d7e7ff" />
      </mesh>
      <mesh position={[-0.42, 1.85, 0.18]} rotation={[0.2, 0.3, 0]}>
        <torusGeometry args={[0.28, 0.07, 10, 20]} />
        <meshStandardMaterial color="#7ec8c3" emissive="#7ec8c3" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.42, 1.85, 0.18]} rotation={[0.2, -0.3, 0]}>
        <torusGeometry args={[0.28, 0.07, 10, 20]} />
        <meshStandardMaterial color="#7ec8c3" emissive="#7ec8c3" emissiveIntensity={0.35} />
      </mesh>
      <mesh castShadow position={[1.7, 0.7, 1.1]}>
        <boxGeometry args={[0.7, 1.4, 0.7]} />
        <meshStandardMaterial color="#0f2744" />
      </mesh>
      <mesh position={[1.7, 1.5, 1.1]}>
        <boxGeometry args={[0.55, 0.08, 0.55]} />
        <meshStandardMaterial color="#7ec8c3" emissive="#7ec8c3" emissiveIntensity={0.4} />
      </mesh>
      <group ref={screens} position={[0, 2.55, 0]}>
        {[-1, 0, 1].map((offset) => (
          <mesh key={offset} position={[offset * 1.15, 0.15, 1.35]}>
            <planeGeometry args={[0.95, 0.58]} />
            <meshStandardMaterial color="#b7ece8" emissive="#4aa3c7" emissiveIntensity={0.4} />
          </mesh>
        ))}
      </group>
      <CompanySign src="/logos/vrex.jpg" y={3.85} />
    </group>
  );
}

function HaxeloLandmark() {
  const beam = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!beam.current) return;
    beam.current.children.forEach((child, index) => {
      child.position.y = 1.1 + ((clock.elapsedTime * 0.8 + index * 0.35) % 2.2);
    });
  });

  return (
    <group>
      <mesh castShadow position={[0, 1.35, 0]}>
        <boxGeometry args={[3.1, 2.7, 2.4]} />
        <meshStandardMaterial color="#121820" metalness={0.28} roughness={0.42} />
      </mesh>
      <mesh position={[0, 2.85, 1.28]}>
        <planeGeometry args={[2.3, 1.15]} />
        <meshStandardMaterial color="#19c3d4" emissive="#19c3d4" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[-1.7, 1.5, 0.2]} rotation={[0, 0.4, 0]}>
        <planeGeometry args={[0.9, 1.3]} />
        <meshStandardMaterial color="#0e2a30" emissive="#19c3d4" emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[1.7, 1.5, 0.2]} rotation={[0, -0.4, 0]}>
        <planeGeometry args={[0.9, 1.3]} />
        <meshStandardMaterial color="#0e2a30" emissive="#19c3d4" emissiveIntensity={0.22} />
      </mesh>
      <mesh castShadow position={[0, 0.28, 1.7]}>
        <boxGeometry args={[1.4, 0.18, 0.7]} />
        <meshStandardMaterial color="#1b242c" />
      </mesh>
      <mesh position={[0, 0.55, 1.7]}>
        <boxGeometry args={[0.9, 0.38, 0.08]} />
        <meshStandardMaterial color="#19c3d4" emissive="#19c3d4" emissiveIntensity={0.3} />
      </mesh>
      <group ref={beam}>
        {[0, 1, 2].map((index) => (
          <mesh key={index} position={[0, 1.1, 2.15]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshBasicMaterial color="#9af0f6" />
          </mesh>
        ))}
      </group>
      <CompanySign src="/logos/haxelo.jpg" y={4.15} />
    </group>
  );
}

function ChapterLandmark({ color, kind }: { color: string; kind: DestinationId }) {
  if (kind === "contests") {
    return (
      <group>
        <mesh castShadow position={[0, 0.7, 0]}>
          <boxGeometry args={[2.6, 1.4, 1.8]} />
          <meshStandardMaterial color="#1b1712" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.55, 0.2]}>
          <boxGeometry args={[2.2, 0.9, 0.08]} />
          <meshStandardMaterial color="#102018" emissive="#7dcea0" emissiveIntensity={0.28} />
        </mesh>
        <mesh position={[0, 2.15, 0]}>
          <boxGeometry args={[1.4, 0.18, 0.18]} />
          <meshStandardMaterial color={color} />
        </mesh>
        {[-0.7, 0, 0.7].map((x, index) => (
          <mesh key={x} position={[x, 0.28 + index * 0.08, 1.15]}>
            <boxGeometry args={[0.45, 0.35 + index * 0.12, 0.45]} />
            <meshStandardMaterial color={index === 1 ? "#e8d5a3" : "#8a8175"} />
          </mesh>
        ))}
      </group>
    );
  }

  if (kind === "technology") {
    return (
      <group>
        {[0, 1, 2, 3, 4].map((index) => {
          const angle = (index / 5) * Math.PI * 2;
          return (
            <mesh key={index} position={[Math.cos(angle) * 1.4, 1.2 + (index % 2) * 0.4, Math.sin(angle) * 1.4]}>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
            </mesh>
          );
        })}
        <mesh position={[0, 1.3, 0]}>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#d7e4ee" wireframe />
        </mesh>
      </group>
    );
  }

  if (kind === "contact") {
    return (
      <group>
        <mesh castShadow position={[0, 1.3, 0]}>
          <cylinderGeometry args={[0.18, 0.28, 2.6, 10]} />
          <meshStandardMaterial color="#2a261f" />
        </mesh>
        <mesh position={[0, 2.8, 0]}>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
        </mesh>
      </group>
    );
  }

  return (
    <group>
      <mesh castShadow position={[0, 0.9, 0]}>
        <cylinderGeometry args={[1.7, 1.9, 1.8, 8]} />
        <meshStandardMaterial color="#241f1a" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2, 0]}>
        <coneGeometry args={[2.1, 1.1, 8]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
    </group>
  );
}

function OriginLandmark() {
  return (
    <group>
      <mesh position={[0, 0.9, 0]}>
        <torusGeometry args={[1.1, 0.05, 10, 32]} />
        <meshStandardMaterial color="#d7c4a3" emissive="#d7c4a3" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

export function Destinations() {
  const { currentId, goTo, started } = useExperience();

  return (
    <group>
      {destinations.map((destination) => {
        const position = destinationWorldPosition(destination.id);
        const active = currentId === destination.id;
        const isCompany =
          destination.id === "daxi" || destination.id === "vrex" || destination.id === "haxelo";

        return (
          <group
            key={destination.id}
            position={[position.x, 0, position.z]}
            onClick={(event) => {
              event.stopPropagation();
              if (started) goTo(destination.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = started ? "pointer" : "default";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "default";
            }}
          >
            <Pulse color={destination.accent} active={active} />
            {destination.id === "origin" && <OriginLandmark />}
            {destination.id === "daxi" && <DaxiLandmark />}
            {destination.id === "vrex" && <VrexLandmark />}
            {destination.id === "haxelo" && <HaxeloLandmark />}
            {["philosophy", "technology", "contests", "contact"].includes(destination.id) && (
              <ChapterLandmark color={destination.accent} kind={destination.id} />
            )}
            {isCompany && (
              <pointLight
                position={[0, 4.2, 0]}
                color={destination.accent}
                intensity={active ? 8 : 3.2}
                distance={12}
              />
            )}
            {!isCompany && (
              <pointLight
                position={[0, 3.2, 0]}
                color={destination.accent}
                intensity={active ? 8 : 3.2}
                distance={12}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}
