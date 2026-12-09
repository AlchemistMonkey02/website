"use client";

import React from "react";
import Link from "next/link";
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

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  landmark: Landmark,
  building: Building2,
  shield: ShieldCheck,
  award: Award,
  layers: Layers,
  file: FileCheck2,
  globe: Globe2,
  check: CheckCircle2,
};

interface TrustedByProps {
  data?: {
    badge?: string;
    partners?: Array<{ name: string; type: string; icon?: string; href?: string }>;
    indicators?: Array<{ title: string; desc: string; icon?: string }>;
  };
}

export const TrustedBy = ({ data }: TrustedByProps) => {
  const badge =
    data?.badge || "03 • Accredited Institutional Ecosystem & Credibility Indicators";

  const institutionalPartners = (
    data?.partners && data.partners.length > 0
      ? data.partners
      : [
          { name: "Startup India", type: "DPIIT Initiative", icon: "sparkles" },
          { name: "DPIIT", type: "Govt of India", icon: "landmark" },
          { name: "Ministry of MSME", type: "Enterprise Support", icon: "building" },
          { name: "NITI Aayog", type: "AIM Mission", icon: "shield" },
          { name: "BIRAC", type: "Biotech Grants", icon: "award" },
          { name: "SIDBI", type: "Institutional Credit", icon: "layers" },
        ]
  ).map((p) => ({
    ...p,
    iconComp: iconMap[(p.icon || "sparkles").toLowerCase()] || Sparkles,
  }));

  const credibilityIndicators = (
    data?.indicators && data.indicators.length > 0
      ? data.indicators
      : [
          { title: "ISO 9001:2015", desc: "Certified Advisory Quality", icon: "file" },
          { title: "190+ Incubators", desc: "Pan-India Nodal Network", icon: "globe" },
          { title: "100% Non-Dilutive", desc: "Zero Equity Surrender", icon: "check" },
          { title: "Bank-Grade DPRs", desc: "Official Financial Engineering", icon: "shield" },
        ]
  ).map((ind) => ({
    ...ind,
    iconComp: iconMap[(ind.icon || "check").toLowerCase()] || CheckCircle2,
  }));

  return (
    <section id="trusted-by" className="w-full bg-white py-10 sm:py-12 border-b border-slate-100 shadow-xs relative z-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Section Label */}
        <div className="text-center mb-7">
          <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
            {badge}
          </span>
        </div>

        {/* 6 Institutional Partner Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center justify-between pb-8 border-b border-slate-100">
          {institutionalPartners.map((partner, idx) => {
            const IconComp = partner.iconComp;
            const cardContent = (
              <>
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
              </>
            );
            return partner.href ? (
              <Link
                key={idx}
                href={partner.href}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-[#0E173C]/5 transition-all duration-200 border border-[#0E173C]/10 hover:border-[#0E173C]/30 group"
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white hover:bg-[#0E173C]/5 transition-all duration-200 border border-[#0E173C]/10 hover:border-[#0E173C]/30 group"
              >
                {cardContent}
              </div>
            );
          })}
        </div>

        {/* Credibility Indicators Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 items-center">
          {credibilityIndicators.map((item, idx) => {
            const IconComp = item.iconComp;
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

