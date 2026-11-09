"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Target, 
  Compass, 
  Building2, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  Award,
  Users2,
  FileCheck2,
  TrendingUp,
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface AboutExecutiveStoryProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    mission?: string;
    vision?: string;
    headquarters?: string;
    mainImage?: string;
    features?: string[];
  };
}

export const AboutExecutiveStory = ({ data }: AboutExecutiveStoryProps) => {
  const subtitle = data?.subtitle || "Institutional Profile & Firm Genesis";
  const title = data?.title || "Empowering Indian Startups Through Sovereign Capital & Rigorous Advisory";
  const description = data?.description || "VenturesNodes was established with a singular mission: to provide Indian entrepreneurs with the institutional caliber of advisory, bank-grade financial engineering, and statutory compliance required to successfully access non-dilutive government capital and scale sustainable enterprises.";
  
  const mission = data?.mission || "To democratize access to central and state startup schemes, ensuring high-potential founders in both metropolitan hubs and emerging Tier-2/Tier-3 ecosystems secure sovereign funding without surrendering promoter equity.";
  const vision = data?.vision || "To be India's most trusted executive startup advisory firm, recognized for research-driven DPR structuring, ethical transparency, and pan-India incubator alignment.";
  const headquarters = data?.headquarters || "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan 302020";

  const mainImageUrl = data?.mainImage || "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80";

  const keyStrengths = data?.features || [
    "55+ Central and State Government Scheme Frameworks Navigated",
    "Direct Alignment with 190+ Accredited Technology Business Incubators",
    "Bespoke Niti Aayog & Ministry-Compliant Detailed Project Reports (DPR)",
    "Strict 100% Non-Disclosure (NDA) and Intellectual Property Protection",
    "End-to-End Handholding from Pre-Screening to Tranche Disbursement",
    "Specialized Priority Routing for Tier-2, Tier-3 and Rural Innovators"
  ];

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        
        {/* Main 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Visual Showcase & Trust Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-2xl bg-slate-900 group">
              <img
                src={mainImageUrl}
                alt="VenturesNodes Executive Advisory Headquarters"
                className="w-full h-[460px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Floating Headquarter Location Tag */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-xl text-secondary">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 text-primary">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-primary font-heading">
                      Corporate Headquarters
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-secondary font-heading mt-0.5">
                      Mansarovar Plaza, Jaipur, Rajasthan
                    </div>
                    <div className="text-[11px] text-slate-500 font-body mt-0.5">
                      Serving Innovators &amp; MSMEs Across 28 States &amp; 8 UTs
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Pill Floating Top Right */}
            <div className="hidden sm:flex absolute -top-4 -right-4 bg-primary text-white p-4 rounded-2xl shadow-xl border border-white/20 items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-white" />
              <div>
                <div className="text-sm font-extrabold font-heading leading-tight">Institutional Quality</div>
                <div className="text-[10px] text-blue-100 font-medium uppercase tracking-wider">Zero Compromise</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Genesis */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-1.5 rounded-full bg-primary" />
              <span className="text-primary font-heading font-bold uppercase tracking-[0.18em] text-[12px]">
                {subtitle}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary font-heading tracking-tight leading-[1.15]">
              {title}
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
              {description}
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-primary font-bold font-heading text-sm uppercase tracking-wider mb-2">
                  <Target className="w-4 h-4 text-primary" />
                  <span>Our Mission</span>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                  {mission}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100">
                <div className="flex items-center gap-2 text-primary font-bold font-heading text-sm uppercase tracking-wider mb-2">
                  <Compass className="w-4 h-4 text-primary" />
                  <span>Our Vision</span>
                </div>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-body">
                  {vision}
                </p>
              </div>
            </div>

            {/* Bullet Highlights */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-bold text-secondary uppercase tracking-wider font-heading mb-3">
                Core Institutional Capabilities:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {keyStrengths.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-body">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: "Executive Consultation", category: "About Briefing" })}
                className="btn-primary py-3.5 px-8 text-sm font-bold shadow-lg shadow-primary/25 cursor-pointer !rounded-xl inline-flex items-center gap-2"
              >
                <span>Consult Senior Advisory Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/services"
                className="btn-outline py-3.5 px-6 text-sm font-bold !rounded-xl text-secondary hover:text-primary transition"
              >
                Explore All 55+ Services
              </Link>
            </div>

          </div>

        </div>

        {/* 4 Pillars of Excellence */}
        <div className="pt-8 border-t border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary font-heading">
              Our Advisory Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-secondary font-heading mt-2">
              The 4 Pillars of VenturesNodes Advisory Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
                <FileCheck2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-secondary font-heading text-lg mb-2">
                1. DPR Financial Modeling
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                We engineer bank-grade Detailed Project Reports with unit economics, sensitivity models, and milestone budgeting aligned to ministry scoring rubrics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-secondary font-heading text-lg mb-2">
                2. Statutory Governance
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                From DPIIT recognition and Section 80-IAC tax holiday certification to MSME Udyam and trademark rebates, we insulate your business from compliance risks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-secondary font-heading text-lg mb-2">
                3. Incubator Network Routing
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-body">
                We strategically route applications to active central/state incubation centers with disbursed capital pools, bypassing dormant queues.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/40 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-secondary font-heading text-lg mb-2">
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

