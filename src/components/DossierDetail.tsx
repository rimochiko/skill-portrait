/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MasterDossier } from "../types";
import { GildedFrame } from "./GildedFrame";
import { MindChart } from "./MindChart";
import { CounterSpellCard } from "./CounterSpellCard";
import { 
  ArrowLeft, 
  BookOpen, 
  Fingerprint, 
  Brain, 
  Heart, 
  TrendingUp, 
  ThumbsUp, 
  ThumbsDown, 
  Zap, 
  AlertTriangle,
  Info,
  Scale,
  Award,
  Flame,
  UserCheck,
  Github
} from "lucide-react";

interface DossierDetailProps {
  master: MasterDossier;
  onBack: () => void;
}

export const DossierDetail: React.FC<DossierDetailProps> = ({ master, onBack }) => {
  const [activeSection, setActiveSection] = useState("profile");
  
  // Ref anchors for scroll jumping
  const profileRef = useRef<HTMLDivElement>(null);
  const part1Ref = useRef<HTMLDivElement>(null);
  const part2Ref = useRef<HTMLDivElement>(null);
  const part3Ref = useRef<HTMLDivElement>(null);

  // Monitor scrolling to highlight active sidebar item
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      if (
        part3Ref.current &&
        scrollPosition >= part3Ref.current.offsetTop
      ) {
        setActiveSection("part3");
      } else if (
        part2Ref.current &&
        scrollPosition >= part2Ref.current.offsetTop
      ) {
        setActiveSection("part2");
      } else if (
        part1Ref.current &&
        scrollPosition >= part1Ref.current.offsetTop
      ) {
        setActiveSection("part1");
      } else {
        setActiveSection("profile");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  const accentColor = master.accentColor;
  const githubSourceUrl =
    master.sourceUrl && /^https:\/\/github\.com\//i.test(master.sourceUrl)
      ? master.sourceUrl
      : null;

  return (
    <div className="dossier-detail min-h-screen bg-[#060708] text-stone-100 pb-24 relative selection:bg-amber-500/30 selection:text-white">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-[2px] z-50 transition-all duration-300 pointer-events-none"
        style={{
          backgroundColor: `${accentColor}22`,
        }}
      >
        <motion.div 
          className="h-full"
          style={{
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
          initial={{ width: "0%" }}
          animate={{
            width: activeSection === "profile" ? "25%" : 
                   activeSection === "part1" ? "50%" : 
                   activeSection === "part2" ? "75%" : "100%"
          }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Top Floating Elegant Header Bar */}
      <header className="sticky top-0 z-40 h-[65px] bg-[#060708]/90 backdrop-blur-md border-b border-stone-900 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="group inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-stone-400 hover:text-white transition-colors duration-300 py-1 px-3 border border-stone-900 rounded-xs hover:border-[#C5A880]/40"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>返回大厅</span>
          </button>
          
          <div className="hidden sm:flex items-center space-x-2 text-stone-500 font-mono text-xs">
            <span>/</span>
            <span className="uppercase tracking-widest">DOSSIER FILE: {master.id}</span>
          </div>
        </div>

        {/* Master Identity Mini Capsule */}
        <div className="flex items-center space-x-2.5">
          <span className="text-xs font-mono text-stone-400 font-medium">{master.basic.name}</span>
          <span 
            className="w-2.5 h-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
          />
        </div>
      </header>

      {/* CHAPTER HORIZONTAL NAVIGATION (Sticky below header) */}
      <div className="sticky top-[65px] z-30 bg-[#060708]/95 backdrop-blur-md border-b border-stone-900/80 py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto scrollbar-none gap-4">
          <div className="flex items-center space-x-2 md:space-x-4 min-w-max">
            {[
              { id: "profile", label: "00 / 基本档案", icon: Fingerprint, ref: profileRef },
              { id: "part1", label: "I / 肖像纪实", icon: BookOpen, ref: part1Ref },
              { id: "part2", label: "II / 认知解构", icon: Brain, ref: part2Ref },
              { id: "part3", label: "III / 共生法则", icon: Heart, ref: part3Ref },
            ].map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToRef(section.ref)}
                  className="flex items-center space-x-2 py-1.5 px-3.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300"
                  style={{
                    backgroundColor: isActive ? `${accentColor}18` : "transparent",
                    color: isActive ? "#ffffff" : "#78716C",
                    border: isActive ? `1px solid ${accentColor}44` : "1px solid transparent",
                  }}
                >
                  <Icon 
                    className="w-3.5 h-3.5" 
                    style={{ color: isActive ? accentColor : "#57534E" }}
                  />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-2 text-xs font-mono text-stone-500 uppercase tracking-widest min-w-max">
            <span>PHILOSOPHY INDEX</span>
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative">
        
        {/* MAIN CONTENT REGION */}
        <main className="space-y-20 z-10">
          
          {/* SECTION 00: TOP BASIC PROFILE (LEFT-RIGHT LAYOUT) */}
          <section ref={profileRef} id="chapter-profile" className="scroll-mt-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              
              {/* Left Column: Portrait Frame (md: 5/12 cols) */}
              <div className="md:col-span-5 flex justify-center sticky top-[150px]">
                <div className="w-full max-w-[280px] md:max-w-full">
                  <GildedFrame
                    name={master.basic.name}
                    subtitle={master.basic.subtitle}
                    imageSeed={master.imageSeed}
                    portraitImage={master.portraitImage}
                    accentColor={master.accentColor}
                    mbti={master.basic.mbti}
                    hoverable={false}
                  />
                </div>
              </div>

              {/* Right Column: Basic Dossier Cards (md: 7/12 cols) */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <span 
                    className="font-mono text-xs tracking-[0.4em] uppercase font-bold"
                    style={{ color: accentColor }}
                  >
                    Master Identity File
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white tracking-tight mt-2">
                    <span>{master.basic.name}</span>
                    {githubSourceUrl && (
                      <a
                        href={githubSourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        title="打开 GitHub 原始代码"
                        aria-label="打开 GitHub 原始代码"
                        className="ml-3 inline-flex h-9 w-9 align-middle items-center justify-center rounded-full border border-stone-800 bg-[#0d0e11]/90 text-stone-400 transition-all duration-300 hover:text-white hover:-translate-y-0.5"
                        style={{
                          boxShadow: `0 0 0 1px ${accentColor}18`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `${accentColor}88`;
                          e.currentTarget.style.boxShadow = `0 0 18px ${accentColor}22`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "#292524";
                          e.currentTarget.style.boxShadow = `0 0 0 1px ${accentColor}18`;
                        }}
                      >
                        <Github className="h-4.5 w-4.5" />
                      </a>
                    )}
                  </h2>
                  <p className="text-stone-400 text-base font-serif mt-3 italic font-light">
                    “{master.part1.whoIsThis}”
                  </p>
                </div>

                <div className="h-[1px] bg-gradient-to-r from-stone-900 via-stone-800 to-transparent" />

                {/* Grid of basic key-values */}
                <div className="space-y-4">
                  
                  {/* Item: 本名 & MBTI */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                      <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block">本名</span>
                      <span className="text-stone-200 text-base sm:text-lg font-serif font-medium">{master.basic.realName}</span>
                    </div>
                    <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                      <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block">MBTI 属性</span>
                      <span className="text-stone-200 text-base sm:text-lg font-serif font-medium">
                        {master.basic.mbti} · <span className="text-stone-400 text-xs font-mono">{master.basic.mbtiDescription}</span>
                      </span>
                    </div>
                  </div>

                  {/* Item: 人格原型 */}
                  <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-2">
                    <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block">人格原型</span>
                    <div className="flex flex-wrap gap-2">
                      {master.basic.archetypes.map((arch) => (
                        <span 
                          key={arch}
                          className="px-3 py-1 rounded-xs text-sm font-mono border"
                          style={{
                            backgroundColor: `${accentColor}05`,
                            borderColor: `${accentColor}33`,
                            color: accentColor,
                          }}
                        >
                          {arch}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Item: 领域专精 */}
                  <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                    <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block">领域专精</span>
                    <span className="text-[#C5A880] text-base sm:text-lg font-serif font-medium">{master.basic.expertise}</span>
                  </div>

                  {/* Item: 第一反应 */}
                  <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                    <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block">第一反应</span>
                    <p className="text-stone-300 text-sm  font-serif leading-relaxed">{master.basic.firstReaction}</p>
                  </div>

                  {/* Item: 最在意的失败 & 最可能误伤的东西 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                      <span className="text-xs text-red-500/80 font-mono uppercase tracking-wider block">最在意的失败</span>
                      <p className="text-stone-300 text-sm  font-serif leading-relaxed">{master.basic.worstFailure}</p>
                    </div>
                    <div className="p-4 rounded-xs border border-stone-900 bg-[#0d0e11]/80 space-y-1">
                      <span className="text-xs text-amber-500/80 font-mono uppercase tracking-wider block">最可能误伤的东西</span>
                      <p className="text-stone-300 text-sm  font-serif leading-relaxed">{master.basic.collateralDamage}</p>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Scrolling expansion ribbon */}
            <div className="mt-16 flex flex-col items-center">
              <span className="text-xs font-mono tracking-[0.3em] text-stone-500 uppercase animate-pulse mb-3">
                翻开完整档案
              </span>
              <div 
                className="w-[1px] h-12 bg-gradient-to-b from-stone-800 to-transparent"
                style={{
                  backgroundImage: `linear-gradient(to bottom, ${accentColor} 0%, transparent 100%)`
                }}
              />
            </div>
          </section>

          {/* SECTION I: PORTRAIT DOSSIER (肖像纪实) */}
          <section ref={part1Ref} id="chapter-part1" className="scroll-mt-28 space-y-10">
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-stone-500">
                <BookOpen className="w-5 h-5" style={{ color: accentColor }} />
                <span className="font-mono text-xs tracking-widest uppercase">PART I / PORTRAIT DOSSIER</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight">
                此人是谁：运作形态与肖像纪实
              </h3>
              <p className="text-stone-400 text-sm  font-serif leading-relaxed">
                {master.part1.constitution}
              </p>
            </div>

            {/* Master Quote Card */}
            <div 
              className="p-8 rounded-xs relative border text-center overflow-hidden"
              style={{
                background: "linear-gradient(180deg, #090a0c 0%, #060708 100%)",
                borderColor: `${accentColor}33`
              }}
            >
              <div className="absolute top-0 left-0 w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
              <div className="absolute top-0 left-0 w-[1px] h-8" style={{ backgroundColor: accentColor }} />
              <div className="absolute bottom-0 right-0 w-8 h-[1px]" style={{ backgroundColor: accentColor }} />
              <div className="absolute bottom-0 right-0 w-[1px] h-8" style={{ backgroundColor: accentColor }} />

              <span className="text-4xl font-serif text-stone-800 select-none absolute top-4 left-6">“</span>
              <p className="font-serif text-base sm:text-lg text-stone-200 tracking-wide leading-relaxed max-w-2xl mx-auto italic relative z-10 px-6">
                {master.basic.motto}
              </p>
              <span className="text-4xl font-serif text-stone-800 select-none absolute bottom-4 right-6">”</span>
            </div>

            {/* Details: How it works & Instruments */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              <div className="md:col-span-7 p-6 rounded-xs border border-stone-900 bg-stone-950/40 space-y-4">
                <h4 className="text-xs font-mono tracking-widest text-[#C5A880] uppercase flex items-center space-x-2">
                  <UserCheck className="w-5 h-5" style={{ color: accentColor }} />
                  <span>运作方式与代表动作</span>
                </h4>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block mb-1">运作方式</span>
                    <p className="text-stone-200 text-sm  font-serif leading-relaxed">{master.part1.howItWorks}</p>
                  </div>
                  <div className="h-[1px] bg-stone-900" />
                  <div>
                    <span className="text-xs text-stone-500 font-mono uppercase tracking-wider block mb-1">代表动作</span>
                    <p className="text-stone-200 text-sm  font-serif leading-relaxed">{master.part1.representativeAction}</p>
                  </div>
                </div>
              </div>

              {/* Physical Instruments / Rep items */}
              <div className="md:col-span-5 p-6 rounded-xs border border-stone-900 bg-stone-950/40 space-y-4">
                <h4 className="text-xs font-mono tracking-widest text-[#C5A880] uppercase flex items-center space-x-2">
                  <Zap className="w-5 h-5" style={{ color: accentColor }} />
                  <span>代表物与工具箱</span>
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {master.part1.representativeItems.map((item) => (
                    <div 
                      key={item} 
                      className="p-3 bg-[#0d0e11] border border-stone-900/60 rounded-xs flex flex-col justify-between"
                      style={{ borderLeft: `2.5px solid ${accentColor}bb` }}
                    >
                      <span className="text-sm font-serif text-stone-300 font-medium">{item}</span>
                      <span className="text-xs font-mono text-stone-500 uppercase mt-2">Dossier Tool</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Symmetrical Likes vs Dislikes (It Likes vs It Hates) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              
              {/* Green/Gilded Column: It Likes */}
              <div 
                className="p-6 rounded-xs border transition-all duration-300 bg-emerald-950/[0.02]"
                style={{ borderColor: "#1B2F22" }}
              >
                <div className="flex items-center space-x-2 mb-5">
                  <div className="p-1.5 rounded-full bg-emerald-950/40 border border-emerald-900 text-emerald-400">
                    <ThumbsUp className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-sm  font-semibold text-emerald-400 tracking-wider">
                    它喜欢
                  </h4>
                </div>

                <ul className="space-y-3.5">
                  {master.part1.likes.map((like, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm ">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span className="text-stone-300 font-serif leading-relaxed">{like}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Red/Gilded Column: It Hates */}
              <div 
                className="p-6 rounded-xs border transition-all duration-300 bg-rose-950/[0.02]"
                style={{ borderColor: "#3B1B1F" }}
              >
                <div className="flex items-center space-x-2 mb-5">
                  <div className="p-1.5 rounded-full bg-rose-950/40 border border-rose-900 text-rose-400">
                    <ThumbsDown className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-sm  font-semibold text-rose-400 tracking-wider">
                    它厌恶
                  </h4>
                </div>

                <ul className="space-y-3.5">
                  {master.part1.dislikes.map((dislike, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm ">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span className="text-stone-300 font-serif leading-relaxed">{dislike}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </section>

          {/* SECTION II: COGNITIVE ANATOMY (认知解构) */}
          <section ref={part2Ref} id="chapter-part2" className="scroll-mt-28 space-y-12">
            
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-stone-500">
                <Brain className="w-5 h-5" style={{ color: accentColor }} />
                <span className="font-mono text-xs tracking-widest uppercase">PART II / COGNITIVE ANATOMY</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight">
                认知解构：它是如何看待世界的
              </h3>
              <p className="text-stone-400 text-sm  font-serif leading-relaxed mt-1">
                不是它会做什么，而是它为什么总是那样做。
              </p>
            </div>

            {/* Split 2-col layout: Worldview & Attribute MindChart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              
              {/* Left Column: Worldview details (md: 7 cols) */}
              <div className="md:col-span-7 space-y-6">
                
                {/* Worldview description */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#C5A880]">
                    世界观
                  </h4>
                  <p className="text-stone-200 text-sm  font-serif leading-relaxed">
                    {master.part2.worldView}
                  </p>
                </div>

                <div className="h-[1px] bg-stone-900" />

                {/* Core Beliefs */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#C5A880]">
                    核心信念
                  </h4>
                  <div className="space-y-3.5">
                    {master.part2.coreBeliefs.map((belief, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <span 
                          className="font-mono text-sm font-bold leading-none mt-0.5"
                          style={{ color: accentColor }}
                        >
                          {i + 1}
                        </span>
                        <p className="text-stone-300 text-sm  font-serif leading-relaxed">
                          {belief}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] bg-stone-900" />

                {/* Heart Worship (心中王座) */}
                <div 
                  className="p-5 rounded-xs border"
                  style={{
                    backgroundColor: "#0a0a0d",
                    borderColor: `${accentColor}33`,
                  }}
                >
                  <h4 className="text-xs font-mono tracking-widest uppercase mb-2 flex items-center space-x-2" style={{ color: accentColor }}>
                    <Award className="w-5 h-5" />
                    <span>心中供奉的王座</span>
                  </h4>
                  <p className="text-stone-300 text-sm  font-serif leading-relaxed italic">
                    {master.part2.throne}
                  </p>
                </div>

              </div>

              {/* Right Column: Attribute Score Gages (md: 5 cols) */}
              <div className="md:col-span-5 p-6 rounded-xs border border-stone-900 bg-[#08080b]/90 space-y-6">
                <div>
                  <h4 className="text-xs font-mono tracking-wider text-[#C5A880] uppercase">
                    心智属性评级
                  </h4>
                  <p className="text-xs text-stone-500 font-mono mt-0.5">
                    SOVEREIGN ENGINE SPECS
                  </p>
                </div>
                
                {/* The linear Mind chart metrics */}
                <MindChart scores={master.part2.scores} accentColor={accentColor} />

                {/* Shadow triggers: Antidotes list */}
                {master.part2.antidotes && (
                  <div className="pt-4 border-t border-stone-900 space-y-2">
                    <span className="text-xs font-mono text-[#C5A880] tracking-widest uppercase block">
                      心智对立极
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {master.part2.antidotes.map((anti) => (
                        <span key={anti} className="px-2 py-0.5 bg-[#121316] border border-stone-900 rounded-xs text-xs text-stone-400 font-mono">
                          {anti}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Attention Focus Sequence Timeline */}
            <div className="space-y-6">
              <div className="border-t border-stone-900 pt-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#C5A880] mb-2">
                  注意力偏好与研判步径
                </h4>
                <p className="text-stone-200 text-sm  font-serif mt-1">
                  {master.part2.attentionIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                {master.part2.attentionFocus.map((focus) => (
                  <div 
                    key={focus.id} 
                    className="p-5 bg-stone-950/40 border border-stone-900 rounded-xs space-y-4 relative overflow-hidden group hover:border-[#C5A880]/30 transition-colors"
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className="font-serif text-5xl font-medium leading-none tabular-nums"
                        style={{ color: accentColor }}
                      >
                        {focus.id}
                      </span>
                      <span
                        className="text-base font-serif font-semibold tracking-wider text-stone-200 -translate-y-1"
                      >
                        {focus.title}
                      </span>
                    </div>
                    
                    <p className="text-stone-400 text-sm font-serif leading-relaxed">
                      {focus.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Symmetrical Judgment Path vs Assumptions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-stone-900 pt-8">
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-[#C5A880] uppercase tracking-wider block">判断路径</span>
                <p className="text-stone-200 text-sm  font-serif leading-relaxed">{master.part2.judgmentPath}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {master.part2.judgmentTags.map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 bg-stone-900 rounded-xs text-xs sm:text-sm font-serif text-stone-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-[#C5A880] uppercase tracking-wider block">隐含用户假设</span>
                <p className="text-stone-200 text-sm  font-serif leading-relaxed">{master.part2.implicitAssumptions}</p>
              </div>
            </div>

            {/* Fears & Defense + Shadow Persona */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-stone-900 pt-8">
              
              {/* Fears Column */}
              <div className="md:col-span-7 p-6 rounded-xs border border-rose-950/30 bg-rose-950/[0.01] space-y-4">
                <h4 className="text-xs font-mono text-rose-400 uppercase tracking-wider flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                  <span>恐惧与防御机制</span>
                </h4>
                <ul className="space-y-3">
                  {master.part2.fearAndDefense.fears.map((fear, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-sm ">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                      <span className="text-stone-300 font-serif leading-relaxed">{fear}</span>
                    </li>
                  ))}
                </ul>
                <div className="h-[1px] bg-stone-900" />
                <p className="text-stone-400 text-sm  font-serif leading-relaxed italic">
                  <span className="font-mono text-xs text-stone-500 block uppercase mb-1">其防御姿态</span>
                  {master.part2.fearAndDefense.defense}
                </p>
              </div>

              {/* Shadow Column */}
              <div 
                className="md:col-span-5 p-6 rounded-xs border flex flex-col justify-between"
                style={{
                  backgroundColor: "#0d0a0a",
                  borderColor: "#3b1e1e",
                }}
              >
                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-rose-500 uppercase tracking-wider flex items-center space-x-2">
                    <Flame className="w-5 h-5 animate-pulse text-rose-600" />
                    <span>阴影人格</span>
                  </h4>
                  <p className="text-stone-300 text-sm  font-serif leading-relaxed">
                    {master.part2.shadowPersona}
                  </p>
                </div>

                <div className="mt-6 p-4 bg-rose-950/25 border border-rose-900/40 rounded-xs">
                  <p className="text-sm font-serif text-rose-400 leading-relaxed">
                    {master.part2.shadowWarning}
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* SECTION III: COEXISTENCE MANUAL (共生法则) */}
          <section ref={part3Ref} id="chapter-part3" className="scroll-mt-28 space-y-12">
            
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-stone-500">
                <Heart className="w-5 h-5" style={{ color: accentColor }} />
                <span className="font-mono text-xs tracking-widest uppercase">PART III / COEXISTENCE MANUAL</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight">
                共生手册：如何与它极致相处
              </h3>
              <p className="text-stone-400 text-sm  font-serif leading-relaxed mt-1">
                {master.part3.intro}
              </p>
            </div>

            {/* Split Summon: Suitable vs Unsuitable */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* When to Summon */}
              <div className="p-6 rounded-xs border border-stone-900 bg-stone-950/30 space-y-4">
                <h4 className="text-xs font-mono text-stone-200 tracking-wider uppercase flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span>适合把它请来的时刻</span>
                </h4>
                <ul className="space-y-3">
                  {master.part3.whenToSummon.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm  text-stone-300 font-serif leading-relaxed">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* When NOT to Summon */}
              <div className="p-6 rounded-xs border border-stone-900 bg-stone-950/30 space-y-4">
                <h4 className="text-xs font-mono text-rose-500/80 tracking-wider uppercase flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span>不适合把它请来的时刻</span>
                </h4>
                <ul className="space-y-3">
                  {master.part3.whenNotToSummon.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm  text-stone-400 font-serif leading-relaxed">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full border border-stone-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Symmetrical Dialogue Guide (How to ask questions) */}
            <div className="space-y-5 border-t border-stone-900 pt-8">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#C5A880]">
                  如何向它提问
                </h4>
                <p className="text-stone-200 text-sm  font-serif mt-1">
                  {master.part3.questionGuideIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Good Question */}
                <div 
                  className="p-5 rounded-xs border space-y-3"
                  style={{
                    backgroundColor: "#0d0f0e",
                    borderColor: "#1b2f21",
                  }}
                >
                  <span className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
                    <ThumbsUp className="h-4.5 w-4.5" />
                    <span>它喜爱的提问范式</span>
                  </span>
                  <div className="p-3.5 bg-black/40 border border-[#1b2f21]/60 rounded-xs">
                    <p className="text-stone-200 font-serif text-sm  leading-relaxed italic">
                      “ {master.part3.goodQuestion.question} ”
                    </p>
                  </div>
                  <p className="text-stone-400 text-sm font-serif leading-relaxed">
                    {master.part3.goodQuestion.description}
                  </p>
                </div>

                {/* Lazy / Ambiguous Question */}
                <div 
                  className="p-5 rounded-xs border space-y-3"
                  style={{
                    backgroundColor: "#110e0d",
                    borderColor: "#3b211b",
                  }}
                >
                  <span className="flex items-center gap-2 text-xs font-mono text-amber-500 uppercase tracking-wider">
                    <AlertTriangle className="h-4.5 w-4.5" />
                    <span>容易导致拒收的问题</span>
                  </span>
                  <div className="p-3.5 bg-black/40 border border-[#3b211b]/60 rounded-xs">
                    <p className="text-stone-200 font-serif text-sm  leading-relaxed italic">
                      “ {master.part3.badQuestion.question} ”
                    </p>
                  </div>
                  <p className="text-stone-400 text-sm font-serif leading-relaxed">
                    {master.part3.badQuestion.description}
                  </p>
                </div>

              </div>

              <div className="p-4 bg-stone-950/60 border border-stone-900 rounded-xs">
                <p className="text-stone-200 text-sm font-serif leading-relaxed text-center">
                  <Info className="w-4 h-4 text-[#C5A880] inline mr-1.5 -translate-y-0.5" />
                  {master.part3.questionComparisonDesc}
                </p>
              </div>
            </div>

            {/* Best Collaboration Tips & Overstepping Signals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-stone-900 pt-8">
              
              <div className="space-y-4">
                <h4 className="text-xs font-mono text-[#C5A880] tracking-wider uppercase">
                  最佳协作姿势
                </h4>
                <ul className="space-y-3">
                  {master.part3.collaborationTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-sm ">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500/80" />
                      <span className="text-stone-300 font-serif leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-mono text-rose-500/80 tracking-wider uppercase">
                  越界信号
                </h4>
                <ul className="space-y-3">
                  {master.part3.boundarySignals.map((sig, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-sm ">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500/80" />
                      <span className="text-stone-400 font-serif leading-relaxed">{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* INTERACTIVE COUNTER-SPELLS CHAPTER */}
            <div className="space-y-5 border-t border-stone-900 pt-8">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#C5A880]">
                  反制咒语
                </h4>
                <p className="text-stone-500 text-sm  font-serif mt-1">
                  {master.part3.counterSpellIntro}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {master.part3.counterSpells.map((spellItem) => {
                  return (
                    <CounterSpellCard
                      key={spellItem.trigger}
                      trigger={spellItem.trigger}
                      spell={spellItem.spell}
                      accentColor={accentColor}
                    />
                  );
                })}
              </div>
            </div>

            {/* THE SCALE OF CONSEQUENCES (Gains vs Losses) */}
            <div className="space-y-6 border-t border-stone-900 pt-8">
              <div className="text-center space-y-4 py-4">
                <div className="flex items-center justify-center gap-4">
                  <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-stone-800" />
                  <span
                    className="text-xs font-mono uppercase tracking-widest"
                    style={{ color: accentColor }}
                  >
                    FINAL CHAPTER
                  </span>
                  <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-stone-800" />
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white tracking-tight">
                  共处终章：长久相伴后的权衡
                </h3>
                <p className="text-stone-500 text-xs font-mono uppercase tracking-wider">
                  THE SOVEREIGN BALANCE OF SOFTWARE PHILOSOPHY
                </p>
              </div>

              {/* Symmetrical Scale grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-stone-950/30 rounded-xs p-6 border border-stone-900 relative overflow-hidden">
                
                {/* Balance scale watermark behind */}
                <Scale className="w-24 h-24 text-stone-900/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none" />

                {/* Left Side: Gained Gifts */}
                <div className="space-y-4 border-r-0 sm:border-r border-stone-900 pr-0 sm:pr-8">
                  <span className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#C5A880] uppercase">
                    <Award className="h-4.5 w-4.5" />
                    <span>它会赠予你</span>
                  </span>
                  <ul className="space-y-3">
                    {master.part3.consequences.gifts.map((gift) => (
                      <li key={gift} className="flex items-center space-x-2.5 text-sm  text-stone-300">
                        <span className="h-px w-3 shrink-0 bg-[#C5A880]" />
                        <span className="font-serif">{gift}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Side: Quietly taken things */}
                <div className="space-y-4 pl-0 sm:pl-8">
                  <span className="flex items-center gap-2 text-xs font-mono tracking-wider text-rose-500/80 uppercase">
                    <AlertTriangle className="h-4.5 w-4.5" />
                    <span>它可能悄悄剥夺</span>
                  </span>
                  <ul className="space-y-3">
                    {master.part3.consequences.losses.map((loss) => (
                      <li key={loss} className="flex items-center space-x-2.5 text-sm  text-stone-400">
                        <span className="h-px w-3 shrink-0 bg-rose-900" />
                        <span className="font-serif">{loss}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              <div className="p-6 bg-gradient-to-r from-stone-950/80 to-stone-950/40 border border-stone-900/60 rounded-xs space-y-3">
                <p className="text-stone-300 text-sm  font-serif leading-relaxed text-center">
                  {master.part3.consequences.transformation}
                </p>
                <div className="text-center font-serif text-sm  font-medium" style={{ color: accentColor }}>
                  {master.part3.consequences.closingSummary}
                </div>
              </div>

            </div>

          </section>

          {/* CHAPTER BACK BUTTON */}
          <div className="border-t border-stone-900 pt-10 flex justify-center">
            <button
              onClick={onBack}
              className="inline-flex items-center space-x-2 px-8 py-3.5 border rounded-xs text-sm font-serif font-semibold tracking-wider transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                borderColor: `${accentColor}44`,
                color: accentColor,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = `${accentColor}0e`;
                e.currentTarget.style.borderColor = accentColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = `${accentColor}44`;
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回画廊展厅</span>
            </button>
          </div>

        </main>

      </div>
    </div>
  );
};
