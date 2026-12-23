"use client";

import { Line } from "@react-three/drei";
import { useMemo } from "react";
import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
import { pointOnRoad, tangentOnRoad } from "@/lib/road";

export function Road() {
  const geometry = useMemo(() => {
    const samples = 240;
    const width = 1.35;
    const positions: number[] = [];
    const indices: number[] = [];
    const side = new Vector3();

    for (let i = 0; i <= samples; i += 1) {
      const t = i / samples;
      const point = pointOnRoad(t);
      const tangent = tangentOnRoad(t);
      side.set(-tangent.z, 0, tangent.x).normalize();
      const left = point.clone().addScaledVector(side, width);
      const right = point.clone().addScaledVector(side, -width);
      positions.push(left.x, 0.03, left.z, right.x, 0.03, right.z);
    }

    for (let i = 0; i < samples; i += 1) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }

    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const edgePoints = useMemo(() => {
    const samples = 240;
    const side = new Vector3();
    return Array.from({ length: samples + 1 }, (_, index) => {
      const t = index / samples;
      const point = pointOnRoad(t);
      const tangent = tangentOnRoad(t);
      side.set(-tangent.z, 0, tangent.x).normalize();
      const left = point.clone().addScaledVector(side, 1.38);
      return [left.x, 0.05, left.z] as [number, number, number];
    });
  }, []);

  return (
    <group>
      <mesh geometry={geometry} receiveShadow>
        <meshStandardMaterial color="#2b333d" roughness={0.8} metalness={0.08} />
      </mesh>
      <Line points={edgePoints} color="#d7c4a3" transparent opacity={0.35} lineWidth={1} />
    </group>
  );
}
