"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  contests,
  philosophy,
  profile,
  techGroups,
  technologies,
  type TechGroupId,
} from "@/data/portfolio";
import {
  cardClass,
  eyebrowClass,
  ghostButtonClass,
  ledeClass,
  compactPanelClass,
  panelClass,
  tabButtonClass,
} from "@/components/ui/styles";

function PanelShell({
  eyebrow,
  title,
  onClose,
  compact = false,
  children,
}: {
  eyebrow: string;
  title: string;
  onClose: () => void;
  compact?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.aside
      className={compact ? compactPanelClass : panelClass}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className={eyebrowClass}>{eyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl tracking-[-0.03em]">{title}</h2>
        </div>
        <button type="button" className={ghostButtonClass} onClick={onClose}>
          Close
        </button>
      </header>
      <div className="grid gap-4 overflow-auto pr-1">{children}</div>
    </motion.aside>
  );
}

export function OriginPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell eyebrow={profile.location} title={profile.name} onClose={onClose} compact>
      <p className={ledeClass}>{profile.introduction}</p>
    </PanelShell>
  );
}

export function PhilosophyPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell eyebrow="How I work" title={philosophy.title} onClose={onClose}>
      <p className={ledeClass}>{philosophy.intro}</p>
      <div className="grid gap-3">
        {philosophy.principles.map((item) => (
          <article key={item.title} className={cardClass}>
            <h3 className="mt-0 mb-2">{item.title}</h3>
            <p className="m-0 leading-6 text-[#c9c2b6]">{item.detail}</p>
          </article>
        ))}
      </div>
    </PanelShell>
  );
}

export function TechnologyPanel({ onClose }: { onClose: () => void }) {
  const [group, setGroup] = useState<TechGroupId>("backend");
  const items = useMemo(
    () => technologies.filter((item) => item.group === group),
    [group],
  );

  return (
    <PanelShell eyebrow="No percentages" title="Technology Universe" onClose={onClose}>
      <p className={ledeClass}>
        Each technology is listed with the way I actually used it. There are no skill bars.
      </p>
      <div className="flex flex-wrap gap-2">
        {techGroups.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tabButtonClass(group === item.id)}
            onClick={() => setGroup(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <article key={item.name} className={cardClass}>
            <strong className="mb-1 block">{item.name}</strong>
            <p className="m-0 leading-6 text-[#c9c2b6]">{item.context}</p>
          </article>
        ))}
      </div>
    </PanelShell>
  );
}

export function ContestsPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell eyebrow="Algorithms and contests" title={contests.title} onClose={onClose}>
      <p className={ledeClass}>{contests.intro}</p>
      <ol className="m-0 grid list-none gap-3 p-0">
        {contests.highlights.map((item) => (
          <li key={`${item.period}-${item.title}`} className={cardClass}>
            <span className="text-xs tracking-[0.08em] text-[#d7c4a3] uppercase">
              {item.period}
            </span>
            <strong className="mt-1 mb-1 block">{item.title}</strong>
            <p className="m-0 leading-6 text-[#c9c2b6]">{item.detail}</p>
          </li>
        ))}
      </ol>
      <a className={ghostButtonClass} href={contests.site} target="_blank" rel="noreferrer">
        Visit aiasoft.ge
      </a>
    </PanelShell>
  );
}

export function ContactPanel({ onClose }: { onClose: () => void }) {
  return (
    <PanelShell eyebrow="Let’s talk" title="Contact" onClose={onClose}>
      <p className={ledeClass}>
        If you want to discuss a backend, infrastructure, or full-stack role, these are the direct ways to reach me.
      </p>
      <div className="flex flex-col items-start gap-2">
        <a className={ghostButtonClass} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <a className={ghostButtonClass} href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className={ghostButtonClass} href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className={ghostButtonClass} href={profile.cvPath} download>
          Download CV
        </a>
      </div>
    </PanelShell>
  );
}
