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
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Interactive 3D Perspective Tilt on Mouse Move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 120, mass: 0.8 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Subtle realistic 3D perspective rotation (max +/- 6 degrees)
  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);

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
      {/* 3D Animated Character Video (Man in green sweater with glasses thinking, head tilting, chin tapping, breathing, specular sheen) */}
      <div className={`relative w-full ${maxWidth} aspect-square mx-auto flex items-center justify-center overflow-hidden rounded-2xl bg-white shadow-xl shadow-[#0E173C]/10 border border-[#0E173C]/10`}>
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
          onEnded={() => {
            if (videoRef.current) {
              videoRef.current.currentTime = 0;
              videoRef.current.play().catch(() => {});
            }
          }}
          poster="/faq-man-question.png"
          className="w-full h-full object-cover pointer-events-none"
        >
          <source src="/faq-man-question.mp4" type="video/mp4" />
        </video>
      </div>
    </motion.div>
  );
};

