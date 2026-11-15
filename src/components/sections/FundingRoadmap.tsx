"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Compass, 
  FileText, 
  Building2, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Layers,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

const DEFAULT_PHASES: RoadmapPhase[] = [
  {
    phase: "Phase 01",
    timeline: "Days 1 – 7",
    title: "Diagnostic & Ministry Alignment",
    description: "We conduct an exhaustive 36-point diagnostic across your corporate structure, DPIIT certification, technology readiness level (TRL), and IP assets to map out your highest-probability funding avenues.",
    deliverables: [
      "Customized Central & State Scheme Eligibility Matrix",
      "Statutory Prerequisite Audit (DPIIT / Udyam / MCA)",
      "Feasibility Gap Analysis & Corrective Action Plan"
    ],
    icon: "Compass"
  },
  {
    phase: "Phase 02",
    timeline: "Days 8 – 21",
    title: "Institutional DPR & Financial Modeling",
    description: "Our chartered financial analysts structure a bank-grade Detailed Project Report (DPR) with robust unit economics, 3-5 year cash flow projections, and milestone-linked fund utilization budgets.",
    deliverables: [
      "Niti Aayog & Ministry-Aligned DPR (35+ Pages)",
      "3-5 Year Financial Forecasts & CMA Balance Sheets",
      "Milestone-Linked Tranche Budgeting Schedule"
    ],
    icon: "FileText"
  },
  {
    phase: "Phase 03",
    timeline: "Days 22 – 35",
    title: "Incubator Matching & Official Portal Filing",
    description: "We strategically route your application to accredited central and state incubators with active capital allocations, avoiding dormant queues and ensuring compliant portal submissions.",
    deliverables: [
      "Target Incubator Selection (Top 3 Tier-1 Partners)",
      "End-to-End Application Dossier & Annexure Upload",
      "Official Government Tracking Docket & Acknowledgment"
    ],
    icon: "Building2"
  },
  {
    phase: "Phase 04",
    timeline: "Days 36 – 60",
    title: "ISMC Pitch Defense & Tranche Disbursement",
    description: "We prepare your founding team for the rigorous Incubator Seed Management Committee (ISMC) jury evaluation through live simulated pitch sessions and post-sanction compliance handholding.",
    deliverables: [
      "2x Live Simulated Mock Juries with Senior Advisors",
      "Committee Q&A Defense Playbook & Valuation Justification",
      "Tranche Release Documentation & Utilization Guidelines"
    ],
    icon: "Award"
  }
];

interface FundingRoadmapProps {
  data?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    phases?: RoadmapPhase[];
  };
}

export const FundingRoadmap = ({ data }: FundingRoadmapProps) => {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);

  const badge = data?.badge || "The Systematic Methodology";
  const title = data?.title || "The 4-Phase Roadmap to Securing Sovereign Capital";
  const subtitle = data?.subtitle || "From initial diagnostic audit to final committee defense and tranche release—our structured execution model leaves nothing to chance.";

  const phases = (data?.phases && data.phases.length > 0) ? data.phases : DEFAULT_PHASES;

  return (
    <section className="py-20 md:py-28 bg-[#0E173C] text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed font-body">
            {subtitle}
          </p>
        </div>

        {/* Desktop/Tablet Stepper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {phases.map((item, idx) => {
            const isSelected = activePhaseIndex === idx;
            return (
              <div
                key={idx}
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-6 sm:p-7 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? "bg-white/10 border-white shadow-xl shadow-white/5 scale-[1.02]"
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                }`}
              >
                {/* Phase & Timeline Pill */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-white font-heading px-2.5 py-1 rounded-md bg-white/10 border border-white/20">
                      {item.phase}
                    </span>
                    <span className="text-xs text-white/70 font-medium flex items-center gap-1 font-body">
                      <Clock className="w-3 h-3 text-white/70" />
                      <span>{item.timeline}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-heading leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-body mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div className="text-[11px] font-bold text-white/80 uppercase tracking-wider font-heading mb-2">
                    Key Deliverables:
                  </div>
                  {item.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-white/80 font-body">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>

                {/* Step Connector Indicator */}
                {isSelected && (
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white rotate-45 rounded-xs" />
                )}
              </div>
            );
          })}
        </div>

        {/* Detailed Active Phase Callout Banner */}
        <div className="bg-white/5 border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white font-heading bg-white/10 px-3 py-1 rounded-md border border-white/20">
                Milestone Focus
              </span>
              <span className="text-sm font-semibold text-white/80">
                {phases[activePhaseIndex].phase}: {phases[activePhaseIndex].title} ({phases[activePhaseIndex].timeline})
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-2">
              Ready to execute this phase for your venture?
            </h3>
            <p className="text-white/70 text-sm leading-relaxed font-body">
              Our consultants walk through your statutory standing, draft all project documents, and guide your team through each milestone.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => openServiceApplyModal({ 
                serviceTitle: `${phases[activePhaseIndex].title} Execution`, 
                category: "Roadmap Consultation" 
              })}
              className="py-3.5 px-8 text-sm font-bold text-center rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer bg-white text-[#0E173C] hover:bg-white/90"
            >
              <span>Initiate This Phase</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              href="/eligibility"
              className="bg-white/10 hover:bg-white/15 text-white border border-white/20 py-3.5 px-6 rounded-xl text-sm font-semibold text-center transition"
            >
              Check Readiness Score
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

