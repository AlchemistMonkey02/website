"use client";

import React from "react";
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

export const OurApproach = () => {
  const steps = [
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

  return (
    <section id="approach" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0E173C]/2 blur-[140px] pointer-events-none rounded-full" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <ShieldCheck className="w-4 h-4 text-[#0E173C]" />
            <span>08 &bull; Systematic 5-Phase Methodology</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.18] mb-4 text-[#0E173C]">
            Our Approach / <span>How We Work</span>
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            Discover &rarr; Strategize &rarr; Develop &rarr; Implement &rarr; Optimize. A battle-tested institutional pipeline ensuring zero margin for error.
          </p>
        </div>

        {/* 5-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={idx}
                className="relative bg-slate-50/80 hover:bg-[#0E173C]/5 p-6 rounded-3xl border border-slate-200/70 hover:border-[#0E173C]/30 transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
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
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0E173C] mb-1">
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
                <div className="pt-4 border-t border-slate-200/70 space-y-1.5">
                  {step.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-1.5 text-[11.5px] font-medium text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                      <span className="truncate">{pt}</span>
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
              Ready to begin Phase 01?
            </div>
            <div className="text-lg sm:text-xl font-bold font-heading">
              Get an instant 36-point diagnostic audit for your venture.
            </div>
          </div>
          <button
            onClick={() => openServiceApplyModal({ serviceTitle: "Diagnostic Feasibility Audit", category: "Phase 01 Discovery" })}
            className="py-3 px-6 sm:px-8 rounded-full bg-white text-[#0E173C] font-bold text-xs sm:text-sm shadow-md whitespace-nowrap hover:bg-white/90 transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Start With Discovery</span>
            <ArrowRight className="w-4 h-4 text-[#0E173C]" />
          </button>
        </div>

      </div>
    </section>
  );
};

