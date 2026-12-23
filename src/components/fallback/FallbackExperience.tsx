"use client";

import { useEffect } from "react";
import { destinations } from "@/data/portfolio";
import { useExperience } from "@/state/experience-context";
import { ChapterPanels } from "@/components/ui/ChapterPanels";
import { Hud, IntroOverlay } from "@/components/ui/Hud";
import { ghostButtonClass, ledeClass } from "@/components/ui/styles";

export function FallbackExperience() {
  const { started, startJourney, goTo, traveling, arrive } = useExperience();

  useEffect(() => {
    if (traveling) arrive();
  }, [traveling, arrive]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07090d] px-5 pt-28 pb-8">
      <IntroOverlay />
      <Hud />
      {started && (
        <div className="mx-auto max-w-3xl">
          <p className={ledeClass}>
            This device is using the editorial version of the journey. The same destinations and stories are available without the 3D scene.
          </p>
          <div className="mt-5 grid gap-2">
            {destinations.map((destination) => (
              <button
                key={destination.id}
                type="button"
                className={`${ghostButtonClass} w-full rounded-2xl text-left`}
                onClick={() => goTo(destination.id)}
              >
                {destination.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {!started && (
        <button type="button" className="sr-only" onClick={startJourney}>
          Start
        </button>
      )}
      <ChapterPanels />
    </div>
  );
}
