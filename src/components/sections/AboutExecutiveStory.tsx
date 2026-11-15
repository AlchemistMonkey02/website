"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ShieldCheck, 
  Building2, 
  FileCheck2, 
  TrendingUp, 
  ArrowRight 
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface AboutExecutiveStoryProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    descriptionSecond?: string;
    mission?: string;
    vision?: string;
    headquarters?: string;
    mainImage?: string;
    buttonText?: string;
    features?: string[];
  };
}

export const AboutExecutiveStory = ({ data }: AboutExecutiveStoryProps) => {
  const subtitle = data?.subtitle || "About Us";
  const title = data?.title || "Partner With Our Trusted Consultants Today.";
  const description = data?.description || 
    "At Advisor Consulting Company, we are a trusted business consulting firm dedicated to helping businesses thrive and reach their full potential. Our team of experienced consultants brings diverse industry knowledge and expertise in various business disciplines. We prioritize understanding";
  
  const descriptionSecond = data?.descriptionSecond || 
    "your unique challenges and goals to deliver customized solutions tailored to your specific needs. We are committed to providing exceptional service, innovative strategies, and tangible results for our clients.";

  const buttonText = data?.buttonText || "About Us";
  const mainImageUrl = data?.mainImage || 
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200";

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      
      {/* Background Subtle Ambience */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-slate-50/60 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-slate-50 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Showcase matching Reference Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20 md:mb-24">
          
          {/* Left Column: Big Rounded Corporate Consulting Photo */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-[540px] mx-auto aspect-[4/4.5] sm:aspect-[4/4.2] rounded-[32px] sm:rounded-[44px] overflow-hidden shadow-[0_20px_50px_rgba(14,23,60,0.12)] border-[5px] border-white bg-slate-100 group">
              <Image
                src={mainImageUrl}
                alt="Partner with Our Trusted Consultants"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 select-none"
              />
            </div>
          </div>

          {/* Right Column: Narrative, Squiggle Title & Red Action Button */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            
            {/* Pill Badge */}
            <div className="mb-4 sm:mb-5">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0E173C] text-white text-xs sm:text-[13px] font-semibold font-heading tracking-wide shadow-xs">
                {subtitle}
              </span>
            </div>

            {/* Headline with Hand-Drawn Navy Underline Under "Trusted" */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#0E173C] font-heading tracking-tight leading-[1.16] mb-6">
              {title.includes("Trusted") ? (
                <>
                  {title.split("Trusted")[0]}
                  <span className="relative inline-block text-[#0E173C]">
                    Trusted
                    {/* Hand-Drawn Navy Squiggle Brush Underline Accent */}
                    <svg 
                      className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-3 sm:h-3.5 text-[#0E173C] pointer-events-none overflow-visible" 
                      viewBox="0 0 170 18" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path 
                        d="M 4 14 C 45 4, 120 5, 166 11 C 125 7, 68 6, 12 15" 
                        stroke="#0E173C" 
                        strokeWidth="3.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                    </svg>
                  </span>
                  {title.split("Trusted")[1]}
                </>
              ) : (
                title
              )}
            </h1>

            {/* Paragraph 1 */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body mb-4">
              {description}
            </p>

            {/* Paragraph 2 */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body mb-8">
              {descriptionSecond}
            </p>

            {/* Primary Action Button */}
            <div>
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: "Advisory Strategy Consultation", category: "About Briefing" })}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#0E173C] hover:bg-[#0E173C]/90 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#0E173C]/20 hover:scale-105 active:scale-95 transition-all cursor-pointer font-heading"
              >
                {buttonText}
              </button>
            </div>

          </div>

        </div>

        {/* The 4 Pillars of Advisory Excellence */}
        <div className="pt-12 border-t border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0E173C] font-heading">
              Our Advisory Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0E173C] font-heading mt-2">
              The 4 Pillars of VenturesNodes Advisory Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0E173C]/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C] flex items-center justify-center text-white mb-4">
                <FileCheck2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-[#0E173C] font-heading text-lg mb-2">
                1. DPR Financial Modeling
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                We engineer bank-grade Detailed Project Reports with unit economics, sensitivity models, and milestone budgeting aligned to ministry scoring rubrics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0E173C]/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C] flex items-center justify-center text-white mb-4">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-[#0E173C] font-heading text-lg mb-2">
                2. Statutory Governance
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                From DPIIT recognition and Section 80-IAC tax holiday certification to MSME Udyam and trademark rebates, we insulate your business from compliance risks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0E173C]/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C] flex items-center justify-center text-white mb-4">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-[#0E173C] font-heading text-lg mb-2">
                3. Incubator Network Routing
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                We strategically route applications to active central/state incubation centers with disbursed capital pools, bypassing dormant queues.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0E173C]/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-[#0E173C] flex items-center justify-center text-white mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-[#0E173C] font-heading text-lg mb-2">
                4. Post-Sanction Compliance
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                We stay with you post-sanction, assisting with CA-certified Utilization Certificates (UC), milestone dockets, and subsequent tranche disbursements.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
