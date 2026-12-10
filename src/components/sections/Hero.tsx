"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, 
  X, 
  ArrowRight, 
  Maximize2,
  RotateCcw,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface HeroProps {
  data?: {
    hero?: {
      badge?: string;
      headlinePrefix?: string;
      headlineHighlight?: string;
      establishLabel?: string;
      establishYear?: string;
      typewriterWords?: string[];
      heroStats?: Array<{ value: string; suffix?: string; label: string }>;
      title?: string;
      description?: string;
      primaryBtnText?: string;
      primaryBtnLink?: string;
      secondaryBtnText?: string;
      secondaryBtnLink?: string;
      image?: string;
      carouselImages?: string[];
      videoUrl?: string;
      videoId?: string;
    };
  };
}

export const Hero = ({ data }: HeroProps) => {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // High-impact startup narrative description
  const narrative = data?.hero?.description && data.hero.description.length < 180
    ? data.hero.description
    : "Bridging high-potential Indian founders with non-dilutive sovereign capital, bank-grade DPR financial modeling, and 190+ accredited incubators.";

  const handleOpenConsultation = () => {
    openServiceApplyModal({
      serviceTitle: "Executive Founder Consultation",
      category: "Advisory"
    });
  };

  // Official Startup India & Seed Fund Scheme demo video (supports uploaded MP4/WebM or YouTube)
  const defaultVideoId = data?.hero?.videoId || "t29Hp22H7B0";
  const uploadedVideoUrl = data?.hero?.videoUrl?.trim() || "";
  const isUploadedVideo =
    uploadedVideoUrl.length > 0 &&
    (uploadedVideoUrl.startsWith("/") ||
      /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(uploadedVideoUrl));
  const embedUrl = `https://www.youtube-nocookie.com/embed/${defaultVideoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  const carouselImages =
    data?.hero?.carouselImages && data.hero.carouselImages.length > 0
      ? data.hero.carouselImages
      : [
          data?.hero?.image || "/hero-showcase.webp",
          "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop",
        ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (isPlayingInline || isModalOpen || carouselImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlayingInline, isModalOpen, carouselImages.length]);

  const headlinePrefix = data?.hero?.headlinePrefix || "We Are";
  const headlineHighlight = data?.hero?.headlineHighlight || "Institutional";
  const establishLabel = data?.hero?.establishLabel || "Establish";
  const establishYear = data?.hero?.establishYear || "2026";
  const heroStats = data?.hero?.heroStats && data.hero.heroStats.length > 0
    ? data.hero.heroStats
    : [
        { value: "1-on-1", suffix: "", label: "Dedicated Advisory" },
        { value: "190", suffix: "+", label: "Incubator Hubs" },
        { value: "100", suffix: "%", label: "Equity Retained" },
      ];

  // Typewriter dynamic headline rotation matching VenturesNodes core offerings
  const typewriterWords =
    data?.hero?.typewriterWords && data.hero.typewriterWords.length > 0
      ? data.hero.typewriterWords
      : [
          "Startup Advisory",
          "Sovereign Grants",
          "Non-Dilutive Capital",
          "Corporate Advisory",
          "Bank-Grade DPR Hub",
          "ROC & Tax Compliances",
          "AI & Digital Solutions",
        ];

  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState(typewriterWords[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typewriterWords[wordIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentWord.length) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }, 75);
      } else {
        // Word is finished typing, pause for 2.2 seconds
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length - 1));
        }, 40);
      } else {
        // Word is completely deleted, advance to next word
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % typewriterWords.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <>
      {/* 
        Hero Section with optimized top padding to cleanly clear the floating capsule navbar
      */}
      <section className="relative bg-[#0E173C] text-white pt-36 sm:pt-40 lg:pt-44 xl:pt-44 pb-14 sm:pb-20 overflow-hidden">
        
        {/* Subtle Ambient White Lighting Glows */}
        <div className="absolute top-0 left-1/4 -translate-y-1/2 w-[750px] h-[550px] bg-gradient-to-br from-white/10 via-white/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-0 w-[550px] h-[550px] bg-white/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-[#0E173C] pointer-events-none" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ============================================================= */}
          {/* HERO TOP ROW: 2-COLUMN TYPOGRAPHIC HEADER & STATS COUNTER      */}
          {/* ============================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 sm:mb-14 lg:mb-16">
            
            {/* Left Column: Big Headline with Establish 2020 Lockup */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 xl:col-span-7 flex flex-col items-start"
            >
              {/* Line 1: We Are Institutional */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[66px] font-black font-heading tracking-tight text-white leading-[1.08] whitespace-normal sm:whitespace-nowrap">
                {headlinePrefix} <span className="underline decoration-white/40 decoration-4 underline-offset-8">{headlineHighlight}</span>
              </h1>

              {/* Line 2: Establish 2026 + Dynamic Typewriter Bold Heading */}
              <div className="flex items-baseline gap-3 sm:gap-5 mt-1.5 sm:mt-2.5">
                <div className="flex flex-col text-left shrink-0">
                  <span className="text-[10px] sm:text-xs text-white/70 font-mono tracking-widest uppercase font-semibold">
                    {establishLabel}
                  </span>
                  <span className="text-base sm:text-xl lg:text-2xl font-black text-white font-heading tracking-tight leading-tight">
                    {establishYear}
                  </span>
                </div>

                <span className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[66px] font-black font-heading tracking-tight text-white leading-none whitespace-normal sm:whitespace-nowrap inline-flex items-baseline min-h-[1.15em]">
                  <span>{displayText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    className="inline-block w-[3px] sm:w-[4px] lg:w-[5px] h-[0.75em] bg-white ml-1.5 sm:ml-2 align-baseline rounded-full shadow-[0_0_12px_rgba(255,255,255,0.85)] shrink-0"
                  />
                </span>
              </div>
            </motion.div>

            {/* Right Column: Narrative Paragraph + 3-Stat Counter Strip */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              className="lg:col-span-5 xl:col-span-5 flex flex-col justify-end"
            >
              {/* Narrative Statement */}
              <p className="text-white/80 text-sm sm:text-base lg:text-[15.5px] leading-relaxed font-body mb-5 lg:mb-6 max-w-lg">
                {narrative}
              </p>

              {/* 3 Horizontal Credibility Indicators */}
              <div className="flex items-center gap-6 sm:gap-8 lg:gap-10 pt-4 border-t border-white/15">
                {heroStats.map((stat, sIdx) => (
                  <React.Fragment key={stat.label}>
                    {sIdx > 0 && <div className="w-px h-10 bg-white/20" />}
                    <div>
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight flex items-baseline gap-0.5">
                        <span>{stat.value}</span>
                        {stat.suffix && (
                          <span className="text-white font-bold text-xl sm:text-2xl">{stat.suffix}</span>
                        )}
                      </div>
                      <div className="text-[11px] sm:text-xs text-white/70 font-medium mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

          </div>

          {/* ============================================================= */}
          {/* HERO CENTERPIECE: WIDE CINEMATIC MEDIA CARD WITH VIDEO EMBED   */}
          {/* ============================================================= */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.25 }}
            className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.35/1] rounded-[24px] sm:rounded-[36px] lg:rounded-[44px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)] border border-white/15 bg-black group select-none"
          >
            {/* State A: Inline Video Player is Active */}
            {isPlayingInline ? (
              <div className="relative w-full h-full bg-black">
                {isUploadedVideo ? (
                  <video
                    src={uploadedVideoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <iframe
                    className="w-full h-full"
                    src={embedUrl}
                    title="Startup India Official Seed Fund Scheme & Advisory Briefing"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}

                {/* Floating Top Controls over active video */}
                <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E173C]/80 backdrop-blur-md text-white text-xs font-semibold hover:bg-[#0E173C] transition-all border border-white/20"
                    title="Fullscreen Modal"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-white" />
                    <span className="hidden sm:inline">Maximize</span>
                  </button>
                  <button
                    onClick={() => setIsPlayingInline(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0E173C]/80 backdrop-blur-md text-white text-xs font-semibold hover:bg-[#0E173C] transition-all border border-white/20"
                    title="Return to Cover"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-white/80" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>
            ) : (
              /* State B: Cinematic Poster Image with Pulsing Play Button */
              <div 
                className="relative w-full h-full cursor-pointer"
                onClick={() => setIsPlayingInline(true)}
              >
                {/* Background High-Resolution Carousel Images */}
                <img
                  src={carouselImages[currentSlide]}
                  alt="VenturesNodes Executive Startup Advisory Team Collaborating"
                  className="w-full h-full object-cover object-center transition-all duration-700"
                />

                {/* Carousel Controls (Prev / Next & Dots) */}
                {carouselImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
                      }}
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/40 hover:bg-[#0E173C] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
                      }}
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/40 hover:bg-[#0E173C] text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/15"
                    >
                      {carouselImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Go to slide ${idx + 1}`}
                          onClick={() => setCurrentSlide(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            currentSlide === idx ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Cinematic Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E173C]/80 via-black/25 to-black/30 pointer-events-none group-hover:opacity-90 transition-opacity duration-300" />

                {/* Central Floating Circular Play Button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-white text-[#0E173C] flex items-center justify-center shadow-[0_12px_45px_rgba(255,255,255,0.4)] group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                    {/* Subtle outer pulsing ping wave */}
                    <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-30 pointer-events-none" />
                    <span className="absolute -inset-2.5 rounded-full border border-white/40 pointer-events-none" />
                    
                    {/* Play Triangle Icon */}
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-[#0E173C] text-[#0E173C] ml-1 drop-shadow-sm" />
                  </div>

                  {/* Tiny Floating Subtitle */}
                  <span className="mt-3 text-xs sm:text-sm font-heading font-bold text-white tracking-wider uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] opacity-95 group-hover:opacity-100 transition-opacity">
                    Watch Startup Demo Video
                  </span>
                </div>

                {/* Bottom Floating Pill CTA Overlay */}
                <div className="absolute bottom-5 sm:bottom-7 left-6 sm:left-10 z-20 flex items-center gap-3">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenConsultation();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E173C] text-xs sm:text-sm font-bold font-heading shadow-lg hover:bg-white/90 transition-all active:scale-95"
                  >
                    <span>Book Free Advisory Call</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0E173C]" />
                  </button>
                </div>

                {/* Top-Right Badge: Live Briefing Indicator */}
                <div className="absolute top-5 right-6 sm:top-7 sm:right-8 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E173C]/80 backdrop-blur-md border border-white/20 text-xs text-white">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="font-mono text-[11px] font-semibold tracking-wide uppercase">Startup India Guide</span>
                </div>
              </div>
            )}

          </motion.div>

        </div>

      </section>

      {/* Video Modal Player (Cinematic Overlay) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl bg-[#0E173C] rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0E173C]/80 text-white flex items-center justify-center hover:bg-[#0E173C] transition-colors border border-white/20"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={embedUrl}
                  title="VenturesNodes Startup Briefing Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
