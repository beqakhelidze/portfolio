"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { Group, MathUtils, Vector3 } from "three";
import { destinations, type DestinationId } from "@/data/portfolio";
import { experienceAudio } from "@/lib/audio";
import {
  destinationWorldPosition,
  pointOnRoad,
  tangentOnRoad,
} from "@/lib/road";
import { useExperience } from "@/state/experience-context";
import { Character, NarratorFigure } from "./Character";
import { Destinations } from "./Destinations";
import { Environment } from "./Environment";
import { Jet } from "./Jet";
import { Road } from "./Road";

function CameraRig({
  character,
  traveling,
  flying,
  currentId,
}: {
  character: React.RefObject<Group | null>;
  traveling: boolean;
  flying: boolean;
  currentId: DestinationId;
}) {
  const { camera } = useThree();
  const desired = useMemo(() => new Vector3(), []);
  const look = useMemo(() => new Vector3(), []);

  useFrame(() => {
    if (!character.current) return;
    const position = character.current.position;
    const destination = destinationWorldPosition(currentId);
    desired.set(
      position.x + 5.8,
      flying ? 7.2 : traveling ? 4.8 : 4.1,
      position.z + (flying ? 9.4 : 8.1),
    );
    if (traveling) {
      look.set(position.x, flying ? 2.4 : 1.4, position.z - 0.6);
    } else {
      look.set((position.x + destination.x) / 2, 1.5, (position.z + destination.z) / 2);
    }
    camera.position.lerp(desired, flying ? 0.06 : 0.045);
    camera.lookAt(look);
  });

  return null;
}

export function World() {
  const { currentId, targetId, traveling, flying, arrive, started, panel } = useExperience();
  const character = useRef<Group>(null);
  const narrator = useRef<Group>(null);
  const progress = useRef(destinations.find((item) => item.id === currentId)?.t ?? 0.02);
  const facing = useRef(Math.PI);
  const arrivedLock = useRef(false);
  const tripStart = useRef(0.02);
  const wasTraveling = useRef(false);

  const currentT = destinations.find((item) => item.id === currentId)?.t ?? 0.02;
  const targetT = destinations.find((item) => item.id === targetId)?.t ?? currentT;

  useFrame((_, delta) => {
    if (!character.current) return;

    if (!started) {
      const idle = pointOnRoad(0.02);
      character.current.position.set(idle.x, 0, idle.z);
      return;
    }

    if (traveling) {
      if (!wasTraveling.current) {
        tripStart.current = progress.current;
      }
      wasTraveling.current = true;
      arrivedLock.current = false;
      const direction = targetT >= progress.current ? 1 : -1;
      const speed = flying ? 0.22 : 0.085;
      progress.current += direction * delta * speed;
      const reached =
        direction > 0 ? progress.current >= targetT : progress.current <= targetT;
      if (reached) {
        progress.current = targetT;
        if (!arrivedLock.current) {
          arrivedLock.current = true;
          arrive();
        }
      }
      experienceAudio.tickFootsteps(delta, !flying);
    } else {
      experienceAudio.tickFootsteps(delta, false);
      wasTraveling.current = false;
    }

    const point = pointOnRoad(progress.current);
    const tangent = tangentOnRoad(progress.current);
    const tripLength = Math.max(0.001, Math.abs(targetT - tripStart.current));
    const flown = 1 - Math.abs(targetT - progress.current) / tripLength;
    const altitude = flying && traveling ? Math.sin(Math.min(1, Math.max(0, flown)) * Math.PI) * 4.2 : 0;
    character.current.position.set(point.x, altitude, point.z);

    const direction = targetT >= currentT ? 1 : -1;
    const lookTarget = traveling
      ? Math.atan2(tangent.x * direction, tangent.z * direction)
      : Math.atan2(
          destinationWorldPosition(currentId).x - point.x,
          destinationWorldPosition(currentId).z - point.z,
        );
    facing.current = MathUtils.lerp(facing.current, lookTarget, 0.08);
    character.current.rotation.y = facing.current;

    if (narrator.current) {
      const dest = destinationWorldPosition(targetId);
      narrator.current.position.set(dest.x + 1.6, 0, dest.z + 1.4);
    }
  });

  return (
    <>
      <Environment />
      <ambientLight intensity={0.48} />
      <hemisphereLight args={["#c5d0dc", "#1a140f", 0.7]} />
      <directionalLight
        castShadow
        position={[12, 18, 8]}
        intensity={2.1}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={60}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <Road />
      <Destinations />
      <group ref={character}>
        <group scale={1.35}>
          <Jet active={flying && traveling} />
        </group>
        <group scale={1.45} position={[0, flying && traveling ? 0.55 : 0, 0]}>
          <Character walking={traveling && !flying} flying={flying && traveling} />
        </group>
      </group>
      <group ref={narrator}>
        <NarratorFigure visible={Boolean(panel && panel !== "origin")} />
      </group>
      <CameraRig
        character={character}
        traveling={traveling}
        flying={flying}
        currentId={currentId}
      />
    </>
  );
}
