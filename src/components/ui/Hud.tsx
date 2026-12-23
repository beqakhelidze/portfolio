"use client";

import { destinations } from "@/data/portfolio";
import { useExperience } from "@/state/experience-context";
import { eyebrowClass, ghostButtonClass, primaryButtonClass } from "./styles";

export function Hud() {
  const { started, currentId, targetId, traveling, flying, explored, goTo, soundOn, toggleSound } =
    useExperience();

  if (!started) return null;

  return (
    <>
      <header className="pointer-events-none absolute top-4 left-4 z-30 flex items-start gap-3">
        <div className="rounded-full border border-[#d7c4a3]/15 bg-[#0a0d12]/70 px-4 py-2 backdrop-blur-md">
          <p className={eyebrowClass}>Career Roadmap</p>
          <strong className="text-sm text-[#f3efe6]">Beka Khelidze</strong>
        </div>
        <button
          type="button"
          className={`${ghostButtonClass} pointer-events-auto bg-[#0a0d12]/70 backdrop-blur-md`}
          onClick={toggleSound}
        >
          {soundOn ? "Sound on" : "Sound off"}
        </button>
      </header>

      <nav
        className="absolute top-1/2 left-4 z-20 flex -translate-y-1/2 flex-col gap-2 max-md:top-auto max-md:right-3 max-md:bottom-14 max-md:left-3 max-md:translate-y-0 max-md:flex-row max-md:overflow-auto"
        aria-label="Career roadmap"
      >
        {destinations.map((destination) => {
          const isCurrent = currentId === destination.id;
          const isTarget = traveling && targetId === destination.id;
          const isExplored = explored.includes(destination.id);
          return (
            <button
              key={destination.id}
              type="button"
              className={[
                "flex items-center gap-2 rounded-full border px-3 py-2 text-left text-sm transition hover:-translate-y-px",
                isCurrent
                  ? "border-[#d7c4a3]/40 bg-[#d7c4a3]/15 text-[#f3efe6]"
                  : "border-[#d7c4a3]/15 bg-[#0a0d12]/70 text-[#f3efe6] backdrop-blur-md",
                isExplored || isCurrent || isTarget ? "opacity-100" : "opacity-60",
              ].join(" ")}
              onClick={() => goTo(destination.id)}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: destination.accent }}
              />
              <span>{destination.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      <p className="absolute bottom-4 left-1/2 z-20 m-0 -translate-x-1/2 rounded-full border border-[#d7c4a3]/15 bg-[#0a0d12]/70 px-4 py-2 text-sm text-[#9aa3ad] backdrop-blur-md">
        {traveling
          ? flying
            ? "Flying to the selected destination…"
            : "Walking to the selected destination…"
          : "Choose a stop on the road, or use the roadmap."}
      </p>
    </>
  );
}

export function IntroOverlay() {
  const { started, startJourney } = useExperience();
  if (started) return null;

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-b from-[#07090d]/20 to-[#07090d]/80 px-[7vw] py-[8vh] max-md:px-5 max-md:pt-10 max-md:pb-28">
      <p className={eyebrowClass}>Interactive career journey</p>
      <h1 className="mt-2 mb-3 font-serif text-[clamp(3rem,8vw,6.4rem)] leading-[0.92] tracking-[-0.03em] text-[#f3efe6]">
        Beka Khelidze
      </h1>
      <p className="max-w-2xl text-[1.05rem] leading-7 text-[#d7d1c6]">
        Senior Full Stack Engineer. Walk the road, stop at each chapter, and open the engineering story behind the work.
      </p>
      <button type="button" className={primaryButtonClass} onClick={startJourney}>
        Enter the road
      </button>
    </div>
  );
}
