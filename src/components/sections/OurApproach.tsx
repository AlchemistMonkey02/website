"use client";

import React from "react";
import Link from "next/link";
import { 
  Search, 
  Compass, 
  Code2, 
  Rocket, 
  BarChart3, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

const APPROACH_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  search: Search,
  compass: Compass,
  code: Code2,
  rocket: Rocket,
  chart: BarChart3,
};

export const OurApproach = ({ data }: { data?: any } = {}) => {
  const sectionBadge = data?.badge || "08 • Systematic 5-Phase Methodology";
  const sectionTitle = data?.title || "Our Approach / How We Work";
  const sectionDesc =
    data?.description ||
    "Discover → Strategize → Develop → Implement → Optimize. A battle-tested institutional pipeline ensuring zero margin for error.";
  const ctaEyebrow = data?.ctaEyebrow || "Ready to begin Phase 01?";
  const ctaTitle =
    data?.ctaTitle || "Get an instant 36-point diagnostic audit for your venture.";
  const ctaBtnText = data?.ctaBtnText || "Start With Discovery";
  const ctaBtnLink = data?.ctaBtnLink || "";

  const defaultSteps = [
    {
      num: "01",
      title: "Discover",
      tagline: "Diagnostic & Needs Audit",
      icon: Search,
      description: "We conduct a comprehensive 36-point diagnostic across your company structure, financial unit economics, and tech readiness to pinpoint the exact grant schemes and tech solutions you qualify for.",
      points: ["Entity & DPIIT audit", "Grant scheme eligibility matching", "Tech architecture assessment"]
    },
    {
      num: "02",
      title: "Strategize",
      tagline: "Bank-Grade Architecture",
      icon: Compass,
      description: "Our chartered analysts engineer a bank-grade Detailed Project Report (DPR) with 3–5 year projections, tranche milestones, and an institutional AI & software blueprint.",
      points: ["Ministry-compliant DPR", "3-5 year financial modeling", "Technical milestone mapping"]
    },
    {
      num: "03",
      title: "Develop",
      tagline: "Engineering & Documentation",
      icon: Code2,
      description: "We craft your institutional pitch deck, compile statutory verification dossiers, and build custom AI automation pipelines, web applications, or workflow integrations.",
      points: ["High-stakes pitch deck", "Statutory compliance dockets", "AI workflows & software MVP"]
    },
    {
      num: "04",
      title: "Implement",
      tagline: "Jury Defense & Deployment",
      icon: Rocket,
      description: "We route your venture into 190+ accredited Technology Business Incubators, conduct rigorous mock jury defenses, and deploy production software with zero downtime.",
      points: ["ISMC mock jury coaching", "Direct incubator alignment", "Production release & launch"]
    },
    {
      num: "05",
      title: "Optimize",
      tagline: "Tranche Release & Scaling",
      icon: BarChart3,
      description: "Post-sanction, we handle CA-certified Utilization Certificates (UC), subsequent milestone disbursements, and continuous system monitoring for sustainable enterprise growth.",
      points: ["Utilization Certificate filing", "Milestone tranche disbursement", "Ongoing growth & SLA support"]
    }
  ];

  const steps =
    Array.isArray(data?.steps) && data.steps.length > 0
      ? data.steps.map((s: any, idx: number) => ({
          num: s.num || String(idx + 1).padStart(2, "0"),
          title: s.title || "",
          tagline: s.tagline || "",
          icon: APPROACH_ICONS[s.icon] || Search,
          description: s.description || "",
          points: Array.isArray(s.points) ? s.points : [],
        }))
      : defaultSteps;

  return (
    <section id="approach" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0E173C]/2 blur-[140px] pointer-events-none rounded-full" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <ShieldCheck className="w-4 h-4 text-[#0E173C]" />
            <span>{sectionBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.18] mb-4 text-[#0E173C]">
            {sectionTitle}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            {sectionDesc}
          </p>
        </div>

        {/* 5-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 xl:gap-5 relative">
          
          {steps.map((step: any, idx: number) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="relative bg-white hover:bg-slate-50/80 p-5 xl:p-6 rounded-2xl border border-slate-200/80 border-t-4 border-t-[#0E173C] shadow-[0_6px_24px_rgba(14,23,60,0.04)] hover:shadow-[0_16px_40px_rgba(14,23,60,0.10)] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Step Top Bar: Number + Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-black font-mono text-[#0E173C]/30 group-hover:text-[#0E173C] transition-colors">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-white shadow-xs border border-slate-100 flex items-center justify-center text-[#0E173C] group-hover:bg-[#0E173C] group-hover:text-white transition-all">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C]/70 mb-1.5 min-h-[30px] flex items-end">
                    {step.tagline}
                  </div>
                  <h3 className="text-xl font-extrabold font-heading text-[#0E173C] mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-body mb-5">
                    {step.description}
                  </p>
                </div>

                {/* Key Points */}
                <div className="pt-4 border-t border-slate-200/70 space-y-2">
                  {step.points.map((pt: string, pIdx: number) => (
                    <div key={pIdx} className="flex items-start gap-2 text-[11.5px] font-medium text-slate-700 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA Action Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#0E173C] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-white/80 font-bold mb-1">
              {ctaEyebrow}
            </div>
            <div className="text-lg sm:text-xl font-bold font-heading">
              {ctaTitle}
            </div>
          </div>
          {ctaBtnLink && ctaBtnLink !== "#modal" ? (
            <Link
              href={ctaBtnLink}
              className="py-3 px-6 sm:px-8 rounded-full bg-white text-[#0E173C] font-bold text-xs sm:text-sm shadow-md whitespace-nowrap hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span>{ctaBtnText}</span>
              <ArrowRight className="w-4 h-4 text-[#0E173C]" />
            </Link>
          ) : (
            <button
              onClick={() => openServiceApplyModal({ serviceTitle: "Diagnostic Feasibility Audit", category: "Phase 01 Discovery" })}
              className="py-3 px-6 sm:px-8 rounded-full bg-white text-[#0E173C] font-bold text-xs sm:text-sm shadow-md whitespace-nowrap hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span>{ctaBtnText}</span>
              <ArrowRight className="w-4 h-4 text-[#0E173C]" />
            </button>
          )}
        </div>

      </div>
    </section>
  );
};

