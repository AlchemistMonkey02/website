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
    <section className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-900 to-slate-950 pointer-events-none" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed font-body">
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
                    ? "bg-slate-800/90 border-primary shadow-xl shadow-primary/20 scale-[1.02]"
                    : "bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/60 hover:border-slate-600"
                }`}
              >
                {/* Phase & Timeline Pill */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary font-heading px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20">
                      {item.phase}
                    </span>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1 font-body">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{item.timeline}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-heading leading-snug mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-body mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="border-t border-slate-700/70 pt-4 space-y-2">
                  <div className="text-[11px] font-bold text-blue-300 uppercase tracking-wider font-heading mb-2">
                    Key Deliverables:
                  </div>
                  {item.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300 font-body">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>

                {/* Step Connector Indicator */}
                {isSelected && (
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-primary rotate-45 rounded-xs" />
                )}
              </div>
            );
          })}
        </div>

        {/* Detailed Active Phase Callout Banner */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 border border-blue-800/40 rounded-3xl p-6 sm:p-10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary font-heading bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                Milestone Focus
              </span>
              <span className="text-sm font-semibold text-blue-200">
                {phases[activePhaseIndex].phase}: {phases[activePhaseIndex].title} ({phases[activePhaseIndex].timeline})
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-2">
              Ready to execute this phase for your venture?
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed font-body">
              Our consultants walk through your statutory standing, draft all project documents, and guide your team through each milestone.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => openServiceApplyModal({ 
                serviceTitle: `${phases[activePhaseIndex].title} Execution`, 
                category: "Roadmap Consultation" 
              })}
              className="btn-primary py-3.5 px-8 text-sm font-bold text-center !rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 cursor-pointer"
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

