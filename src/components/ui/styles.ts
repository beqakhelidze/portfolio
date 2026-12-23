export const panelClass =
  "absolute top-4 right-4 z-20 flex max-h-[calc(100vh-2rem)] w-[min(34rem,calc(100vw-2rem))] flex-col rounded-[28px] border border-[#d7c4a3]/20 bg-[#0a0d12]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl max-md:top-auto max-md:right-3 max-md:bottom-[6.6rem] max-md:left-3 max-md:max-h-[58vh] max-md:w-auto";

export const compactPanelClass =
  "absolute top-4 right-4 z-20 flex h-auto w-[min(28rem,calc(100vw-2rem))] flex-col rounded-[28px] border border-[#d7c4a3]/20 bg-[#0a0d12]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl max-md:top-auto max-md:right-3 max-md:bottom-[6.6rem] max-md:left-3 max-md:w-auto";

export const ghostButtonClass =
  "rounded-full border border-[#d7c4a3]/20 bg-white/5 px-3.5 py-2 text-sm text-[#f3efe6] transition hover:-translate-y-px hover:border-[#d7c4a3]/45";

export const primaryButtonClass =
  "mt-6 w-fit rounded-full bg-[#d7c4a3] px-5 py-3 text-[#16130f] transition hover:-translate-y-px hover:bg-[#e8d5a3]";

export const tabButtonClass = (active: boolean) =>
  [
    "rounded-full border px-3 py-1.5 text-xs transition hover:-translate-y-px",
    active
      ? "border-[#d7c4a3]/45 bg-[#d7c4a3]/15 text-[#f3efe6]"
      : "border-[#d7c4a3]/20 bg-white/5 text-[#d7d1c6] hover:border-[#d7c4a3]/45",
  ].join(" ");

export const chipClass =
  "rounded-full border border-[#d7c4a3]/20 bg-white/5 px-3 py-1.5 text-sm text-[#f3efe6]";

export const cardClass =
  "rounded-2xl border border-[#d7c4a3]/15 bg-white/[0.03] p-4";

export const eyebrowClass =
  "m-0 text-[0.72rem] tracking-[0.18em] text-[#d7c4a3] uppercase";

export const ledeClass = "max-w-2xl text-[1.05rem] leading-7 text-[#d7d1c6]";
