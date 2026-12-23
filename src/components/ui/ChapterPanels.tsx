"use client";

import {
  ContactPanel,
  ContestsPanel,
  OriginPanel,
  PhilosophyPanel,
  TechnologyPanel,
} from "@/components/story/ChapterPanel";
import { StoryPanel } from "@/components/story/StoryPanel";
import { useExperience } from "@/state/experience-context";

export function ChapterPanels() {
  const { panel, closePanel } = useExperience();

  if (!panel) return null;
  if (panel === "daxi" || panel === "vrex" || panel === "haxelo") {
    return <StoryPanel companyId={panel} onClose={closePanel} />;
  }
  if (panel === "origin") return <OriginPanel onClose={closePanel} />;
  if (panel === "philosophy") return <PhilosophyPanel onClose={closePanel} />;
  if (panel === "technology") return <TechnologyPanel onClose={closePanel} />;
  if (panel === "contests") return <ContestsPanel onClose={closePanel} />;
  return <ContactPanel onClose={closePanel} />;
}
