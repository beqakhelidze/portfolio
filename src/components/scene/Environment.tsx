"use client";

import { Instance, Instances, Stars } from "@react-three/drei";
import { useMemo } from "react";

export function Environment() {
  const trees = useMemo(
    () =>
      Array.from({ length: 70 }, (_, index) => {
        const z = 24 - index * 1.7;
        const side = index % 2 === 0 ? 1 : -1;
        const x = side * (8 + ((index * 17) % 9));
        const scale = 0.7 + ((index * 13) % 10) / 12;
        return { x, z, scale, key: index };
      }),
    [],
  );

  const rocks = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        key: index,
        x: ((index * 11) % 18) - 9,
        z: 18 - index * 4.1,
        scale: 0.3 + ((index * 7) % 5) / 8,
      })),
    [],
  );

  return (
    <group>
      <color attach="background" args={["#07090d"]} />
      <fog attach="fog" args={["#0b1016", 28, 88]} />
      <Stars radius={80} depth={40} count={1800} factor={3} fade speed={0.4} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -36]} receiveShadow>
        <planeGeometry args={[90, 150]} />
        <meshStandardMaterial color="#141a20" roughness={1} />
      </mesh>

      <Instances limit={trees.length} castShadow>
        <coneGeometry args={[0.7, 2.2, 6]} />
        <meshStandardMaterial color="#132018" roughness={0.9} />
        {trees.map((tree) => (
          <Instance
            key={tree.key}
            position={[tree.x, 1.1 * tree.scale, tree.z]}
            scale={tree.scale}
          />
        ))}
      </Instances>

      <Instances limit={rocks.length}>
        <dodecahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color="#1a2028" roughness={0.95} />
        {rocks.map((rock) => (
          <Instance
            key={rock.key}
            position={[rock.x, 0.15, rock.z]}
            scale={rock.scale}
          />
        ))}
      </Instances>
    </group>
  );
}
