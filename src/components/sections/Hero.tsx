"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, ShieldCheck, Sparkles, Award, TrendingUp, PhoneCall, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface HeroProps {
  data?: {
    hero?: {
      badge?: string;
      title?: string;
      description?: string;
      primaryBtnText?: string;
      primaryBtnLink?: string;
      secondaryBtnText?: string;
      secondaryBtnLink?: string;
      image?: string;
    };
  };
}

export const Hero = ({ data }: HeroProps) => {
  const badge = data?.hero?.badge || "India's Dedicated Startup Advisory";
  const title = data?.hero?.title || "Accelerate Your Venture with Dedicated Scheme Advisory";
  const description = data?.hero?.description || "VenturesNodes provides hands-on startup consulting, government scheme navigation, DPIIT recognition, and compliance support designed to help early-stage Indian founders build on solid foundations.";
  const primaryBtnText = data?.hero?.primaryBtnText || "Book Free Consultation";
  const secondaryBtnText = data?.hero?.secondaryBtnText || "Check Grant Eligibility";
  const secondaryBtnLink = data?.hero?.secondaryBtnLink || "/eligibility";

  const titleWords = title.split(" ");

  const containerVariant: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const fadeUpVariant: any = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const handleBookConsultation = (e: React.MouseEvent) => {
    e.preventDefault();
    openServiceApplyModal({
      serviceTitle: "Executive Strategy Consultation",
      category: "Advisory"
    });
  };

  return (
    <section className="relative min-h-[95vh] flex items-center bg-[linear-gradient(135deg,rgba(4,147,177,0.75)_0%,rgba(14,23,60,0.96)_40%,rgba(37,33,34,0.98)_100%)] pt-32 sm:pt-36 lg:pt-40 pb-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0493B1]/25 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#0493B1]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#0E173C]/60 rounded-full blur-[110px] pointer-events-none" />

      <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
        
        {/* Left Content Area */}
        <motion.div 
          variants={containerVariant}
          initial="hidden"
          animate="show"
          className="lg:col-span-7 flex flex-col gap-6 max-w-3xl"
        >
          {/* Trust Badge */}
          <motion.div variants={fadeUpVariant} className="flex items-center gap-3">
            <span className="w-8 h-1.5 rounded-full bg-primary" />
            <span className="text-[#38D2F0] font-heading font-bold tracking-[0.18em] uppercase text-xs md:text-sm">
              {badge}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUpVariant} className="text-[38px] sm:text-[48px] md:text-[58px] lg:text-[66px] font-bold text-white leading-[1.08] tracking-tight font-heading">
            {titleWords.map((word: string, i: number, arr: string[]) => (
              <span key={i} className={i >= arr.length - 2 ? "text-transparent bg-clip-text bg-gradient-to-r from-[#38D2F0] via-cyan-100 to-white" : ""}>
                {word}{" "}
              </span>
            ))}
          </motion.h1>

          {/* Description */}
          <motion.p variants={fadeUpVariant} className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed font-body">
            {description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button 
              onClick={handleBookConsultation}
              className="btn-primary group inline-flex justify-center items-center py-4 px-8 text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all cursor-pointer !rounded-xl"
            >
              <PhoneCall className="w-4 h-4 mr-2" />
              <span>{primaryBtnText}</span>
              <ArrowRight className="inline-block w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </button>

            <Link 
              href={secondaryBtnLink} 
              className="btn-outline group border-white/20 text-white hover:border-white hover:bg-white/10 inline-flex justify-center items-center py-4 px-8 text-sm font-bold !rounded-xl transition-all"
            >
              <TrendingUp className="w-4 h-4 mr-2 text-primary" />
              <span>{secondaryBtnText}</span>
            </Link>
          </motion.div>

          {/* Genuine Transparency & Commitment Strip */}
          <motion.div variants={fadeUpVariant} className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-slate-300">
            <div>
              <div className="text-base sm:text-lg font-extrabold text-white font-heading">1-on-1 Advisory</div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium">Dedicated Scheme Guide</div>
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold text-emerald-400 font-heading">100% Genuine</div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium">Official Ministry Standards</div>
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold text-blue-300 font-heading">End-to-End</div>
              <div className="text-[11px] sm:text-xs text-slate-400 font-medium">Filing & Compliance Care</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Area: Interactive Executive Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Visual Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(4,147,177,0.2)] border border-[#0493B1]/30 bg-gradient-to-b from-[#0E173C]/95 via-[#0E173C]/90 to-[#252122]/95 p-7 text-white space-y-6 backdrop-blur-xl">
            
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-[#38D2F0] flex items-center justify-center font-bold border border-primary/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white text-base">Startup Advisory Desk</h4>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Advisors Available
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-white/10 text-slate-300">
                Online &amp; In-Person
              </span>
            </div>

            {/* Scheme Highlights Mini Matrix */}
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Startup India Seed Fund (SISFS)
                </span>
                <span className="font-bold text-white">Up to ₹50 Lakhs</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> RKVY RAFTAAR Agri Grant
                </span>
                <span className="font-bold text-white">Up to ₹50 Lakhs</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300 font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> PMEGP & MSME Subsidies
                </span>
                <span className="font-bold text-white">Up to 35% Subsidy</span>
              </div>
            </div>

            {/* Fast Action Lead Trigger */}
            <div className="pt-2">
              <button
                onClick={handleBookConsultation}
                className="btn-primary w-full !py-4 !rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-all cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Schedule 1-on-1 Confidential Strategy Call</span>
              </button>
              <div className="text-[11px] text-slate-400 text-center mt-3 flex items-center justify-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>No cost • Tailored grant eligibility matching</span>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};