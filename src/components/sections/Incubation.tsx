"use client";

import { motion } from "framer-motion";
import { 
  Building2, 
  Target, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  MapPin,
  TrendingUp,
  Compass
} from "lucide-react";
import Link from "next/link";

interface IncubationProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    aboutUsTitle?: string;
    aboutUsSubtitle?: string;
    aboutUs?: string;
    missionTitle?: string;
    missionSubtitle?: string;
    mission?: string;
    visionTitle?: string;
    visionSubtitle?: string;
    vision?: string;
    ctaText?: string;
    ctaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
  } | null;
}

export const Incubation = ({ data }: IncubationProps) => {
  const subtitle = data?.subtitle || "About VenturesNodes";
  const title = data?.title || "The Institutional Support Ecosystem for Startups & MSMEs";
  const description = data?.description || 
    "India's dedicated executive consultancy bridging ambitious entrepreneurs with non-dilutive sovereign capital, statutory corporate structuring, and bank-grade DPRs.";

  const aboutUsTitle = data?.aboutUsTitle || "About Us";
  const aboutUsSubtitle = data?.aboutUsSubtitle || "Architecting Bharat's Sovereign Growth";
  const aboutUs = data?.aboutUs || 
    "VenturesNodes is India's dedicated MSME and startup business consulting firm. Based in Jaipur and serving founders across all 28 states, we replace fragmented agents with chartered financial engineering, DPIIT alignment, and verified incubator routing.";

  const missionTitle = data?.missionTitle || "Our Mission";
  const missionSubtitle = data?.missionSubtitle || "Democratizing Non-Dilutive Capital";
  const mission = data?.mission || 
    "To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding, bank-grade DPR approval, and statutory compliance without surrendering promoter equity.";

  const visionTitle = data?.visionTitle || "Our Vision";
  const visionSubtitle = data?.visionSubtitle || "India's Most Trusted Advisory Firm";
  const vision = data?.vision || 
    "To be India's most trusted executive startup advisory firm, recognized for research-driven financial modeling, statutory transparency, ethical pricing, and seamless pan-India incubator alignment.";

  const ctaText = data?.ctaText || "Schedule Consultation";
  const ctaLink = data?.ctaLink || "/contact";
  const secondaryCtaText = data?.secondaryCtaText || "Explore All Services";
  const secondaryCtaLink = data?.secondaryCtaLink || "/services";

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50/60 via-white to-slate-50/60 relative overflow-hidden border-y border-slate-100" id="about-us">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-100/25 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 1, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary font-heading font-bold uppercase tracking-[0.16em] text-xs">
              {subtitle}
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-secondary leading-[1.15] tracking-tight mb-5"
          >
            {title}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg leading-relaxed font-body"
          >
            {description}
          </motion.p>
        </div>

        {/* 3 Harmonious Pillars Grid: About Us | Our Mission | Our Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* Card 1: About Us / Who We Are */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between bg-white rounded-[26px] p-7 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_rgba(11,37,76,0.04)] hover:shadow-[0_20px_45px_rgba(11,37,76,0.09)] hover:border-blue-300 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0493B1] to-[#0E173C]" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                  <Building2 className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold font-heading uppercase px-3 py-1 rounded-full bg-blue-50/80 text-primary border border-blue-100 tracking-wider">
                  Who We Are
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary mb-1">
                {aboutUsTitle}
              </h3>
              <p className="text-xs font-semibold text-primary font-heading uppercase tracking-wide mb-3.5">
                {aboutUsSubtitle}
              </p>
              
              <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-body">
                {aboutUs}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Pan-India Reach Across All 28 States</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Headquartered in Mansarovar, Jaipur</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                <span>Full-Spectrum 55+ Business Services</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Our Mission */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-between bg-white rounded-[26px] p-7 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_rgba(11,37,76,0.04)] hover:shadow-[0_20px_45px_rgba(11,37,76,0.09)] hover:border-emerald-300 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-[#0493B1]" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold font-heading uppercase px-3 py-1 rounded-full bg-emerald-50/80 text-emerald-700 border border-emerald-100 tracking-wider">
                  Core Purpose
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary mb-1">
                {missionTitle}
              </h3>
              <p className="text-xs font-semibold text-emerald-700 font-heading uppercase tracking-wide mb-3.5">
                {missionSubtitle}
              </p>
              
              <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-body">
                {mission}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Non-Dilutive Sovereign Capital</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Founder Equity Dilution</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bank-Grade Detailed Project Reports (DPRs)</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Our Vision */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col justify-between bg-white rounded-[26px] p-7 sm:p-8 border border-slate-200/90 shadow-[0_10px_30px_rgba(11,37,76,0.04)] hover:shadow-[0_20px_45px_rgba(11,37,76,0.09)] hover:border-sky-300 transition-all duration-300 relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0493B1] via-[#0E173C] to-[#252122]" />
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold font-heading uppercase px-3 py-1 rounded-full bg-sky-50/80 text-sky-700 border border-sky-100 tracking-wider">
                  Long-Term Impact
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary mb-1">
                {visionTitle}
              </h3>
              <p className="text-xs font-semibold text-sky-700 font-heading uppercase tracking-wide mb-3.5">
                {visionSubtitle}
              </p>
              
              <p className="text-slate-600 text-sm sm:text-[14.5px] leading-relaxed font-body">
                {vision}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Tier-1 Accredited Incubator Network</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>100% Ethical & Transparent Process</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                <span>1-on-1 Dedicated Specialist Handholding</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Executive Trust & Action Banner */}
        <motion.div
          initial={{ opacity: 1, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 md:mt-16 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center shrink-0 hidden sm:flex">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold font-heading text-secondary">
                Looking for sovereign grant eligibility or corporate structuring?
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 font-body mt-0.5">
                Schedule a direct 1-on-1 feasibility consultation with our senior advisory team in Jaipur or online.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
            <Link 
              href={ctaLink} 
              className="btn-primary flex items-center justify-center text-sm font-semibold whitespace-nowrap px-6 py-3"
              aria-label="Schedule Consultation with VenturesNodes"
            >
              {ctaText} <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
            
            <Link 
              href={secondaryCtaLink} 
              className="btn-secondary flex items-center justify-center text-sm font-semibold whitespace-nowrap px-6 py-3"
              aria-label="Explore All 55+ Business Services"
            >
              {secondaryCtaText}
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
