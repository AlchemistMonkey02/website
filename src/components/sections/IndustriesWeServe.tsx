"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Factory, 
  ShoppingCart, 
  Stethoscope, 
  GraduationCap, 
  Rocket, 
  Store,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface IndustryItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  description: string;
  schemesAndTech: string[];
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: "manufacturing",
    name: "Manufacturing & Heavy Industry",
    icon: Factory,
    tagline: "Factory Modernization & Subsidies",
    description: "Empowering industrial units with capital subsidies, factory floor automation, and bank-grade DPRs for plant & machinery expansion.",
    schemesAndTech: [
      "PMEGP 35% Capital Subsidy",
      "CGTMSE Collateral-Free Loans up to ₹5Cr",
      "Industrial IoT & Automated ERP",
      "ISO 9001 & CE Certifications"
    ]
  },
  {
    id: "retail",
    name: "Retail & E-Commerce",
    icon: ShoppingCart,
    tagline: "Omnichannel & Conversational AI",
    description: "Transforming traditional retailers and D2C brands with AI-driven inventory forecasting, WhatsApp automated checkout, and digital growth.",
    schemesAndTech: [
      "WhatsApp Business API Commerce",
      "AI Inventory & Demand Forecasting",
      "MSME E-Commerce Grant Pathways",
      "High-Conversion Custom Web Stores"
    ]
  },
  {
    id: "healthcare",
    name: "Healthcare & MedTech",
    icon: Stethoscope,
    tagline: "Biotech Grants & Diagnostic AI",
    description: "Guiding healthtech innovators through rigorous BIRAC grant defense, telemedicine platforms, and medical device compliance.",
    schemesAndTech: [
      "BIRAC BIG Grant (Up to ₹50 Lakhs)",
      "HIPAA-Compliant Telehealth Portals",
      "Diagnostic Computer Vision Models",
      "CDSCO & ISO 13485 Regulatory Care"
    ]
  },
  {
    id: "education",
    name: "Education & EdTech",
    icon: GraduationCap,
    tagline: "AI Learning Systems & Institutional Grants",
    description: "Scaling modern educational institutions and EdTech platforms with personalized learning bots, LMS software, and CSR seed capital.",
    schemesAndTech: [
      "GenAI Personalized Student Tutoring",
      "Institutional LMS & Mobile Apps",
      "CSR Education Grant Matching",
      "Automated Student Analytics"
    ]
  },
  {
    id: "startups",
    name: "Startups & High-Growth Tech",
    icon: Rocket,
    tagline: "Sovereign Seed Capital & Scale",
    description: "Handholding early-stage founders from pitch deck structuring to securing ₹50L Startup India Seed Funds without cap table dilution.",
    schemesAndTech: [
      "Startup India Seed Fund Scheme (SISFS)",
      "DPIIT Recognition & Section 80-IAC Tax Exemption",
      "Institutional Pitch Deck & DPR Financials",
      "190+ Accredited TBI Incubator Alignment"
    ]
  },
  {
    id: "smes",
    name: "SMEs & Traditional Enterprises",
    icon: Store,
    tagline: "Credit Facilities & Digital Transformation",
    description: "Upgrading regional small and medium enterprises with formal corporate structuring, GST compliance, and zero-touch automation.",
    schemesAndTech: [
      "MSME Udyam Priority Registration",
      "State-Specific Capital Incentive Schemes",
      "Cloud ERP & Workflow Automation",
      "Statutory Tax & Valuation Dockets"
    ]
  }
];

const INDUSTRY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  factory: Factory,
  cart: ShoppingCart,
  stethoscope: Stethoscope,
  graduation: GraduationCap,
  rocket: Rocket,
  store: Store,
};

export const IndustriesWeServe = ({ data }: { data?: any } = {}) => {
  const sectionBadge = data?.badge || "07 • Target Market Capabilities";
  const sectionTitle = data?.title || "Industries We Serve";
  const sectionDesc =
    data?.description ||
    "Delivering bespoke financial engineering, government grant routing, and modern digital architectures across India's primary economic engines.";

  const industries: IndustryItem[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? data.items.map((item: any, idx: number) => ({
          id: item.id || `industry-${idx}`,
          name: item.name || "",
          icon: INDUSTRY_ICON_MAP[item.icon] || Factory,
          tagline: item.tagline || "",
          description: item.description || "",
          schemesAndTech: Array.isArray(item.schemesAndTech) ? item.schemesAndTech : [],
        }))
      : INDUSTRIES;

  const [activeTab, setActiveTab] = useState(industries[0]?.id || "manufacturing");

  const selectedIndustry = industries.find((ind) => ind.id === activeTab) || industries[0];
  const IconComponent = selectedIndustry.icon;

  return (
    <section id="industries" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-[#0E173C]/2 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#0E173C]/2 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Sparkles className="w-4 h-4 text-[#0E173C]" />
            <span>{sectionBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-heading leading-[1.18] mb-4 text-[#0E173C]">
            {sectionTitle}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            {sectionDesc}
          </p>
        </div>

        {/* Industry Pill Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {industries.map((ind) => {
            const IndIcon = ind.icon;
            const isActive = ind.id === activeTab;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold font-heading transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#0E173C] text-white shadow-lg shadow-[#0E173C]/20 scale-[1.03]"
                    : "bg-white text-slate-700 hover:text-[#0E173C] hover:bg-[#0E173C]/5 border border-[#0E173C]/15"
                }`}
              >
                <IndIcon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#0E173C]"}`} />
                <span>{ind.name.split("&")[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase Card */}
        <motion.div 
          key={selectedIndustry.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_rgba(7,13,30,0.06)] border border-slate-100"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0E173C]/5 text-[#0E173C] flex items-center justify-center shrink-0 border border-[#0E173C]/15">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#0E173C]">
                    {selectedIndustry.tagline}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0E173C]">
                    {selectedIndustry.name}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body mt-4 mb-6">
                {selectedIndustry.description}
              </p>

              {/* Specific Schemes & Tech Deliverables */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {selectedIndustry.schemesAndTech.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100/80">
                    <CheckCircle2 className="w-4 h-4 text-[#0E173C] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openServiceApplyModal({ serviceTitle: `${selectedIndustry.name} Consultation`, category: "Industry Advisory" })}
                  className="btn-primary py-3 px-6 sm:px-8 rounded-full font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore {selectedIndustry.name.split("&")[0].trim()} Roadmaps</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Advisory Standards Column */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="rounded-2xl bg-[#0E173C] p-6 sm:p-8 text-white relative overflow-hidden border border-white/10 shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center gap-2 text-white text-xs font-mono uppercase tracking-wider mb-4 font-semibold pb-3 border-b border-white/10">
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>Advisory Standards</span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-2.5 text-xs text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>Official Ministry &amp; DPIIT Scheme Rubrics</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>100% Non-Dilutive Capital Prioritization</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>Bank-Grade 3–5 Year Financial Modeling</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>Direct 190+ TBI Incubator Alignment</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 text-[11px] sm:text-xs text-white/70">
                  Every sector roadmap is formulated in strict accordance with verified statutory guidelines.
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
