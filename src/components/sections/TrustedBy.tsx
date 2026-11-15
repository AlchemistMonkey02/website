"use client";

import React from "react";
import { 
  Sparkles, 
  Landmark, 
  Building2, 
  ShieldCheck, 
  Award, 
  Layers,
  CheckCircle2,
  FileCheck2,
  Globe2
} from "lucide-react";

export const TrustedBy = () => {
  const institutionalPartners = [
    { name: "Startup India", type: "DPIIT Initiative", icon: Sparkles },
    { name: "DPIIT", type: "Govt of India", icon: Landmark },
    { name: "Ministry of MSME", type: "Enterprise Support", icon: Building2 },
    { name: "NITI Aayog", type: "AIM Mission", icon: ShieldCheck },
    { name: "BIRAC", type: "Biotech Grants", icon: Award },
    { name: "SIDBI", type: "Institutional Credit", icon: Layers }
  ];

  const credibilityIndicators = [
    { title: "ISO 9001:2015", desc: "Certified Advisory Quality", icon: FileCheck2 },
    { title: "190+ Incubators", desc: "Pan-India Nodal Network", icon: Globe2 },
    { title: "100% Non-Dilutive", desc: "Zero Equity Surrender", icon: CheckCircle2 },
    { title: "Bank-Grade DPRs", desc: "Official Financial Engineering", icon: ShieldCheck }
  ];

  return (
    <section id="trusted-by" className="w-full bg-white py-10 sm:py-12 border-b border-slate-100 shadow-xs relative z-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Section Label */}
        <div className="text-center mb-7">
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
            03 &bull; Accredited Institutional Ecosystem & Credibility Indicators
          </span>
        </div>

        {/* 6 Institutional Partner Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-between pb-8 border-b border-slate-100">
          {institutionalPartners.map((partner, idx) => {
            const IconComp = partner.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-[#0E173C]/5 transition-all duration-200 border border-[#0E173C]/10 hover:border-[#0E173C]/30 group"
              >
                <div className="w-9 h-9 rounded-xl bg-white shadow-xs flex items-center justify-center text-[#0E173C]/70 group-hover:text-[#0E173C] transition-colors shrink-0 border border-[#0E173C]/10">
                  <IconComp className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs sm:text-[13px] font-black font-heading text-[#0E173C] tracking-wide uppercase leading-snug">
                    {partner.name}
                  </div>
                  <div className="text-[10px] text-[#0E173C]/60 font-medium">
                    {partner.type}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Credibility Indicators Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 items-center">
          {credibilityIndicators.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 justify-center sm:justify-start">
                <IconComp className="w-5 h-5 text-[#0E173C] shrink-0" />
                <div className="text-left">
                  <div className="text-xs sm:text-sm font-bold font-heading text-[#0E173C]">
                    {item.title}
                  </div>
                  <div className="text-[10.5px] text-[#0E173C]/70 font-medium">
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

