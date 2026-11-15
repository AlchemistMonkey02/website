"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  FolderGit2, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Lightbulb,
  ShieldCheck
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface CaseStudy {
  id: string;
  category: string;
  title: string;
  companyType: string;
  image: string;
  challenge: string;
  solution: string;
  result: string;
  statusBadge: string;
  scopeTag: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "agritech",
    category: "RKVY RAFTAAR & IoT Hardware",
    title: "Agritech Soil Intelligence Platform",
    companyType: "Agri-Hardware & IoT Venture",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800",
    challenge: "Founders required bank-grade DPR documentation and rigorous financial modeling for agricultural incubator jury defense without early equity dilution.",
    solution: "VenturesNodes structured a comprehensive Detailed Project Report (DPR) aligned with RKVY RAFTAAR guidelines and prepared the simulated jury defense deck.",
    result: "Structured a compliant dossier, successfully passed incubator technical evaluation, and safeguarded 100% promoter equity.",
    statusBadge: "DPR Structured & Approved",
    scopeTag: "Incubator Jury Defense"
  },
  {
    id: "healthtech",
    category: "BIRAC BIG & AI Vision",
    title: "AI-Powered Pulmonary Diagnostic Suite",
    companyType: "MedTech & Diagnostic AI Venture",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
    challenge: "Complex bio-ethics regulatory framework and multi-stage technical documentation required for sovereign grant programs.",
    solution: "Formulated a deep scientific dossier aligned with BIRAC rubrics, structured the clinical milestone budget, and mapped regulatory verification pathways.",
    result: "Completed end-to-end statutory documentation, verified incubator presentation, and streamlined compliance audit.",
    statusBadge: "Scientific Dossier Complete",
    scopeTag: "Regulatory Compliance"
  },
  {
    id: "manufacturing",
    category: "PMEGP & Industrial Systems",
    title: "Smart CNC Precision Machinery Unit",
    companyType: "MSME Manufacturing Enterprise",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
    challenge: "Navigating central and state capital subsidy paperwork, bank project reports, and collateral-free credit compliance.",
    solution: "Prepared bank-grade DPR financial projections with 3–5 year cash flows, machinery subsidy dockets, and CGTMSE documentation.",
    result: "Achieved full bank-grade DPR compliance, completed statutory filing, and optimized workflow tracking.",
    statusBadge: "PMEGP & Bank-Grade DPR",
    scopeTag: "Capital Subsidy Filing"
  },
  {
    id: "fintech",
    category: "SISFS & Automation",
    title: "Rural Micro-Lending Intake Engine",
    companyType: "Tier-2 FinTech Enterprise",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800",
    challenge: "Manual borrower intake and complex statutory compliance overhead limiting operational expansion.",
    solution: "Structured Startup India Seed Fund financial models and deployed automated conversational intake workflows.",
    result: "Delivered automated paperless customer workflows, institutional pitch deck, and compliance framework.",
    statusBadge: "Seed Fund Architecture",
    scopeTag: "Automated Workflows"
  }
];

export const FeaturedProjects = () => {
  const [selectedCase, setSelectedCase] = useState<string>(CASE_STUDIES[0].id);
  const activeCase = CASE_STUDIES.find(c => c.id === selectedCase) || CASE_STUDIES[0];

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-slate-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <FolderGit2 className="w-4 h-4 text-[#0E173C]" />
            <span>09 &bull; Real Projects, Challenges &amp; Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.18] mb-4 text-[#0E173C]">
            Featured Projects &amp; Case Studies
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            Examining how our institutional advisory, sovereign grant navigation, and bespoke technology engineering solve mission-critical problems for Indian ventures.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {CASE_STUDIES.map((c) => {
            const isSelected = c.id === selectedCase;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCase(c.id)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer border ${
                  isSelected 
                    ? "bg-[#0E173C] text-white border-[#0E173C] shadow-lg shadow-secondary/15 scale-[1.02]"
                    : "bg-white text-slate-700 border-slate-200/80 hover:border-[#0E173C]/40 hover:bg-slate-50"
                }`}
              >
                <div className={`text-[10.5px] font-mono uppercase tracking-wider font-bold mb-1 truncate ${isSelected ? "text-white/80" : "text-[#0E173C]"}`}>
                  {c.category.split("&")[0].trim()}
                </div>
                <div className="text-xs sm:text-sm font-bold font-heading line-clamp-1">
                  {c.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Detailed Case Study Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_rgba(7,13,30,0.06)] border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Image & Clean Status Pill */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border-4 border-slate-50 bg-slate-100">
                <Image
                  src={activeCase.image}
                  alt={activeCase.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                
                {/* Floating Status Badge on Image */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/20 text-white flex items-center justify-between">
                  <div>
                    <div className="text-sm sm:text-base font-bold font-heading text-white">
                      {activeCase.statusBadge}
                    </div>
                    <div className="text-[11px] text-white/80 font-mono font-medium">
                      {activeCase.scopeTag}
                    </div>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-white shrink-0" />
                </div>
              </div>
            </div>

            {/* Right: Challenge, Solution, Result Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#0E173C] font-bold">
                  {activeCase.category}
                </span>
                <span className="text-slate-300">&bull;</span>
                <span className="text-xs text-slate-500 font-medium">
                  {activeCase.companyType}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0E173C] mb-6">
                {activeCase.title}
              </h3>

              {/* 3 Structured Sections: Challenge, Solution, Result */}
              <div className="space-y-4 mb-8">
                
                {/* Challenge */}
                <div className="p-4 rounded-2xl bg-[#0E173C]/5 border border-[#0E173C]/10">
                  <div className="flex items-center gap-2 text-[#0E173C] text-xs font-bold font-heading uppercase tracking-wide mb-1">
                    <AlertCircle className="w-4 h-4 text-[#0E173C]" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-slate-700 text-xs sm:text-[13.5px] leading-relaxed font-body">
                    {activeCase.challenge}
                  </p>
                </div>

                {/* Solution */}
                <div className="p-4 rounded-2xl bg-[#0E173C]/5 border border-[#0E173C]/10">
                  <div className="flex items-center gap-2 text-[#0E173C] text-xs font-bold font-heading uppercase tracking-wide mb-1">
                    <Lightbulb className="w-4 h-4 text-[#0E173C]" />
                    <span>Our Solution</span>
                  </div>
                  <p className="text-slate-700 text-xs sm:text-[13.5px] leading-relaxed font-body">
                    {activeCase.solution}
                  </p>
                </div>

                {/* Measurable Result */}
                <div className="p-4 rounded-2xl bg-[#0E173C]/5 border border-[#0E173C]/10">
                  <div className="flex items-center gap-2 text-[#0E173C] text-xs font-bold font-heading uppercase tracking-wide mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#0E173C]" />
                    <span>Deliverable Outcome</span>
                  </div>
                  <p className="text-slate-700 text-xs sm:text-[13.5px] leading-relaxed font-body font-semibold">
                    {activeCase.result}
                  </p>
                </div>

              </div>

              {/* Action Button */}
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: `${activeCase.title} Consultation`, category: "Case Study Inquiry" })}
                className="btn-primary py-3 px-6 sm:px-8 rounded-full font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer w-fit"
              >
                <span>Structure Similar Frameworks For Your Venture</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
