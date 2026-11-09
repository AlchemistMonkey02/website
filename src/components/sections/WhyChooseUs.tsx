"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Scale, 
  Award, 
  FileCheck, 
  Users2, 
  TrendingUp, 
  ArrowRight,
  Lock
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface ComparisonRow {
  parameter: string;
  traditional: string;
  venturesNodes: string;
}

const DEFAULT_COMPARISONS: ComparisonRow[] = [
  {
    parameter: "Pre-Engagement Feasibility Audit",
    traditional: "Make false '100% guaranteed approval' promises just to collect advance tokens, even when the business model is ineligible.",
    venturesNodes: "Honest 36-point diagnostic assessment against official ministry rubrics. If your venture is not ready, we provide a tangible readiness roadmap."
  },
  {
    parameter: "DPR & Financial Engineering",
    traditional: "Recycle generic copy-pasted Word templates with superficial numbers, leading to immediate disqualification by incubator committees.",
    venturesNodes: "Bespoke bank-grade Detailed Project Reports (DPR) with 3-5 year unit economics, projected cash flows, and milestone-linked tranche budgeting."
  },
  {
    parameter: "Incubator Pitch & ISMC Defense",
    traditional: "Dump PDF application files on online portals and disappear. Zero founder coaching for evaluation jury interviews.",
    venturesNodes: "2 rounds of simulated ISMC jury pitch sessions. We coach founders through grueling technical, market sizing, and defensibility questions."
  },
  {
    parameter: "Fee Transparency & Equity Protection",
    traditional: "Demand predatory 10%–20% under-the-table cash cuts on disbursed grant capital or push founders into unnecessary equity dilution.",
    venturesNodes: "100% transparent, ethical, milestone-linked advisory invoicing with zero hidden cuts. Our core mission is protecting founder cap tables."
  },
  {
    parameter: "Post-Sanction Tranche Compliance",
    traditional: "Abandon founders once the initial application is submitted, leaving them stranded during milestone audits and Utilization Certificate (UC) filings.",
    venturesNodes: "Full lifecycle support through CA-certified Utilization Certificates, milestone progress dockets, and subsequent tranche release documentation."
  }
];

interface WhyChooseUsProps {
  data?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    comparisons?: ComparisonRow[];
  };
}

export const WhyChooseUs = ({ data }: WhyChooseUsProps) => {
  const badge = data?.badge || "The Integrity Difference";
  const title = data?.title || "Why Indian Founders Choose VenturesNodes Over Traditional Brokers";
  const subtitle = data?.subtitle || "The government grant and MSME advisory landscape is crowded with middlemen and generic agents. Here is how our institutional advisory methodology protects your business and maximizes sanction probability.";

  const comparisons = (data?.comparisons && data.comparisons.length > 0) ? data.comparisons : DEFAULT_COMPARISONS;

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6F7FA] border border-[#B4ECF5] text-primary text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Scale className="w-3.5 h-3.5 text-primary" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            {subtitle}
          </p>
        </div>

        {/* Comparison Table / Cards Container */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-4 sm:p-8 shadow-sm mb-16 overflow-hidden">
          
          {/* Table Header (Desktop) */}
          <div className="hidden lg:grid grid-cols-12 gap-6 pb-6 border-b border-slate-200 font-heading text-sm font-bold uppercase tracking-wider">
            <div className="col-span-4 text-slate-500">
              Evaluation Parameter
            </div>
            <div className="col-span-4 text-rose-600 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-500" />
              <span>Traditional Middlemen & Brokers</span>
            </div>
            <div className="col-span-4 text-primary flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>VenturesNodes Strategic Advisory</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-200/70">
            {comparisons.map((row, idx) => (
              <div 
                key={idx} 
                className="py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start hover:bg-white/60 transition-colors rounded-2xl px-2 sm:px-4"
              >
                {/* Parameter Title */}
                <div className="lg:col-span-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider lg:hidden font-heading block mb-1">
                    Parameter:
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-secondary font-heading">
                    {row.parameter}
                  </h3>
                </div>

                {/* Traditional Side */}
                <div className="lg:col-span-4 bg-rose-50/60 border border-rose-100 p-4 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 lg:hidden text-xs font-bold text-rose-600 uppercase tracking-wider font-heading">
                    <XCircle className="w-3.5 h-3.5 text-rose-500" />
                    <span>Traditional Brokers</span>
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-body flex items-start gap-2">
                    <span className="text-rose-500 font-bold text-base leading-none shrink-0 mt-0.5">✕</span>
                    <span>{row.traditional}</span>
                  </p>
                </div>

                {/* VenturesNodes Side */}
                <div className="lg:col-span-4 bg-blue-50/70 border border-blue-200/80 p-4 rounded-xl shadow-xs">
                  <div className="flex items-center gap-2 mb-2 lg:hidden text-xs font-bold text-primary uppercase tracking-wider font-heading">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    <span>VenturesNodes Advisory</span>
                  </div>
                  <p className="text-secondary text-xs sm:text-sm leading-relaxed font-body font-medium flex items-start gap-2">
                    <span className="text-primary font-bold text-base leading-none shrink-0 mt-0.5">✓</span>
                    <span>{row.venturesNodes}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* 4 Pillars of Institutional Trust */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-primary/40 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-bold text-secondary font-heading text-base mb-1.5">
              100% NDA Protected
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
              Strict non-disclosure agreements protect your intellectual property, proprietary algorithms, and trade secrets.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-primary/40 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
              <FileCheck className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-bold text-secondary font-heading text-base mb-1.5">
              Ministry Scoring Aligned
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
              Every proposal is benchmarked against Niti Aayog, DPIIT, and DST statutory evaluation metrics before filing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-primary/40 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
              <Users2 className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-bold text-secondary font-heading text-base mb-1.5">
              Zero Equity Dilution Focus
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
              Our priority is non-dilutive capital (grants and subsidies) so you maintain maximum cap table control as you scale.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-primary/40 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-bold text-secondary font-heading text-base mb-1.5">
              Milestone-Based Invoicing
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
              Clear, transparent deliverables tied to tangible advisory stages. No hidden percentages or commission surprises.
            </p>
          </div>

        </div>

        {/* Bottom Callout */}
        <div className="text-center">
          <button
            onClick={() => openServiceApplyModal({ serviceTitle: "Advisory Strategy Consultation", category: "Integrity Review" })}
            className="btn-primary py-3.5 px-8 text-sm font-bold shadow-lg shadow-primary/25 cursor-pointer !rounded-xl inline-flex items-center gap-2"
          >
            <span>Speak with a Senior Consultant</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

