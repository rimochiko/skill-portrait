/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Award, Compass } from "lucide-react";

interface GildedFrameProps {
  name: string;
  subtitle: string;
  imageSeed: string;
  portraitImage?: string;
  accentColor: string;
  mbti: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const GildedFrame: React.FC<GildedFrameProps> = ({
  name,
  subtitle,
  imageSeed,
  portraitImage,
  accentColor,
  mbti,
  onClick,
  hoverable = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const portraitUrl =
    portraitImage ?? `https://picsum.photos/seed/dossier-${imageSeed}/600/800`;

  return (
    <div
      className={`relative flex flex-col items-center ${
        onClick ? "cursor-pointer" : ""
      }`}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`frame-${imageSeed}`}
    >
      {/* 3:4 Golden Ratio Picture Frame */}
      <div
        className="relative w-full aspect-[3/4] bg-[#0c0d0f] rounded-xs shadow-2xl overflow-hidden transition-all duration-700"
        style={{
          border: `12px solid #141619`,
          outline: `2px solid #2d2618`,
          boxShadow: isHovered && hoverable
            ? `0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 40px ${accentColor}33`
            : "0 25px 50px -12px rgba(0, 0, 0, 0.9)",
          transform: isHovered && hoverable ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
        }}
      >
        {/* Decorative Inner Gilded Bevel */}
        <div 
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            border: `3px solid ${accentColor}aa`,
            margin: "2px",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)",
          }}
        />

        {/* Baroque Golden Corner Brackets */}
        <svg className="absolute top-2 left-2 w-8 h-8 text-[#C5A880] z-20 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12V4h8" />
          <circle cx="4" cy="4" r="1.5" fill="currentColor" />
        </svg>
        <svg className="absolute top-2 right-2 w-8 h-8 text-[#C5A880] z-20 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: "rotate(90deg)" }}>
          <path d="M4 12V4h8" />
          <circle cx="4" cy="4" r="1.5" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-2 left-2 w-8 h-8 text-[#C5A880] z-20 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: "rotate(270deg)" }}>
          <path d="M4 12V4h8" />
          <circle cx="4" cy="4" r="1.5" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-2 right-2 w-8 h-8 text-[#C5A880] z-20 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: "rotate(180deg)" }}>
          <path d="M4 12V4h8" />
          <circle cx="4" cy="4" r="1.5" fill="currentColor" />
        </svg>

        {/* Shimmer Light Effect across the frame */}
        <AnimatePresence>
          {isHovered && hoverable && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 z-25 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Main Master Portrait Image with Oil Painting CSS filter */}
        <img
          src={portraitUrl}
          alt={name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none transition-all duration-1000"
          style={{
            filter: isHovered && hoverable
              ? "sepia(0.55) contrast(1.25) brightness(0.85) saturate(0.9)"
              : "sepia(0.7) contrast(1.15) brightness(0.7) saturate(0.75)",
          }}
        />

        {/* Vintage Dark Vignette overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-15"
          style={{
            background: "radial-gradient(circle, transparent 35%, rgba(10,11,13,0.92) 100%)",
          }}
        />

        {/* Classical Gilded Linen texture overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-18 opacity-15 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h80v80H0z' fill='none'/%3E%3Cpath d='M0 0h2v80H0zm4 0h2v80H4zm4 0h2v80H8zm4 0h2v80H12zm4 0h2v80H16zm4 0h2v80H20zm4 0h2v80H24zm4 0h2v80H28zm4 0h2v80H32zm4 0h2v80H36zm4 0h2v80H40zm4 0h2v80H44zm4 0h2v80H48zm4 0h2v80H52zm4 0h2v80H56zm4 0h2v80H60zm4 0h2v80H64zm4 0h2v80H68zm4 0h2v80H72zm4 0h2v80H76z' fill='%23C5A880' fill-opacity='.1'/%3E%3Cpath d='M0 0v2h80V0zm0 4v2h80V4zm0 4v2h80V8zm0 4v2h80V12zm0 4v2h80V16zm0 20v2h80V20zm0 4v2h80V24zm0 4v2h80V28zm0 4v2h80V32zm0 4v2h80V36zm0 4v2h80V40zm0 4v2h80V44zm0 4v2h80V48zm0 4v2h80V52zm0 4v2h80V56zm0 4v2h80V60zm0 4v2h80V64zm0 4v2h80V68zm0 4v2h80V72zm0 4v2h80V76z' fill='%23C5A880' fill-opacity='.1'/%3E%3C/svg%3E")`,
          }}
        />

        {/* MBTI Wax Seal Tag (Top Right) */}
        <div 
          className="absolute top-4 right-4 z-20 px-2.5 py-1 text-xs font-mono tracking-widest rounded-xs border shadow-lg uppercase transition-all duration-500"
          style={{
            backgroundColor: "#16181b",
            borderColor: `${accentColor}77`,
            color: accentColor,
            textShadow: `0 0 4px ${accentColor}44`,
          }}
        >
          {mbti}
        </div>
      </div>

      {/* Engraved Metallic Plaque at the bottom */}
      <div 
        className="mt-6 px-6 py-2 w-11/12 rounded-sm relative border text-center overflow-hidden shadow-xl"
        style={{
          background: "linear-gradient(135deg, #1c1f24 0%, #0e1012 100%)",
          borderColor: isHovered && hoverable ? accentColor : "#2d2618",
          boxShadow: isHovered && hoverable 
            ? `inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 16px rgba(0,0,0,0.5), 0 0 10px ${accentColor}22`
            : "inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 16px rgba(0,0,0,0.6)",
        }}
      >
        {/* Subtle screw details on the sides */}
        <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-stone-700 border border-stone-800" />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-stone-700 border border-stone-800" />
        
        <h3 
          className="font-sans text-sm font-semibold tracking-[0.2em] text-stone-200 transition-colors duration-500"
          style={{
            color: isHovered && hoverable ? "#ffffff" : "#D1D5DB",
            textShadow: isHovered && hoverable ? `0 0 8px ${accentColor}aa` : "none",
          }}
        >
          {name}
        </h3>
        <p className="text-xs text-stone-500 font-mono tracking-wide mt-1 truncate">
          {subtitle}
        </p>
      </div>
    </div>
  );
};
