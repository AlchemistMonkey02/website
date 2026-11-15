"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const emptySubscribe = () => () => {};

/**
 * Determines whether the element (or its closest colored parent) is a dark / navy blue surface
 */
const isDarkSurface = (target: HTMLElement | null): boolean => {
  if (!target || typeof target.closest !== "function") return false;

  // 1. Direct class checks for dark sections or dark elements
  const darkContainer = target.closest(
    "footer, header .bg-secondary, [data-theme='dark'], .section-dark, .bg-secondary, .btn-primary, [class*='bg-[#0E173C]'], [class*='bg-[#07111D]'], [class*='bg-black'], [class*='bg-slate-950'], [class*='bg-slate-900']"
  );

  // Check if target is inside an explicit light/white inner container inside the dark surface
  const lightContainer = target.closest(
    ".bg-white, [class*='bg-white'], .btn-secondary, [class*='bg-slate-50'], [class*='bg-slate-100']"
  );

  if (darkContainer && lightContainer) {
    // If the light container is inside the dark container and contains the target, light wins
    if (darkContainer.contains(lightContainer) && lightContainer.contains(target)) {
      return false;
    }
  }

  if (darkContainer) {
    return true;
  }

  // 2. Computed background color walk-up if not resolved by classes
  let el: HTMLElement | null = target;
  while (el && el !== document.body && el !== document.documentElement) {
    const bg = window.getComputedStyle(el).backgroundColor;
    if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") {
      const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
      if (match) {
        const r = parseInt(match[1], 10);
        const g = parseInt(match[2], 10);
        const b = parseInt(match[3], 10);
        const a = match[4] !== undefined ? parseFloat(match[4]) : 1;
        if (a > 0.35) {
          // HSP luminance formula: Y = 0.299*R + 0.587*G + 0.114*B
          const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
          return luminance < 128;
        }
      }
    }
    el = el.parentElement;
  }

  return false;
};

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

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
    const updateTargetState = (target: HTMLElement | null) => {
      if (!target || typeof target.closest !== "function") return;

      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, select, [role='button'], .cursor-pointer, [data-know-more-trigger], [data-apply-trigger]")
      );
      setIsHovering(isInteractive);
      setIsDarkBg(isDarkSurface(target));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      updateTargetState(target);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      updateTargetState(target);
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

  // Colors depending on background:
  // On White/Light background: Navy Blue (#0E173C) pointer
  // On Navy Blue/Dark background: Pure White (#FFFFFF) pointer
  const ringBorderColor = isDarkBg
    ? (isHovering ? "#FFFFFF" : "rgba(255, 255, 255, 0.65)")
    : (isHovering ? "#0E173C" : "rgba(14, 23, 60, 0.45)");

  const ringBackgroundColor = isDarkBg
    ? (isHovering ? "rgba(255, 255, 255, 0.16)" : "transparent")
    : (isHovering ? "rgba(14, 23, 60, 0.08)" : "transparent");

  const ringBoxShadow = isDarkBg
    ? (isHovering ? "0 0 18px rgba(255, 255, 255, 0.45), inset 0 0 8px rgba(255, 255, 255, 0.15)" : "0 0 10px rgba(255, 255, 255, 0.25)")
    : (isHovering ? "0 0 16px rgba(14, 23, 60, 0.25)" : "0 0 8px rgba(14, 23, 60, 0.12)");

  const dotBackgroundColor = isDarkBg ? "#FFFFFF" : "#0E173C";
  const dotBoxShadow = isDarkBg
    ? (isHovering ? "0 0 12px rgba(255, 255, 255, 0.95)" : "0 0 6px rgba(255, 255, 255, 0.7)")
    : (isHovering ? "0 0 8px rgba(14, 23, 60, 0.4)" : "none");

  return (
    <div className="custom-cursor-wrapper pointer-events-none select-none">
      {/* Outer Luxury Follower Ring - ALWAYS on top of all modals (z-[99999999]) */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none rounded-full border-[1.5px] transition-colors duration-200"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99999998,
          borderColor: ringBorderColor,
          backgroundColor: ringBackgroundColor,
          boxShadow: ringBoxShadow,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.45 : 1,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      />

      {/* Inner Precision Center Dot - ALWAYS on top of all modals (z-[99999999]) */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full pointer-events-none transition-colors duration-200"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          zIndex: 99999999,
          backgroundColor: dotBackgroundColor,
          boxShadow: dotBoxShadow,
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
