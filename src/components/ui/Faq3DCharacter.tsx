"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Faq3DCharacterProps {
  className?: string;
  maxWidth?: string;
}

export const Faq3DCharacter = ({ 
  className = "",
  maxWidth = "w-full max-w-[440px]"
}: Faq3DCharacterProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Interactive 3D Perspective Tilt on Mouse Move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 120, mass: 0.8 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Subtle realistic 3D perspective rotation (max +/- 5 degrees)
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative w-full flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* Modern FAQ Illustration Card */}
      <div className={`relative w-full ${maxWidth} aspect-[4/3] sm:aspect-square mx-auto flex items-center justify-center overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#0E173C]/10 border border-[#0E173C]/10 p-6 sm:p-8 group hover:shadow-2xl hover:border-[#0E173C]/20 transition-all duration-300`}>
        <img
          src="/faq-illustration.png?v=20261117_faq"
          alt="Frequently Asked Questions - VenturesNodes"
          className="w-full h-full object-contain pointer-events-none select-none transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </motion.div>
  );
};


