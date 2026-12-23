"use client";

import { useEffect, useRef, useState } from "react";
import { cardClass, eyebrowClass, ghostButtonClass } from "@/components/ui/styles";

export function NarrationPlayer({ src, title }: { src: string; title: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };
    const onEnded = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("loadedmetadata", onTime);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("loadedmetadata", onTime);
    };
  }, [src]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    await audio.play();
    setPlaying(true);
  };

  const replay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    await audio.play();
    setPlaying(true);
  };

  const ratio = duration > 0 ? progress / duration : 0;

  return (
    <div className={`${cardClass} mt-5`}>
      <audio ref={audioRef} src={src} preload="metadata" />
      <div className="mb-3 flex flex-col gap-1">
        <span className={eyebrowClass}>Listen</span>
        <strong>{title}</strong>
      </div>
      <div className="flex gap-2">
        <button type="button" className={ghostButtonClass} onClick={() => void toggle()}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className={ghostButtonClass} onClick={() => void replay()}>
          Replay
        </button>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
        <span
          className="block h-full origin-left rounded-full bg-[#d7c4a3]"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
    </div>
  );
}
