"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { FallbackExperience } from "@/components/fallback/FallbackExperience";
import { ChapterPanels } from "@/components/ui/ChapterPanels";
import { Hud, IntroOverlay } from "@/components/ui/Hud";
import { canUseWebGL } from "@/lib/webgl";
import { ExperienceProvider } from "@/state/experience-context";

const SceneCanvas = dynamic(
  () => import("@/components/scene/SceneCanvas").then((mod) => mod.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 grid place-items-center text-xs tracking-[0.08em] text-[#9aa3ad] uppercase">
        Preparing the road…
      </div>
    ),
  },
);

function subscribe() {
  return () => {};
}

function ExperienceShell() {
  const webgl = useSyncExternalStore(subscribe, canUseWebGL, () => true);

  if (!webgl) {
    return <FallbackExperience />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07090d]">
      <div className="absolute inset-0">
        <SceneCanvas />
      </div>
      <IntroOverlay />
      <Hud />
      <ChapterPanels />
    </div>
  );
}

export function ExperienceApp() {
  return (
    <ExperienceProvider>
      <ExperienceShell />
    </ExperienceProvider>
  );
}
