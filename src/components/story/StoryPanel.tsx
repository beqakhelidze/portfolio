"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { getCompany, type CompanyId } from "@/data/portfolio";
import {
  cardClass,
  chipClass,
  eyebrowClass,
  ghostButtonClass,
  ledeClass,
  panelClass,
  tabButtonClass,
} from "@/components/ui/styles";
import { AchievementViz } from "./Visualizations";
import { NarrationPlayer } from "./NarrationPlayer";

const tabs = ["Introduction", "Timeline", "Engineering", "Technologies", "Growth"] as const;

export function StoryPanel({
  companyId,
  onClose,
}: {
  companyId: CompanyId;
  onClose: () => void;
}) {
  const company = getCompany(companyId);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Introduction");

  if (!company) return null;

  return (
    <AnimatePresence>
      <motion.aside
        className={panelClass}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 24 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Image
              src={company.logo}
              alt={`${company.name} logo`}
              width={56}
              height={56}
              className="h-14 w-14 rounded-2xl border border-[#d7c4a3]/20 bg-white object-contain p-1"
            />
            <div>
              <p className={eyebrowClass}>{company.industry}</p>
              <h2 className="mt-1 mb-2 font-serif text-3xl tracking-[-0.03em]">{company.name}</h2>
              <p className="text-[#9aa3ad]">
                {company.role} · {company.period}
              </p>
            </div>
          </div>
          <button type="button" className={ghostButtonClass} onClick={onClose}>
            Close
          </button>
        </header>

        <div className="my-4 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              className={tabButtonClass(tab === item)}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="overflow-auto pr-1">
          {tab === "Introduction" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className={ledeClass}>{company.introduction}</p>
              <NarrationPlayer src={company.narrationSrc} title={`${company.name} introduction`} />
            </motion.div>
          )}

          {tab === "Timeline" && (
            <ol className="m-0 grid list-none gap-4 p-0">
              {company.timeline.map((item, index) => (
                <motion.li
                  key={item.title}
                  className="rounded-2xl border border-[#d7c4a3]/15 bg-white/[0.03] px-4 py-3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <span className="text-xs tracking-[0.08em] text-[#d7c4a3] uppercase">
                    {item.period}
                  </span>
                  <strong className="mt-1 mb-1 block">{item.title}</strong>
                  <p className="m-0 leading-6 text-[#c9c2b6]">{item.detail}</p>
                </motion.li>
              ))}
            </ol>
          )}

          {tab === "Engineering" && (
            <div className="grid gap-4">
              {company.achievements.map((achievement) => (
                <article key={achievement.id} className={cardClass}>
                  <h3 className="mt-0 mb-2">{achievement.title}</h3>
                  <p className="m-0 leading-6 text-[#c9c2b6]">{achievement.summary}</p>
                  <AchievementViz achievement={achievement} />
                </article>
              ))}
            </div>
          )}

          {tab === "Technologies" && (
            <div className="flex flex-wrap gap-2">
              {company.technologies.map((tech) => (
                <span key={tech} className={chipClass}>
                  {tech}
                </span>
              ))}
            </div>
          )}

          {tab === "Growth" && <p className={ledeClass}>{company.growth}</p>}
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
