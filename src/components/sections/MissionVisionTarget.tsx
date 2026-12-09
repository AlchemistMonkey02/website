"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  Target, 
  Telescope, 
  Handshake, 
  Sparkles
} from "lucide-react";

interface MissionVisionTargetProps {
  mission?: string;
  vision?: string;
  values?: string;
  foundationBadge?: string;
  foundationTitle?: string;
  foundationSubtitle?: string;
}

export const MissionVisionTarget = ({ mission, vision, values, foundationBadge, foundationTitle, foundationSubtitle }: MissionVisionTargetProps = {}) => {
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

  const toggleAssembly = () => {
    setIsAssembled((prev) => {
      const next = !prev;
      if (next) {
        setSnapEffectKey((k) => k + 1);
      }
      return next;
    });
  };

  // Automated gentle interlock demonstration periodically
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAssembled(false);
      setTimeout(() => {
        setIsAssembled(true);
        setSnapEffectKey((k) => k + 1);
      }, 1200);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  // Content matching reference design
  const missionText = mission || "To empower startups and enterprises with strategic guidance, expert solutions, and the right resources to turn business opportunities into measurable progress.";
  const visionText = vision || "To become a trusted business advisory partner, helping entrepreneurs and enterprises build, grow, and scale sustainable businesses through innovation and strategic excellence.";
  const valuesText = values || "We stand for integrity, transparency, accountability, and client-first thinking. Every relationship and decision is guided by trust, ethical practices, and a commitment to lasting value.";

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
    <section 
      id="mission-vision"
      className="py-20 md:py-28 lg:py-32 bg-white relative overflow-hidden border-t border-slate-100"
    >
      
      {/* Background Soft Ambient Light Gradients (Navy Blue Theme) */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-[#0E173C]/[0.025] blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#0493B1]/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      {/* Ambient Subtle Geometric Accent Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none">
          <path d="M -100 200 C 300 100, 700 350, 1500 150" stroke="#0E173C" strokeWidth="1" strokeOpacity="0.12" />
          <path d="M -50 750 C 400 850, 900 650, 1550 800" stroke="#0493B1" strokeWidth="1" strokeOpacity="0.1" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* =============================================================== */}
        {/* 1. TOP HEADER (NAVY BLUE & WHITE THEME)                         */}
        {/* =============================================================== */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-18">
          
          {/* Foundation Badge with side rule lines */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
            <div className="w-8 sm:w-14 h-px bg-[#0E173C]/20" />
            <span className="px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[11px] sm:text-xs font-bold font-heading text-[#0E173C] tracking-widest uppercase shadow-xs">
              {foundationBadge || "OUR FOUNDATION"}
            </span>
            <div className="w-8 sm:w-14 h-px bg-[#0E173C]/20" />
          </div>

          {/* Main Section Heading */}
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-[#0E173C] tracking-tight leading-[1.15] mb-4">
            {foundationTitle || "What Defines VenturesNodes"}
          </h2>

          {/* Subtitle */}
          <p className="font-body text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {foundationSubtitle || "Three core principles that guide our thinking, actions, and the value we create for startups, enterprises, and public institutions."}
          </p>
        </div>

        {/* =============================================================== */}
        {/* 2. MIDDLE ROW: 2-COLUMN LAYOUT (PUZZLE + EXECUTIVE QUOTE)       */}
        {/* =============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-22 max-w-6xl mx-auto">
          
          {/* ------------------------------------------------------------- */}
          {/* LEFT COLUMN: 3D INTERLOCKING PUZZLE TRIAD                    */}
          {/* ------------------------------------------------------------- */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            
            {/* Subtle Circular Orbit Ring behind puzzle */}
            <div className="absolute w-[340px] sm:w-[410px] h-[340px] sm:h-[410px] rounded-full border border-[#0E173C]/10 pointer-events-none" />
            <div className="absolute w-[290px] sm:w-[350px] h-[290px] sm:h-[350px] rounded-full bg-radial from-[#0E173C]/5 via-[#0493B1]/5 to-transparent blur-2xl pointer-events-none" />

            {/* Interactive 3D Canvas */}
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
              className="relative w-full max-w-[420px] sm:max-w-[460px] h-[340px] sm:h-[380px] flex items-center justify-center cursor-pointer select-none"
              onClick={toggleAssembly}
              title="Click to Lock / Separate Joint"
            >
              {/* Snap Shockwave Ring */}
              <AnimatePresence>
                {isAssembled && (
                  <motion.div
                    key={`snap-shock-${snapEffectKey}`}
                    className="absolute pointer-events-none rounded-full border-2 border-[#0E173C]/40"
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

              {/* SVG Vector Canvas */}
              <svg 
                className="w-full h-full drop-shadow-[0_20px_45px_rgba(14,23,60,0.18)] overflow-visible"
                viewBox="0 0 400 370"
              >
                <defs>
                  {/* 3D Drop Shadow */}
                  <filter id="puzzle-drop-shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="12" stdDeviation="15" floodColor="#0E173C" floodOpacity="0.22"/>
                  </filter>

                  {/* 1. MISSION Gradient: Executive Deep Navy */}
                  <linearGradient id="grad-mission" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1B2B65"/>
                    <stop offset="100%" stopColor="#0E173C"/>
                  </linearGradient>

                  {/* 2. VISION Gradient: Sovereign Deep Cyan */}
                  <linearGradient id="grad-vision" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#067A94"/>
                    <stop offset="100%" stopColor="#0493B1"/>
                  </linearGradient>

                  {/* 3. VALUES Gradient: Royal Navy Sapphire */}
                  <linearGradient id="grad-values" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1E3A8A"/>
                    <stop offset="100%" stopColor="#0E173C"/>
                  </linearGradient>

                  {/* Bevel Highlight Overlay */}
                  <linearGradient id="puzzle-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32"/>
                    <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.08"/>
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.18"/>
                  </linearGradient>
                </defs>

                {/* ========================================================= */}
                {/* PIECE 1: MISSION (Top-Left, Deep Navy)                    */}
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
                  <path 
                    d={pathMission}
                    fill="url(#grad-mission)"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <path 
                    d={pathMission}
                    fill="url(#puzzle-bevel)"
                    pointerEvents="none"
                  />
                  
                  {/* Embossed Bullseye / Target Icon & Typography */}
                  <g pointerEvents="none">
                    <circle cx="80" cy="52" r="16" fill="rgba(255,255,255,0.18)" />
                    <circle cx="80" cy="52" r="11" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="80" cy="52" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
                    <circle cx="80" cy="52" r="2.5" fill="#FFFFFF" />
                    <path d="M 87 45 L 94 38" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                    <text 
                      x="80" 
                      y="86" 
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
                      y="104" 
                      fill="rgba(255,255,255,0.85)" 
                      fontSize="9.5" 
                      fontWeight="700" 
                      fontFamily="system-ui, sans-serif" 
                      textAnchor="middle" 
                      letterSpacing="0.8"
                      className="select-none"
                    >
                      PURPOSE &amp; EXECUTION
                    </text>
                  </g>
                </motion.g>

                {/* ========================================================= */}
                {/* PIECE 2: VISION (Top-Right, Sovereign Cyan)               */}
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
                  <path 
                    d={pathVision}
                    fill="url(#grad-vision)"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <path 
                    d={pathVision}
                    fill="url(#puzzle-bevel)"
                    pointerEvents="none"
                  />

                  {/* Embossed Telescope Icon & Typography */}
                  <g pointerEvents="none">
                    <circle cx="80" cy="52" r="16" fill="rgba(255,255,255,0.18)" />
                    {/* Telescope barrel */}
                    <path d="M 72 58 L 88 44 L 92 48 L 76 62 Z" fill="#FFFFFF" opacity="0.9" />
                    <line x1="88" y1="44" x2="94" y2="49" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Tripod legs */}
                    <line x1="74" y1="60" x2="68" y2="67" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <line x1="78" y1="56" x2="82" y2="67" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <line x1="76" y1="58" x2="75" y2="67" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                    <text 
                      x="80" 
                      y="86" 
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
                      y="104" 
                      fill="rgba(255,255,255,0.85)" 
                      fontSize="9.5" 
                      fontWeight="700" 
                      fontFamily="system-ui, sans-serif" 
                      textAnchor="middle" 
                      letterSpacing="0.8"
                      className="select-none"
                    >
                      STRATEGIC DIRECTION
                    </text>
                  </g>
                </motion.g>

                {/* ========================================================= */}
                {/* PIECE 3: VALUES (Bottom-Center, Royal Navy)               */}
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
                  <path 
                    d={pathValues}
                    fill="url(#grad-values)"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                  <path 
                    d={pathValues}
                    fill="url(#puzzle-bevel)"
                    pointerEvents="none"
                  />

                  {/* Embossed Handshake Icon & Typography */}
                  <g pointerEvents="none">
                    <circle cx="80" cy="58" r="16" fill="rgba(255,255,255,0.18)" />
                    <path 
                      d="M 69 57 L 76 51 C 77.5 49.5, 80 49.5, 81.5 51 L 84 53.5 L 87.5 50.5 C 89 49, 91.5 49, 93 50.5 L 90 55 L 85 61 L 78 61 Z" 
                      fill="none" 
                      stroke="#FFFFFF" 
                      strokeWidth="2.2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                    />
                    <path d="M 76 56 L 80 60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                    <text 
                      x="80" 
                      y="92" 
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
                      y="110" 
                      fill="rgba(255,255,255,0.85)" 
                      fontSize="9.5" 
                      fontWeight="700" 
                      fontFamily="system-ui, sans-serif" 
                      textAnchor="middle" 
                      letterSpacing="0.8"
                      className="select-none"
                    >
                      INTEGRITY &amp; TRUST
                    </text>
                  </g>
                </motion.g>

                {/* ========================================================= */}
                {/* CENTRAL JOINT: OFFICIAL VENTURESNODES LOGO EMBLEM         */}
                {/* ========================================================= */}
                <motion.g
                  initial={false}
                  animate={isAssembled ? {
                    scale: [1, 1.05, 1],
                    opacity: 1
                  } : {
                    scale: 0.85,
                    opacity: 0.5
                  }}
                  transition={{
                    duration: 2.5,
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
                    strokeWidth="2.5"
                    className="drop-shadow-lg"
                  />
                  <image 
                    href="/logo.png" 
                    x="183" 
                    y="163" 
                    width="34" 
                    height="34" 
                    preserveAspectRatio="xMidYMid meet" 
                  />
                </motion.g>

              </svg>
            </motion.div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* RIGHT COLUMN: EXECUTIVE QUOTE STATEMENT (NAVY & WHITE THEME)  */}
          {/* ------------------------------------------------------------- */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="relative pl-6 sm:pl-10 border-l-2 border-[#0E173C]/15 py-2 sm:py-4">
              
              {/* Elegant Double Quotation Mark in Navy */}
              <div className="text-4xl sm:text-5xl text-[#0E173C] font-serif leading-none mb-3 select-none">
                <svg className="w-10 h-10 text-[#0E173C] fill-current" viewBox="0 0 32 32">
                  <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H6.2c.6-2.4 2.1-4 3.8-4V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-7.8c.6-2.4 2.1-4 3.8-4V8z"/>
                </svg>
              </div>

              {/* The Master Statement Quote */}
              <blockquote className="font-heading text-2xl sm:text-3xl lg:text-[32px] text-[#0E173C] font-semibold leading-[1.38] tracking-tight">
                When <span className="font-black text-[#0493B1] italic">Vision</span> gives direction,{" "}
                <span className="font-black text-[#0E173C] italic">Mission</span> drives action, and{" "}
                <span className="font-black text-[#0E173C] italic">Values</span> build trust &mdash;{" "}
                <span className="italic font-bold text-[#0E173C]/80">together, they create</span>
                
                {/* Brand Badge in Navy Blue & White */}
                <div className="mt-4">
                  <span className="inline-block px-6 py-2.5 rounded-xl bg-[#0E173C] text-white font-black italic text-2xl sm:text-3xl lg:text-[34px] tracking-tight shadow-xl shadow-[#0E173C]/20 border border-white/20">
                    VenturesNodes.
                  </span>
                </div>
              </blockquote>

            </div>
          </div>

        </div>

        {/* =============================================================== */}
        {/* 3. BOTTOM ROW: THREE EXECUTIVE PILLAR CARDS (NAVY & WHITE)      */}
        {/* =============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          
          {/* ------------------------------------------------------------- */}
          {/* CARD 1: OUR MISSION                                          */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("mission")}
            className={`bg-white rounded-2xl sm:rounded-3xl p-7 sm:p-8 border shadow-[0_10px_30px_rgba(14,23,60,0.05)] relative overflow-hidden transition-all duration-300 cursor-pointer group ${
              activePillar === "mission" 
                ? "border-[#0E173C] ring-1 ring-[#0E173C]/20 shadow-xl" 
                : "border-slate-200/90 hover:border-[#0E173C]/40 hover:shadow-lg"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0E173C]" />

            {/* Header: Icon + PILLAR 01 badge */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C]/5 border border-[#0E173C]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0E173C] group-hover:text-white transition-all text-[#0E173C]">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full border border-[#0E173C]/15 bg-[#0E173C]/5 text-[10px] font-mono font-bold text-[#0E173C] uppercase tracking-wider mb-0.5">
                  PILLAR 01
                </span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-[#0E173C] tracking-tight">
                  OUR MISSION
                </h3>
              </div>
            </div>

            {/* Narrative Body */}
            <p className="font-body text-sm text-slate-600 leading-relaxed">
              {missionText}
            </p>
          </motion.div>

          {/* ------------------------------------------------------------- */}
          {/* CARD 2: OUR VISION                                           */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("vision")}
            className={`bg-white rounded-2xl sm:rounded-3xl p-7 sm:p-8 border shadow-[0_10px_30px_rgba(14,23,60,0.05)] relative overflow-hidden transition-all duration-300 cursor-pointer group ${
              activePillar === "vision" 
                ? "border-[#0E173C] ring-1 ring-[#0E173C]/20 shadow-xl" 
                : "border-slate-200/90 hover:border-[#0E173C]/40 hover:shadow-lg"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0493B1]" />

            {/* Header: Icon + PILLAR 02 badge */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C]/5 border border-[#0E173C]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0E173C] group-hover:text-white transition-all text-[#0E173C]">
                <Telescope className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full border border-[#0E173C]/15 bg-[#0E173C]/5 text-[10px] font-mono font-bold text-[#0E173C] uppercase tracking-wider mb-0.5">
                  PILLAR 02
                </span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-[#0E173C] tracking-tight">
                  OUR VISION
                </h3>
              </div>
            </div>

            {/* Narrative Body */}
            <p className="font-body text-sm text-slate-600 leading-relaxed">
              {visionText}
            </p>
          </motion.div>

          {/* ------------------------------------------------------------- */}
          {/* CARD 3: OUR VALUES                                           */}
          {/* ------------------------------------------------------------- */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActivePillar("values")}
            className={`bg-white rounded-2xl sm:rounded-3xl p-7 sm:p-8 border shadow-[0_10px_30px_rgba(14,23,60,0.05)] relative overflow-hidden transition-all duration-300 cursor-pointer group ${
              activePillar === "values" 
                ? "border-[#0E173C] ring-1 ring-[#0E173C]/20 shadow-xl" 
                : "border-slate-200/90 hover:border-[#0E173C]/40 hover:shadow-lg"
            }`}
          >
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0E173C]" />

            {/* Header: Icon + PILLAR 03 badge */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C]/5 border border-[#0E173C]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0E173C] group-hover:text-white transition-all text-[#0E173C]">
                <Handshake className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full border border-[#0E173C]/15 bg-[#0E173C]/5 text-[10px] font-mono font-bold text-[#0E173C] uppercase tracking-wider mb-0.5">
                  PILLAR 03
                </span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-[#0E173C] tracking-tight">
                  OUR VALUES
                </h3>
              </div>
            </div>

            {/* Narrative Body */}
            <p className="font-body text-sm text-slate-600 leading-relaxed">
              {valuesText}
            </p>
          </motion.div>

        </div>

        {/* =============================================================== */}
        {/* 4. BOTTOM FOOTER TAGLINE (NAVY & WHITE)                         */}
        {/* =============================================================== */}
        <div className="mt-14 sm:mt-18 flex items-center justify-center gap-3 sm:gap-6 text-center">
          <div className="w-10 sm:w-16 h-px bg-[#0E173C]/20" />
          <p className="font-heading text-sm sm:text-base md:text-lg font-bold italic text-[#0E173C]">
            Different principles. One purpose.{" "}
            <span className="text-[#0E173C] font-black">Building better business futures.</span>
          </p>
          <div className="w-10 sm:w-16 h-px bg-[#0E173C]/20" />
        </div>

      </div>
    </section>
  );
};

export default MissionVisionTarget;
