"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Framer Motion values for mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for cursor trail lag effect
  const dotSpringConfig = { stiffness: 900, damping: 40, mass: 0.1 };
  const ringSpringConfig = { stiffness: 280, damping: 24, mass: 0.4 };

  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  const ringX = useSpring(mouseX, ringSpringConfig);
  const ringY = useSpring(mouseY, ringSpringConfig);

  useEffect(() => {
    setIsMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || typeof target.closest !== "function") return;
      
      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, select, [role='button'], .cursor-pointer, [data-know-more-trigger], [data-apply-trigger]")
      );

      setIsHovering(isInteractive);
    };

    const handleFocus = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("focus", handleFocus);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isMounted) return null;

  return (
    <div className="custom-cursor-wrapper pointer-events-none select-none">
      {/* Outer Luxury Follower Ring - ALWAYS on top of all modals (z-[99999999]) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none rounded-full border-[1.5px]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99999998,
          borderColor: isHovering ? "#38D2F0" : "#0493B1",
          backgroundColor: isHovering ? "rgba(4, 147, 177, 0.16)" : "transparent",
          boxShadow: isHovering 
            ? "0 0 18px rgba(56, 210, 240, 0.5), inset 0 0 8px rgba(4, 147, 177, 0.2)" 
            : "0 0 8px rgba(4, 147, 177, 0.35)",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.45 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />

      {/* Inner Precision Center Dot - ALWAYS on top of all modals (z-[99999999]) */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99999999,
          backgroundColor: isHovering ? "#38D2F0" : "#0493B1",
          boxShadow: "0 0 8px rgba(56, 210, 240, 0.85)",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.6 : 1,
        }}
        transition={{ duration: 0.12, ease: "easeOut" }}
      />
    </div>
  );
};
