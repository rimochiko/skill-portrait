/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CounterSpellCardProps {
  trigger: string;
  spell: string;
  accentColor: string;
}

export const CounterSpellCard: React.FC<CounterSpellCardProps> = ({
  trigger,
  spell,
  accentColor,
}) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(spell);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Failed to copy spell:", err);
    }
  };

  return (
    <div
      onClick={copyToClipboard}
      className="relative group p-5 rounded-xs border cursor-pointer select-none transition-all duration-500 overflow-hidden"
      style={{
        backgroundColor: "#0d0e11",
        borderColor: copied ? accentColor : "#242017",
        boxShadow: copied
          ? `0 10px 30px rgba(0,0,0,0.8), inset 0 0 15px ${accentColor}33, 0 0 15px ${accentColor}22`
          : "0 10px 25px rgba(0,0,0,0.6), inset 0 0 0px transparent",
      }}
      id={`spell-${trigger.replace(/\s+/g, "-")}`}
    >
      {/* Background Gold Veins or Runes */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-3 group-hover:opacity-6 transition-opacity duration-700"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, ${accentColor} 0%, transparent 80%)`,
        }}
      />

      {/* Decorative Gold Side Strip */}
      <div 
        className="absolute top-0 bottom-0 left-0 w-1 transition-all duration-500"
        style={{
          backgroundColor: copied ? accentColor : `${accentColor}44`,
          boxShadow: copied ? `0 0 8px ${accentColor}` : "none",
        }}
      />

      {/* Card Header (The Trigger Condition) */}
      <div className="flex justify-between items-center mb-2.5">
        <span 
          className="text-xs font-mono tracking-widest uppercase transition-colors duration-500"
          style={{ color: copied ? "#ffffff" : accentColor }}
        >
          {trigger}
        </span>
        
        {/* Magic Icon indicator */}
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-stone-900 border border-stone-800 text-stone-400 group-hover:text-white transition-colors">
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 group-hover:scale-110 transition-transform text-amber-500/80" />
          )}
        </div>
      </div>

      {/* The Spell Body (Parchment typography) */}
      <p 
        className="text-stone-300 font-serif text-sm leading-relaxed tracking-wide italic transition-colors duration-500 pr-4"
        style={{
          color: copied ? "#ffffff" : "#D1D5DB",
        }}
      >
        “ {spell} ”
      </p>

      {/* Click to Invoke Guide Footer */}
      <div className="mt-3 flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Copy className="w-3 h-3 text-stone-500" />
        <span className="text-xs text-stone-500 font-mono tracking-wide">
          {copied ? "咒语已吟唱 (已复制到剪贴板)" : "点击吟唱此反制咒语并复制"}
        </span>
      </div>

      {/* Activation Ripple Light Effect */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 blur-2xl pointer-events-none"
            style={{ left: "20%", top: "20%" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
