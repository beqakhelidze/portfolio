"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  destinations,
  type CompanyId,
  type DestinationId,
} from "@/data/portfolio";
import { experienceAudio } from "@/lib/audio";
import { isLongTrip } from "@/lib/road";

export type PanelId = CompanyId | "philosophy" | "technology" | "contests" | "contact" | "origin";

interface ExperienceContextValue {
  started: boolean;
  soundOn: boolean;
  currentId: DestinationId;
  targetId: DestinationId;
  traveling: boolean;
  flying: boolean;
  explored: DestinationId[];
  panel: PanelId | null;
  startJourney: () => void;
  toggleSound: () => void;
  goTo: (id: DestinationId) => void;
  arrive: () => void;
  closePanel: () => void;
  openPanel: (id: PanelId) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [started, setStarted] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [currentId, setCurrentId] = useState<DestinationId>("origin");
  const [targetId, setTargetId] = useState<DestinationId>("origin");
  const [traveling, setTraveling] = useState(false);
  const [flying, setFlying] = useState(false);
  const [explored, setExplored] = useState<DestinationId[]>(["origin"]);
  const [panel, setPanel] = useState<PanelId | null>(null);

  const startJourney = useCallback(() => {
    setStarted(true);
    setPanel("origin");
    experienceAudio.play("open");
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((value) => {
      const next = !value;
      experienceAudio.setEnabled(next);
      return next;
    });
  }, []);

  const goTo = useCallback(
    (id: DestinationId) => {
      if (!started) setStarted(true);
      if (id === currentId && !traveling) {
        setPanel(id);
        experienceAudio.play("open");
        return;
      }
      const longTrip = isLongTrip(currentId, id);
      experienceAudio.play(longTrip ? "fly" : "click");
      setPanel(null);
      setTargetId(id);
      setFlying(longTrip);
      setTraveling(true);
    },
    [currentId, started, traveling],
  );

  const arrive = useCallback(() => {
    setTraveling(false);
    setFlying(false);
    setCurrentId(targetId);
    setExplored((items) => (items.includes(targetId) ? items : [...items, targetId]));
    setPanel(targetId);
    experienceAudio.play("arrive");
  }, [targetId]);

  const closePanel = useCallback(() => {
    setPanel(null);
  }, []);

  const openPanel = useCallback((id: PanelId) => {
    setPanel(id);
    experienceAudio.play("open");
  }, []);

  const value = useMemo(
    () => ({
      started,
      soundOn,
      currentId,
      targetId,
      traveling,
      flying,
      explored,
      panel,
      startJourney,
      toggleSound,
      goTo,
      arrive,
      closePanel,
      openPanel,
    }),
    [
      started,
      soundOn,
      currentId,
      targetId,
      traveling,
      flying,
      explored,
      panel,
      startJourney,
      toggleSound,
      goTo,
      arrive,
      closePanel,
      openPanel,
    ],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return context;
}

export function destinationById(id: DestinationId) {
  return destinations.find((item) => item.id === id)!;
}
