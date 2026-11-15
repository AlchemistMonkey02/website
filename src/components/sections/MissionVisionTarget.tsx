"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  Lightbulb, 
  TrendingUp, 
  Megaphone, 
  ShieldCheck, 
  Compass, 
  Globe, 
  Award, 
  Rocket, 
  Sparkles,
  Quote,
  CheckCircle2,
  ChevronRight,
  Puzzle,
  RefreshCw,
  Zap,
  Lock,
  HeartHandshake,
  Scale,
  Eye
} from "lucide-react";

interface MissionVisionTargetProps {
  mission?: string;
  vision?: string;
  values?: string;
}

export const MissionVisionTarget = ({ mission, vision, values }: MissionVisionTargetProps = {}) => {
  const [isAssembled, setIsAssembled] = useState(true);
  const [activePillar, setActivePillar] = useState<"vision" | "mission" | "values" | null>("mission");
  const [snapEffectKey, setSnapEffectKey] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive 3D Perspective Tilt on Mouse Move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 120, mass: 0.8 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Trigger assembly snap
  const toggleAssembly = () => {
    setIsAssembled((prev) => {
      const next = !prev;
      if (next) {
        setSnapEffectKey((k) => k + 1);
      }
      return next;
    });
  };

  // Automated gentle re-interlock demonstration every 9 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAssembled(false);
      setTimeout(() => {
        setIsAssembled(true);
        setSnapEffectKey((k) => k + 1);
      }, 1200);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const visionPillars = [
    {
      num: "01",
      icon: Compass,
      title: "WE SET DIRECTION",
      desc: "Funding roadmaps across 55+ central & state schemes."
    },
    {
      num: "02",
      icon: Globe,
      title: "WE EXPAND REACH",
      desc: "Connecting regional innovators to national institutional networks."
    },
    {
      num: "03",
      icon: Award,
      title: "WE ELEVATE STANDARDS",
      desc: "Institutionalizing bank-grade DPR financial modeling."
    },
    {
      num: "04",
      icon: Rocket,
      title: "WE SHAPE TOMORROW",
      desc: "Building sovereign-backed enduring market leaders."
    }
  ];

  const missionPillars = [
    {
      num: "01",
      icon: Lightbulb,
      title: "WE CREATE PURPOSE",
      desc: "Aligning innovation with sovereign grant priorities."
    },
    {
      num: "02",
      icon: TrendingUp,
      title: "WE DRIVE GROWTH",
      desc: "Engineering bank-grade DPR milestone tranche budgets."
    },
    {
      num: "03",
      icon: Megaphone,
      title: "WE MAKE IMPACT",
      desc: "Direct routing to 190+ incubators & ISMC juries."
    },
    {
      num: "04",
      icon: ShieldCheck,
      title: "WE DELIVER VALUE",
      desc: "Safeguarding founder cap tables with 100% non-dilutive capital."
    }
  ];

  const valuesPillars = [
    {
      num: "01",
      icon: ShieldCheck,
      title: "FOUNDER-FIRST INTEGRITY",
      desc: "Zero equity dilution and 100% transparent advisory."
    },
    {
      num: "02",
      icon: Scale,
      title: "REGULATORY MASTERY",
      desc: "Complete statutory compliance with DPIIT and Ministry rules."
    },
    {
      num: "03",
      icon: Zap,
      title: "RELENTLESS RIGOR",
      desc: "Institutional financial modeling for maximum sanction rates."
    },
    {
      num: "04",
      icon: HeartHandshake,
      title: "RADICAL TRANSPARENCY",
      desc: "Milestone-based delivery backed by 100% mutual NDA."
    }
  ];

  // =========================================================================
  // MATHEMATICAL PUZZLE SVG PATHS (Exact 160x160 Triad Geometry)
  // When assembled:
  // MISSION at (40, 20), VISION at (200, 20), VALUES at (120, 180)
  // All 3 pieces lock together seamlessly with 0px gap!
  // =========================================================================
  const pathMission = "M 0 0 L 57.6 0.0 C 60.0 3.2, 50.4 -11.2, 50.4 -22.4 C 55.2 -33.9, 104.8 -33.9, 109.6 -22.4 C 109.6 -11.2, 100.0 3.2, 102.4 0.0 L 160.0 0.0  L 160.0 57.6 C 156.8 60.0, 171.2 50.4, 182.4 50.4 C 193.9 55.2, 193.9 104.8, 182.4 109.6 C 171.2 109.6, 156.8 100.0, 160.0 102.4 L 160.0 160.0  L 142.4 160.0 C 140.0 156.8, 149.6 171.2, 149.6 182.4 C 144.8 193.9, 95.2 193.9, 90.4 182.4 C 90.4 171.2, 100.0 156.8, 97.6 160.0 L 0.0 160.0  L 0.0 102.4 C -3.2 100.0, 11.2 109.6, 22.4 109.6 C 33.9 104.8, 33.9 55.2, 22.4 50.4 C 11.2 50.4, -3.2 60.0, 0.0 57.6 L 0.0 0.0  Z";
  
  const pathVision = "M 0 0 L 160.0 0  L 160.0 57.6 C 163.2 60.0, 148.8 50.4, 137.6 50.4 C 126.1 55.2, 126.1 104.8, 137.6 109.6 C 148.8 109.6, 163.2 100.0, 160.0 102.4 L 160.0 160.0  L 62.4 160.0 C 60.0 156.8, 69.6 171.2, 69.6 182.4 C 64.8 193.9, 15.2 193.9, 10.4 182.4 C 10.4 171.2, 20.0 156.8, 17.6 160.0 L 0.0 160.0  L 0.0 102.4 C -3.2 100.0, 11.2 109.6, 22.4 109.6 C 33.9 104.8, 33.9 55.2, 22.4 50.4 C 11.2 50.4, -3.2 60.0, 0.0 57.6 L 0.0 0.0  Z";
  
  const pathValues = "M 0 0 L 17.6 0.0 C 18.8 -1.6, 10.4 11.2, 10.4 22.4 C 15.2 33.9, 64.8 33.9, 69.6 22.4 C 69.6 11.2, 61.2 -1.6, 62.4 0.0 L 80.0 0.0 L 97.6 0.0 C 98.8 -1.6, 90.4 11.2, 90.4 22.4 C 95.2 33.9, 144.8 33.9, 149.6 22.4 C 149.6 11.2, 141.2 -1.6, 142.4 0.0 L 160.0 0.0  L 160.0 57.6 C 156.8 60.0, 171.2 50.4, 182.4 50.4 C 193.9 55.2, 193.9 104.8, 182.4 109.6 C 171.2 109.6, 156.8 100.0, 160.0 102.4 L 160.0 160.0  L 102.4 160.0 C 100.0 156.8, 109.6 171.2, 109.6 182.4 C 104.8 193.9, 55.2 193.9, 50.4 182.4 C 50.4 171.2, 60.0 156.8, 57.6 160.0 L 0.0 160.0  L 0.0 102.4 C 3.2 100.0, -11.2 109.6, -22.4 109.6 C -33.9 104.8, -33.9 55.2, -22.4 50.4 C -11.2 50.4, 3.2 60.0, 0.0 57.6 L 0.0 0.0  Z";

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white relative overflow-hidden border-t border-[#0E173C]/10" id="mission-vision">
      
      {/* Background Subtle Ambient Gradients */}
      <div className="absolute top-1/4 left-1/12 w-[550px] h-[550px] bg-[#0493B1]/[0.035] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/12 w-[550px] h-[550px] bg-[#0E173C]/[0.03] rounded-full blur-[140px] pointer-events-none" />
      
      {/* Background Micro Dot Texture */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#0E173C 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs font-bold font-heading uppercase tracking-wider shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#0493B1] animate-pulse" />
            <span>Strategic Triad &bull; Mission &bull; Vision &bull; Values</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0E173C] tracking-tight leading-[1.1] max-w-4xl">
            MISSION, VISION &amp; VALUES
          </h2>

          <p className="mt-4 font-body text-base sm:text-lg text-[#0E173C]/70 max-w-2xl leading-relaxed">
            Our triple-mandate architecture unifies institutional foresight, bank-grade DPR modeling, and uncompromising founder integrity to scale India’s most promising enterprises.
          </p>
        </div>

        {/* =============================================================== */}
        {/* PROMINENT EXECUTIVE QUOTE (IN INVERTED COMMAS)                   */}
        {/* =============================================================== */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-4xl mx-auto mb-14 sm:mb-16 md:mb-20"
        >
          <div className="relative p-6 sm:p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[#0E173C]/[0.03] via-white to-[#0493B1]/[0.05] border border-[#0E173C]/12 shadow-[0_20px_50px_rgba(14,23,60,0.06)] overflow-hidden text-center group hover:border-[#0493B1]/30 transition-all duration-300">
            
            {/* Subtle Top Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E11D48] via-[#F59E0B] to-[#10B981]" />

            {/* Ambient Background Watermark */}
            <Quote className="absolute -top-3 -left-3 w-24 h-24 text-[#0E173C]/[0.04] pointer-events-none select-none rotate-12" />
            <Quote className="absolute -bottom-3 -right-3 w-24 h-24 text-[#0493B1]/[0.04] pointer-events-none select-none rotate-180" />

            {/* Decorative Quote Icon */}
            <div className="w-12 h-12 rounded-2xl bg-[#0E173C] text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-[#0E173C]/20 group-hover:scale-110 transition-transform">
              <Quote className="w-6 h-6 text-[#0493B1]" />
            </div>

            {/* The Master Quote in Inverted Commas */}
            <blockquote className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-[32px] text-[#0E173C] tracking-tight leading-snug sm:leading-snug md:leading-tight">
              &ldquo;Where <span className="text-[#0493B1]">Vision</span> meets <span className="text-[#E11D48]">Mission</span>, and Mission meets <span className="text-[#10B981]">Values</span> &mdash; <span className="text-[#0E173C] underline decoration-[#0493B1] decoration-2 underline-offset-8">VenturesNodes</span> becomes your business support.&rdquo;
            </blockquote>

            {/* Citation Badges */}
            <div className="mt-6 pt-5 border-t border-[#0E173C]/10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-[#0E173C]/75 font-heading">
              <div className="inline-flex items-center gap-1.5 text-[#0493B1]">
                <Compass className="w-4 h-4" />
                <span>Strategic Foresight</span>
              </div>
              <span className="text-[#0E173C]/30">&bull;</span>
              <div className="inline-flex items-center gap-1.5 text-[#E11D48]">
                <Rocket className="w-4 h-4" />
                <span>Bank-Grade DPR</span>
              </div>
              <span className="text-[#0E173C]/30">&bull;</span>
              <div className="inline-flex items-center gap-1.5 text-[#10B981]">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Non-Dilutive Capital</span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* =============================================================== */}
        {/* CENTERPIECE: 3-PIECE INTERLOCKING PUZZLE (ALL 3 BECOME ONE)     */}
        {/* =============================================================== */}
        <div className="flex flex-col items-center justify-center mb-16 sm:mb-20">
          
          {/* Controls Bar for Puzzle Assembly */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/12 backdrop-blur-sm mb-8 shadow-sm">
            <button
              onClick={() => setIsAssembled(true)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-heading uppercase tracking-wider transition-all duration-300 ${
                isAssembled 
                  ? "bg-[#0E173C] text-white shadow-md shadow-[#0E173C]/20 scale-100" 
                  : "text-[#0E173C]/70 hover:text-[#0E173C] hover:bg-black/5"
              }`}
            >
              <Puzzle className="w-3.5 h-3.5 text-[#0493B1]" />
              <span>Lock Puzzle Joint</span>
            </button>
            <button
              onClick={() => setIsAssembled(false)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-heading uppercase tracking-wider transition-all duration-300 ${
                !isAssembled 
                  ? "bg-[#0E173C] text-white shadow-md shadow-[#0E173C]/20 scale-100" 
                  : "text-[#0E173C]/70 hover:text-[#0E173C] hover:bg-black/5"
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#0493B1]" />
              <span>Separate Pieces</span>
            </button>
          </div>

          {/* Interactive 3D Puzzle Canvas with Mouse Tilt */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              perspective: 1100,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d"
            }}
            className="relative w-full max-w-[460px] sm:max-w-[500px] h-[380px] sm:h-[420px] flex items-center justify-center cursor-pointer select-none"
            onClick={toggleAssembly}
            title="Click or Touch to Assemble / Disassemble the 3 Mandates!"
          >
            {/* Ambient Background Soft Glow */}
            <div className="absolute inset-0 bg-radial from-[#0493B1]/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Shockwave Rings on Interlocking Snap */}
            <AnimatePresence>
              {isAssembled && (
                <motion.div
                  key={`snap-shock-${snapEffectKey}`}
                  className="absolute pointer-events-none rounded-full border-2 border-[#0493B1]/70"
                  style={{
                    width: "80px",
                    height: "80px",
                    left: "calc(50% - 40px)",
                    top: "calc(50% - 20px)",
                  }}
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: [0.2, 4.5], opacity: [0.9, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: "easeOut" }}
                />
              )}
            </AnimatePresence>

            {/* SVG Puzzle Canvas */}
            <svg 
              className="w-full h-full drop-shadow-[0_25px_50px_rgba(14,23,60,0.18)] overflow-visible"
              viewBox="0 0 400 370"
            >
              <defs>
                {/* 3D Drop Shadow for Pieces */}
                <filter id="puzzle-drop-shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="12" stdDeviation="15" floodColor="#0E173C" floodOpacity="0.25"/>
                </filter>

                {/* 1. MISSION Gradient: Berry Magenta */}
                <linearGradient id="grad-mission" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F43F5E"/>
                  <stop offset="100%" stopColor="#BE123C"/>
                </linearGradient>

                {/* 2. VISION Gradient: Warm Amber */}
                <linearGradient id="grad-vision" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBBF24"/>
                  <stop offset="100%" stopColor="#D97706"/>
                </linearGradient>

                {/* 3. VALUES Gradient: Institutional Emerald */}
                <linearGradient id="grad-values" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34D399"/>
                  <stop offset="100%" stopColor="#059669"/>
                </linearGradient>

                {/* Bevel Highlight Overlay */}
                <linearGradient id="puzzle-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35"/>
                  <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.08"/>
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.15"/>
                </linearGradient>
              </defs>

              {/* ========================================================= */}
              {/* PIECE 1: MISSION (Top-Left)                               */}
              {/* ========================================================= */}
              <motion.g
                initial={false}
                animate={isAssembled ? {
                  x: 40,
                  y: 20,
                  rotate: 0,
                  scale: activePillar === "mission" ? 1.03 : 1
                } : {
                  x: 8,
                  y: -8,
                  rotate: -5,
                  scale: activePillar === "mission" ? 1.05 : 0.98
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.9
                }}
                filter="url(#puzzle-drop-shadow)"
                onMouseEnter={() => setActivePillar("mission")}
                className="cursor-pointer transition-all"
              >
                {/* Puzzle Base Path */}
                <path 
                  d={pathMission}
                  fill="url(#grad-mission)"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* 3D Bevel Sheen */}
                <path 
                  d={pathMission}
                  fill="url(#puzzle-bevel)"
                  pointerEvents="none"
                />
                
                {/* Embossed Typography & Icon */}
                <g pointerEvents="none">
                  <circle cx="80" cy="56" r="16" fill="rgba(255,255,255,0.22)" />
                  <path 
                    d="M 75 61 L 80 50 L 85 61 Z" 
                    fill="#FFFFFF"
                  />
                  <text 
                    x="80" 
                    y="88" 
                    fill="#FFFFFF" 
                    fontSize="18" 
                    fontWeight="900" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="1.5"
                    className="drop-shadow-sm select-none"
                  >
                    MISSION
                  </text>
                  <text 
                    x="80" 
                    y="106" 
                    fill="rgba(255,255,255,0.85)" 
                    fontSize="10" 
                    fontWeight="700" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="0.8"
                    className="select-none"
                  >
                    EXECUTION &amp; DPR
                  </text>
                </g>
              </motion.g>

              {/* ========================================================= */}
              {/* PIECE 2: VISION (Top-Right)                               */}
              {/* ========================================================= */}
              <motion.g
                initial={false}
                animate={isAssembled ? {
                  x: 200,
                  y: 20,
                  rotate: 0,
                  scale: activePillar === "vision" ? 1.03 : 1
                } : {
                  x: 232,
                  y: -8,
                  rotate: 5,
                  scale: activePillar === "vision" ? 1.05 : 0.98
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.9
                }}
                filter="url(#puzzle-drop-shadow)"
                onMouseEnter={() => setActivePillar("vision")}
                className="cursor-pointer transition-all"
              >
                {/* Puzzle Base Path */}
                <path 
                  d={pathVision}
                  fill="url(#grad-vision)"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* 3D Bevel Sheen */}
                <path 
                  d={pathVision}
                  fill="url(#puzzle-bevel)"
                  pointerEvents="none"
                />

                {/* Embossed Typography & Icon */}
                <g pointerEvents="none">
                  <circle cx="80" cy="56" r="16" fill="rgba(255,255,255,0.22)" />
                  <circle cx="80" cy="56" r="6" fill="#FFFFFF" />
                  <text 
                    x="80" 
                    y="88" 
                    fill="#FFFFFF" 
                    fontSize="18" 
                    fontWeight="900" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="1.5"
                    className="drop-shadow-sm select-none"
                  >
                    VISION
                  </text>
                  <text 
                    x="80" 
                    y="106" 
                    fill="rgba(255,255,255,0.85)" 
                    fontSize="10" 
                    fontWeight="700" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="0.8"
                    className="select-none"
                  >
                    STRATEGIC FORESIGHT
                  </text>
                </g>
              </motion.g>

              {/* ========================================================= */}
              {/* PIECE 3: VALUES (Bottom-Center)                           */}
              {/* ========================================================= */}
              <motion.g
                initial={false}
                animate={isAssembled ? {
                  x: 120,
                  y: 180,
                  rotate: 0,
                  scale: activePillar === "values" ? 1.03 : 1
                } : {
                  x: 120,
                  y: 220,
                  rotate: 0,
                  scale: activePillar === "values" ? 1.05 : 0.98
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.9
                }}
                filter="url(#puzzle-drop-shadow)"
                onMouseEnter={() => setActivePillar("values")}
                className="cursor-pointer transition-all"
              >
                {/* Puzzle Base Path */}
                <path 
                  d={pathValues}
                  fill="url(#grad-values)"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* 3D Bevel Sheen */}
                <path 
                  d={pathValues}
                  fill="url(#puzzle-bevel)"
                  pointerEvents="none"
                />

                {/* Embossed Typography & Icon */}
                <g pointerEvents="none">
                  <circle cx="80" cy="62" r="16" fill="rgba(255,255,255,0.22)" />
                  <path 
                    d="M 75 62 L 79 66 L 86 58" 
                    stroke="#FFFFFF" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    fill="none"
                  />
                  <text 
                    x="80" 
                    y="94" 
                    fill="#FFFFFF" 
                    fontSize="18" 
                    fontWeight="900" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="1.5"
                    className="drop-shadow-sm select-none"
                  >
                    VALUES
                  </text>
                  <text 
                    x="80" 
                    y="112" 
                    fill="rgba(255,255,255,0.85)" 
                    fontSize="10" 
                    fontWeight="700" 
                    fontFamily="system-ui, sans-serif" 
                    textAnchor="middle" 
                    letterSpacing="0.8"
                    className="select-none"
                  >
                    FOUNDER INTEGRITY
                  </text>
                </g>
              </motion.g>

              {/* ========================================================= */}
              {/* CENTRAL INTERLOCKING JOINT: VENTURESNODES SEAL            */}
              {/* ========================================================= */}
              <motion.g
                initial={false}
                animate={isAssembled ? {
                  scale: [1, 1.08, 1],
                  opacity: 1
                } : {
                  scale: 0.8,
                  opacity: 0.4
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
                style={{ transformOrigin: "200px 180px" }}
              >
                <circle 
                  cx="200" 
                  cy="180" 
                  r="24" 
                  fill="#FFFFFF" 
                  stroke="#0E173C" 
                  strokeWidth="3.5"
                  className="drop-shadow-lg"
                />
                <circle 
                  cx="200" 
                  cy="180" 
                  r="17" 
                  fill="#0E173C" 
                />
                <circle 
                  cx="200" 
                  cy="180" 
                  r="13" 
                  fill="none" 
                  stroke="#0493B1" 
                  strokeWidth="1.5" 
                  strokeDasharray="2 2"
                />
                <text 
                  x="200" 
                  y="184" 
                  fill="#FFFFFF" 
                  fontSize="10" 
                  fontWeight="900" 
                  fontFamily="system-ui, sans-serif" 
                  textAnchor="middle" 
                  letterSpacing="0.8"
                >
                  VN
                </text>
              </motion.g>

            </svg>
          </motion.div>

          {/* Interactive Hint */}
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#0E173C]/60 font-body">
            <span className="w-2 h-2 rounded-full bg-[#0493B1] animate-ping" />
            <span>Click any puzzle piece or button above to toggle joint lock &amp; expansion!</span>
          </div>

        </div>

        {/* =============================================================== */}
        {/* THREE EXECUTIVE PILLAR CARDS (MISSION, VISION, VALUES)          */}
        {/* =============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* ------------------------------------------------------------- */}
          {/* CARD 1: OUR MISSION                                           */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("mission")}
            className={`flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:p-9 bg-white border transition-all duration-300 relative group overflow-hidden cursor-pointer shadow-sm ${
              activePillar === "mission" 
                ? "border-[#E11D48] shadow-[0_20px_50px_rgba(225,29,72,0.14)] ring-2 ring-[#E11D48]/20" 
                : "border-[#0E173C]/10 hover:border-[#E11D48]/40 hover:shadow-xl"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E11D48]" />

            <div>
              {/* Header & Category Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E11D48]/10 text-[#E11D48] text-[11px] font-bold font-heading uppercase tracking-wider">
                  <Rocket className="w-3.5 h-3.5" />
                  Execution &amp; Delivery
                </span>
                <span className="text-xs font-bold text-[#0E173C]/40 font-heading">
                  Pillar 01
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0E173C] tracking-tight mb-3">
                OUR MISSION
              </h3>

              {/* Narrative */}
              <p className="font-body text-sm sm:text-base text-[#0E173C]/75 leading-relaxed mb-6">
                {mission || "To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding without surrendering promoter equity."}
              </p>

              {/* Structured Milestones */}
              <div className="space-y-4 pt-4 border-t border-[#0E173C]/10">
                {missionPillars.map((p) => {
                  const IconComponent = p.icon;
                  return (
                    <div key={p.num} className="flex items-start gap-3 group/item">
                      <div className="w-7 h-7 rounded-lg bg-[#E11D48]/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#E11D48] group-hover/item:bg-[#E11D48] group-hover/item:text-white transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-[#0E173C]">
                          {p.title}
                        </h4>
                        <p className="font-body text-xs text-[#0E173C]/65 leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Institutional Metric Badge */}
            <div className="mt-8 pt-5 border-t border-[#0E173C]/10 flex items-center justify-between">
              <div>
                <span className="text-lg font-heading font-black text-[#E11D48] block leading-none">
                  100% Non-Dilutive
                </span>
                <span className="text-[10px] font-heading font-bold text-[#0E173C]/60 uppercase tracking-wider mt-1 block">
                  Capital Grant Allocation
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#E11D48]/10 flex items-center justify-center text-[#E11D48]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

          {/* ------------------------------------------------------------- */}
          {/* CARD 2: OUR VISION                                            */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("vision")}
            className={`flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:p-9 bg-white border transition-all duration-300 relative group overflow-hidden cursor-pointer shadow-sm ${
              activePillar === "vision" 
                ? "border-[#F59E0B] shadow-[0_20px_50px_rgba(245,158,11,0.15)] ring-2 ring-[#F59E0B]/20" 
                : "border-[#0E173C]/10 hover:border-[#F59E0B]/40 hover:shadow-xl"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#F59E0B]" />

            <div>
              {/* Header & Category Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F59E0B]/15 text-[#D97706] text-[11px] font-bold font-heading uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5" />
                  Strategic Foresight
                </span>
                <span className="text-xs font-bold text-[#0E173C]/40 font-heading">
                  Pillar 02
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0E173C] tracking-tight mb-3">
                OUR VISION
              </h3>

              {/* Narrative */}
              <p className="font-body text-sm sm:text-base text-[#0E173C]/75 leading-relaxed mb-6">
                {vision || "To be India's most trusted executive startup advisory firm, recognized for research-driven DPR structuring, ethical transparency, and pan-India incubator alignment."}
              </p>

              {/* Structured Milestones */}
              <div className="space-y-4 pt-4 border-t border-[#0E173C]/10">
                {visionPillars.map((p) => {
                  const IconComponent = p.icon;
                  return (
                    <div key={p.num} className="flex items-start gap-3 group/item">
                      <div className="w-7 h-7 rounded-lg bg-[#F59E0B]/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#D97706] group-hover/item:bg-[#F59E0B] group-hover/item:text-white transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-[#0E173C]">
                          {p.title}
                        </h4>
                        <p className="font-body text-xs text-[#0E173C]/65 leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Institutional Metric Badge */}
            <div className="mt-8 pt-5 border-t border-[#0E173C]/10 flex items-center justify-between">
              <div>
                <span className="text-lg font-heading font-black text-[#D97706] block leading-none">
                  ₹500Cr+ Pipeline
                </span>
                <span className="text-[10px] font-heading font-bold text-[#0E173C]/60 uppercase tracking-wider mt-1 block">
                  55+ Schemes Pan-India
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#F59E0B]/15 flex items-center justify-center text-[#D97706]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

          {/* ------------------------------------------------------------- */}
          {/* CARD 3: OUR VALUES                                            */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("values")}
            className={`flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:p-9 bg-white border transition-all duration-300 relative group overflow-hidden cursor-pointer shadow-sm ${
              activePillar === "values" 
                ? "border-[#10B981] shadow-[0_20px_50px_rgba(16,185,129,0.15)] ring-2 ring-[#10B981]/20" 
                : "border-[#0E173C]/10 hover:border-[#10B981]/40 hover:shadow-xl"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#10B981]" />

            <div>
              {/* Header & Category Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/15 text-[#059669] text-[11px] font-bold font-heading uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Institutional Integrity
                </span>
                <span className="text-xs font-bold text-[#0E173C]/40 font-heading">
                  Pillar 03
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0E173C] tracking-tight mb-3">
                OUR VALUES
              </h3>

              {/* Narrative */}
              <p className="font-body text-sm sm:text-base text-[#0E173C]/75 leading-relaxed mb-6">
                {values || "To uphold uncompromising ethics, statutory rigor, and founder-first equity preservation, ensuring every venture scales on solid regulatory and financial foundations."}
              </p>

              {/* Structured Milestones */}
              <div className="space-y-4 pt-4 border-t border-[#0E173C]/10">
                {valuesPillars.map((p) => {
                  const IconComponent = p.icon;
                  return (
                    <div key={p.num} className="flex items-start gap-3 group/item">
                      <div className="w-7 h-7 rounded-lg bg-[#10B981]/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#059669] group-hover/item:bg-[#10B981] group-hover/item:text-white transition-colors">
                        <IconComponent className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-[#0E173C]">
                          {p.title}
                        </h4>
                        <p className="font-body text-xs text-[#0E173C]/65 leading-relaxed mt-0.5">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Institutional Metric Badge */}
            <div className="mt-8 pt-5 border-t border-[#0E173C]/10 flex items-center justify-between">
              <div>
                <span className="text-lg font-heading font-black text-[#059669] block leading-none">
                  100% Equity Retained
                </span>
                <span className="text-[10px] font-heading font-bold text-[#0E173C]/60 uppercase tracking-wider mt-1 block">
                  Zero Promoter Dilution
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#10B981]/15 flex items-center justify-center text-[#059669]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default MissionVisionTarget;
