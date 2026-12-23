"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { World } from "./World";

export function SceneCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [6, 5, 28], fov: 42, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <World />
      </Suspense>
    </Canvas>
  );
}
