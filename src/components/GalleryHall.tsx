/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { MASTERS_DATA } from "../data";
import { GildedFrame } from "./GildedFrame";
import { Landmark, Circle } from "lucide-react";

interface GalleryHallProps {
  onSelectMaster: (id: string) => void;
}

export const GalleryHall: React.FC<GalleryHallProps> = ({ onSelectMaster }) => {
  const [activeUseCase, setActiveUseCase] = useState("all");
  const useCaseFilters = useMemo(() => {
    const counts = new Map<string, { id: string; label: string; count: number }>();

    for (const master of MASTERS_DATA) {
      const current = counts.get(master.useCase.id);
      if (current) {
        current.count += 1;
      } else {
        counts.set(master.useCase.id, {
          ...master.useCase,
          count: 1,
        });
      }
    }

    return [
      { id: "all", label: "全部", count: MASTERS_DATA.length },
      ...Array.from(counts.values()).sort((a, b) =>
        a.label.localeCompare(b.label, "zh-Hans-CN"),
      ),
    ];
  }, []);
  const visibleMasters =
    activeUseCase === "all"
      ? MASTERS_DATA
      : MASTERS_DATA.filter((master) => master.useCase.id === activeUseCase);

  return (
    <div className="gallery-hall relative min-h-screen bg-[#08090a] text-stone-100 overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8">
      {/* Background Ambient Luxury Light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#1d160e] to-transparent opacity-40 blur-[150px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-[#151a1e] to-transparent opacity-30 blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto z-10 flex flex-col justify-between min-h-[85vh]">
        {/* Gallery Museum Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2 text-[#C5A880] mb-2">
            <Landmark className="w-5 h-5 opacity-80" />
            <span className="font-mono text-xs tracking-[0.4em] uppercase">Skill Portrait Gallery</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white mb-6">
            Skill 画像馆
          </h1>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C5A880] to-transparent mx-auto" />

          <p className="font-serif text-stone-400 text-sm  leading-relaxed max-w-2xl mx-auto font-light">
            陈列着各种 Skill 人格形态的珍贵数字卷宗。凝视画像，翻阅协作宪法，寻得属于你的共生之道。
          </p>
        </div>

        <div className="sticky top-0 z-30 -mx-4 mb-14 border-y border-stone-900/80 bg-[#08090a]/92 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
          {useCaseFilters.map((filter) => {
            const isActive = activeUseCase === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveUseCase(filter.id)}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-mono tracking-wider transition-all duration-300"
                style={{
                  borderColor: isActive ? "#C5A880" : "#1c1917",
                  backgroundColor: isActive ? "rgba(197, 168, 128, 0.12)" : "rgba(12, 13, 15, 0.72)",
                  color: isActive ? "#f5f5f4" : "#78716c",
                }}
              >
                <span>{filter.label}</span>
                <span
                  className="rounded-full px-1.5 py-0.5 text-[10px]"
                  style={{
                    backgroundColor: isActive ? "rgba(197, 168, 128, 0.22)" : "#1c1917",
                    color: isActive ? "#E5C494" : "#57534e",
                  }}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
          </div>
        </div>

        {/* Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto w-full mb-16">
          {visibleMasters.map((master, idx) => {
            return (
              <motion.div
                key={master.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="w-full flex justify-center"
              >
                <div className="w-full max-w-[320px]">
                  <GildedFrame
                    name={master.basic.name}
                    subtitle={master.basic.subtitle}
                    imageSeed={master.imageSeed}
                    portraitImage={master.portraitImage}
                    accentColor={master.accentColor}
                    mbti={master.basic.mbti}
                    onClick={() => onSelectMaster(master.id)}
                  />
                  {/* Prompt to Enter details under the frame */}
                  <div className="text-center mt-4">
                    <button
                      onClick={() => onSelectMaster(master.id)}
                      className="inline-flex items-center space-x-1.5 text-sm font-serif font-semibold tracking-wider transition-all duration-300 py-2 px-4 border border-stone-900 rounded-xs hover:border-[#C5A880] group"
                      style={{ color: master.accentColor }}
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-300">
                        查看完整档案
                      </span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Gallery Footer Decorative Badge */}
        <div className="mt-auto border-t border-stone-900 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-stone-600 font-mono uppercase tracking-widest space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <Circle className="w-2 h-2 text-[#C5A880] fill-[#C5A880] animate-pulse" />
            <span>SKILL PORTRAIT ARCHIVE</span>
          </div>
          <div>© 2026 SOVEREIGN ART GROUP. ALL RIGHTS CONTEXT-BOUND.</div>
        </div>
      </div>
    </div>
  );
};
