/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { AttributeScore } from "../types";

interface MindChartProps {
  scores: AttributeScore[];
  accentColor: string;
}

export const MindChart: React.FC<MindChartProps> = ({ scores, accentColor }) => {
  return (
    <div className="space-y-6" id="mind-attributes-panel">
      {scores.map((item, index) => {
        return (
          <div key={item.name} className="relative group">
            {/* Header info */}
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm font-sans tracking-[0.1em] text-stone-300 group-hover:text-white transition-colors duration-300">
                {item.name}
              </span>
              <div className="flex items-baseline space-x-1">
                <span 
                  className="font-serif text-xl font-medium"
                  style={{ color: accentColor }}
                >
                  {item.score}
                </span>
                <span className="text-xs text-stone-500 font-mono">%</span>
              </div>
            </div>

            {/* Premium Gold Progress Bar */}
            <div className="h-1.5 w-full bg-stone-900 rounded-full overflow-hidden border border-stone-800/60 relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                className="h-full rounded-full relative"
                style={{
                  background: `linear-gradient(90deg, #1C1A14 0%, ${accentColor} 50%, #FFF5E0 100%)`,
                }}
              >
                {/* Glowing light bead at the edge */}
                <span 
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full blur-[2px] opacity-80"
                  style={{ backgroundColor: accentColor }}
                />
              </motion.div>
            </div>

            {/* Subtitle / Description */}
            <p className="text-xs text-stone-500 font-mono mt-1.5 leading-relaxed tracking-wide">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};
