"use client";

import React from "react";
import Image from "next/image";
import { 
  Scale, 
  CheckCircle2, 
  ArrowRight
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Institutional Expertise",
    description: "Senior chartered financial analysts, former ministry committee reviewers, and veteran tech architects providing deep regulatory, legal, and software mastery."
  },
  {
    number: "02",
    title: "Customized High-Impact Solutions",
    description: "Bespoke bank-grade DPRs, tailored AI workflow architectures, and milestone-linked budgets engineered uniquely for your venture—zero generic templates."
  },
  {
    number: "03",
    title: "Continuous Innovation & Modern Tech",
    description: "Harnessing sovereign funding intelligence, custom LLM pipelines, autonomous voice bots, and high-availability cloud systems to future-proof operations."
  },
  {
    number: "04",
    title: "Flawless End-to-End Execution",
    description: "From 36-point diagnostic audits to simulated mock jury defenses, 190+ incubator routing, production deployment, and subsequent tranche release dockets."
  },
  {
    number: "05",
    title: "Measurable Business Outcomes",
    description: "Dedicated focus on securing non-dilutive capital, safeguarding 100% promoter equity, streamlining statutory compliance, and accelerating time-to-market."
  }
];

interface WhyChooseUsProps {
  data?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    comparisons?: unknown[];
  };
}

export const WhyChooseUs = ({ data }: WhyChooseUsProps) => {
  const badge = data?.badge || "THE INTEGRITY DIFFERENCE";
  const title = data?.title || "Why Indian Founders Choose VenturesNodes Over Traditional Brokers";
  const subtitle = data?.subtitle || "The government grant and MSME advisory landscape is crowded with middlemen and generic agents. Here is how our institutional advisory methodology protects your business and maximizes sanction probability.";

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[400px] bg-[#0E173C]/2 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#0E173C]/2 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading shadow-2xs">
            <Scale className="w-4 h-4 text-[#0E173C]" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.15] mb-4 text-[#0E173C]">
            <span>{title}</span>
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* 2-Column Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          
          {/* Left Column: 3D Blue Question Mark & Thinking 3D Mascot */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            {/* Ambient Background Aura */}
            <div className="absolute w-[90%] h-[90%] bg-radial-gradient from-[#0E173C]/5 via-white to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[540px] flex flex-col items-center justify-center">
              <Image
                src="/why-choose-3d.png"
                alt="Why Choose VenturesNodes"
                width={650}
                height={790}
                priority
                className="w-full h-auto max-h-[500px] sm:max-h-[560px] lg:max-h-[600px] object-contain select-none pointer-events-none drop-shadow-[0_12px_28px_rgba(14,23,60,0.09)]"
              />
              {/* Natural Floor Contact Shadow */}
              <div className="w-[78%] h-4 -mt-2 bg-slate-900/12 blur-md rounded-full pointer-events-none" />
            </div>

          </div>

          {/* Right Column: 5 Executive Strategic Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="space-y-4 sm:space-y-5">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.number} className="group text-left">
                  
                  {/* Executive Capsule Bar */}
                  <div className="w-full max-w-[540px] flex items-center justify-between gap-3 sm:gap-4 bg-[#0E173C] text-white rounded-full p-2 pr-5 shadow-[0_4px_16px_rgba(14,23,60,0.20)] hover:shadow-[0_8px_24px_rgba(14,23,60,0.32)] hover:translate-x-1.5 transition-all duration-300 border border-white/20">
                    
                    <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                      {/* Circle Number Badge */}
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-[#0E173C] font-heading font-black flex items-center justify-center text-xs sm:text-sm shadow-[0_2px_6px_rgba(0,0,0,0.12)] shrink-0 group-hover:scale-105 transition-transform">
                        {item.number}
                      </div>

                      {/* Feature Title inside Pill */}
                      <h3 className="font-heading font-bold text-xs sm:text-[14.5px] tracking-wide text-white select-none truncate">
                        {item.title}
                      </h3>
                    </div>

                    {/* Subtle Right Indicator Arrow */}
                    <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-white/90 shrink-0 group-hover:bg-white group-hover:text-[#0E173C] transition-all">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>

                  </div>

                  {/* Clean 2-Line Explanation Beneath the Pill with Guiding Line */}
                  <p className="mt-2 text-slate-600 group-hover:text-slate-900 text-xs sm:text-[13.5px] leading-relaxed font-body max-w-[520px] pl-3.5 ml-2 border-l-2 border-slate-200 group-hover:border-[#0E173C] transition-colors">
                    {item.description}
                  </p>

                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Bottom Consultation CTA & Institutional Trust Row */}
        <div className="pt-8 border-t border-slate-100 flex flex-col items-center justify-center text-center">
          <button
            onClick={() => openServiceApplyModal({ serviceTitle: "Advisory Strategy Consultation", category: "Integrity Review" })}
            className="btn-primary py-4 px-9 text-sm sm:text-base font-bold shadow-lg shadow-[#0E173C]/20 cursor-pointer !rounded-full inline-flex items-center gap-2.5 hover:scale-105 active:scale-95 transition-all mb-6 group"
          >
            <span>Speak with a Senior Consultant</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Trust Validation Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-slate-500 font-body">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E173C]" />
              <span>100% NDA Protected</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E173C]" />
              <span>Ministry Scoring Aligned</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E173C]" />
              <span>Zero Equity Dilution</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0E173C]" />
              <span>Milestone-Based Invoicing</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
