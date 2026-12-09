"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Briefcase, 
  Bot, 
  Workflow, 
  Globe2, 
  Code2, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface Deliverable {
  title: string;
  slug: string;
}

interface ServicePillar {
  id: string;
  name: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  accentBorder: string;
  description: string;
  deliverables: Deliverable[];
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "business-consultancy",
    name: "Business Consultancy",
    badge: "GOVERNMENT SCHEMES & DPRS",
    icon: Briefcase,
    iconBg: "bg-[#0E173C]/5",
    iconColor: "text-[#0E173C]",
    accentBorder: "group-hover:border-[#0E173C]/40",
    description: "Bank-grade Detailed Project Reports (DPR), central & state grant navigation, and 190+ accredited incubator alignment.",
    deliverables: [
      { title: "Bank-Grade Detailed Project Reports (DPR)", slug: "business-plan" },
      { title: "Startup India Seed Fund Scheme (SISFS)", slug: "seed-fund" },
      { title: "PMEGP 35% Subsidy & CGTMSE Credit", slug: "pmegp-scheme" },
      { title: "RKVY RAFTAAR Agri-Innovation Grants", slug: "rkvy-raftaar" },
      { title: "Private Limited & MSME Udyam Registration", slug: "register-private-limited" }
    ]
  },
  {
    id: "ai-solutions",
    name: "AI Solutions & GenAI",
    badge: "ENTERPRISE INTELLIGENCE",
    icon: Bot,
    iconBg: "bg-[#0E173C]/5",
    iconColor: "text-[#0E173C]",
    accentBorder: "group-hover:border-[#0E173C]/40",
    description: "Tailored Generative AI models, proprietary domain LLMs, and RAG document search engines that unlock your business data.",
    deliverables: [
      { title: "Enterprise Generative AI & Fine-Tuned LLMs", slug: "ai-workflow-automation" },
      { title: "Retrieval-Augmented Generation (RAG) Engines", slug: "ai-workflow-automation" },
      { title: "Predictive Analytics & Demand Forecasting", slug: "financial-modeling" },
      { title: "Computer Vision & Automated OCR Document AI", slug: "ai-workflow-automation" },
      { title: "Custom Multi-Agent AI Workflow Pipelines", slug: "ai-workflow-automation" }
    ]
  },
  {
    id: "automation",
    name: "Intelligent Automation",
    badge: "AUTONOMOUS WORKFLOWS & BOTS",
    icon: Workflow,
    iconBg: "bg-[#0E173C]/5",
    iconColor: "text-[#0E173C]",
    accentBorder: "group-hover:border-[#0E173C]/40",
    description: "Eliminating manual bottlenecks with human-like conversational voice bots, WhatsApp commerce, and zero-touch RPA.",
    deliverables: [
      { title: "Multilingual Conversational Voice AI Agents", slug: "ai-workflow-automation" },
      { title: "Official WhatsApp Business API Commerce Bots", slug: "whatsapp-green-tick" },
      { title: "Zero-Touch Robotic Process Automation (RPA)", slug: "ai-workflow-automation" },
      { title: "Bi-Directional CRM & Accounting Auto-Sync", slug: "cloud-infrastructure" },
      { title: "Automated Invoicing & Statutory Tax Pipelines", slug: "gst-registered" }
    ]
  },
  {
    id: "digital-transformation",
    name: "Digital Transformation",
    badge: "OMNICHANNEL & ENTERPRISE CLOUD",
    icon: Globe2,
    iconBg: "bg-[#0E173C]/5",
    iconColor: "text-[#0E173C]",
    accentBorder: "group-hover:border-[#0E173C]/40",
    description: "Modernizing legacy enterprises with digital omnichannel platforms, high-availability cloud migration, and performance marketing.",
    deliverables: [
      { title: "Legacy Core Architecture Modernization", slug: "web-development" },
      { title: "Omnichannel D2C & B2B Commerce Platforms", slug: "web-development" },
      { title: "Enterprise Cloud Infrastructure Migration", slug: "cloud-infrastructure" },
      { title: "High-ROAS Performance Growth Engineering", slug: "performance-marketing" },
      { title: "ISO 9001, 27001 & SOC2 Compliance Portals", slug: "iso-certification" }
    ]
  },
  {
    id: "technology-services",
    name: "Technology Services",
    badge: "MISSION-CRITICAL SOFTWARE",
    icon: Code2,
    iconBg: "bg-[#0E173C]/5",
    iconColor: "text-[#0E173C]",
    accentBorder: "group-hover:border-[#0E173C]/40",
    description: "Full-stack application engineering, cloud infrastructure, and mission-critical API platforms built for enterprise scale.",
    deliverables: [
      { title: "Custom Enterprise Web & Mobile Apps", slug: "web-development" },
      { title: "High-Availability Cloud DevOps & Kubernetes", slug: "cloud-infrastructure" },
      { title: "Scalable API Gateways & Distributed Systems", slug: "web-development" },
      { title: "Bank-Grade Cybersecurity & Encryption", slug: "iso-certification" },
      { title: "Dedicated On-Demand Full-Stack Engineering Squads", slug: "web-development" }
    ]
  }
];

interface ServicePathsProps {
  services?: Array<{ title: string; slug: string }>;
  data?: any;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  briefcase: Briefcase,
  bot: Bot,
  workflow: Workflow,
  globe: Globe2,
  code: Code2,
};

export const ServicePaths = ({ data }: ServicePathsProps) => {
  const sectionBadge = data?.badge || "05 • Core Service Pillars";
  const sectionTitle = data?.title || "Our Services";
  const sectionDesc =
    data?.description ||
    "Comprehensive business consultancy, cutting-edge AI solutions, workflow automation, digital transformation, and mission-critical technology engineering.";
  const ctaEyebrow = data?.ctaEyebrow || "Need a bespoke cross-domain solution?";
  const ctaTitle =
    data?.ctaTitle ||
    "We integrate non-dilutive government funding with customized AI software engineering.";
  const ctaBtnText = data?.ctaBtnText || "View All 50+ Frameworks";
  const ctaBtnLink = data?.ctaBtnLink || "/services";

  const pillars: ServicePillar[] =
    Array.isArray(data?.pillars) && data.pillars.length > 0
      ? data.pillars.map((p: any, idx: number) => ({
          id: p.id || `pillar-${idx}`,
          name: p.name || "",
          badge: p.badge || "",
          icon: ICON_MAP[p.icon] || Briefcase,
          iconBg: "bg-[#0E173C]/5",
          iconColor: "text-[#0E173C]",
          accentBorder: "group-hover:border-[#0E173C]/40",
          description: p.description || "",
          deliverables: Array.isArray(p.deliverables) ? p.deliverables : [],
        }))
      : SERVICE_PILLARS;

  return (
    <section id="services" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100 scroll-mt-28">
      
      {/* Background Soft Glows */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[400px] bg-[#0E173C]/3 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#0E173C]/2 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#0E173C]" />
            <span>{sectionBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E173C] font-heading mb-4 tracking-tight leading-tight">
            {sectionTitle}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
            {sectionDesc}
          </p>
        </div>

        {/* ============================================================= */}
        {/* BENTO GRID: 3 CARDS TOP ROW (4 COLS EACH) + 2 CARDS BOTTOM ROW */}
        {/* ============================================================= */}
        <div className="space-y-6 lg:space-y-8">
          
          {/* Top Row: 3 Pillars (Business Consultancy, AI Solutions, Automation) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {pillars.slice(0, 3).map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/80 transition-all duration-300 shadow-[0_4px_25px_rgba(7,13,30,0.04)] hover:shadow-[0_20px_50px_rgba(14,23,60,0.12)] flex flex-col justify-between group ${pillar.accentBorder}`}
                >
                  <div>
                    {/* Top Row: Clean Icon */}
                    <div className="mb-6">
                      <div className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center shrink-0 border border-slate-100 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp className={`w-6 h-6 ${pillar.iconColor}`} />
                      </div>
                    </div>

                    {/* Badge & Title */}
                    <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] mb-1.5">
                      {pillar.badge}
                    </div>
                    <h3 className="text-2xl font-extrabold font-heading text-[#0E173C] mb-3 group-hover:text-[#0E173C] transition-colors">
                      {pillar.name}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-600 text-xs sm:text-[13.5px] leading-relaxed font-body mb-6">
                      {pillar.description}
                    </p>

                    {/* Deliverables List (Full Text, Clean Spacing, Zero Fake Claims) */}
                    <div className="space-y-2.5 pt-5 border-t border-slate-100 mb-8">
                      {pillar.deliverables.map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/services/${item.slug}`}
                          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-all group/item"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0E173C] shrink-0" />
                          <span className="text-xs sm:text-[13px] font-semibold text-slate-700 group-hover/item:text-[#0E173C] transition-colors leading-snug">
                            {item.title}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Button */}
                  <button
                    onClick={() => openServiceApplyModal({ serviceTitle: `${pillar.name} Advisory`, category: "Service Inquiry" })}
                    className="w-full py-3 px-5 rounded-2xl bg-white group-hover:bg-[#0E173C] group-hover:text-white border border-[#0E173C]/20 group-hover:border-[#0E173C] text-xs sm:text-sm font-bold font-heading text-[#0E173C] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98]"
                  >
                    <span>Consult {pillar.name.split("&")[0].trim()} Advisors</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Row: 2 Wide Pillars (Digital Transformation & Technology Services) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {pillars.slice(3).map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 transition-all duration-300 shadow-[0_4px_25px_rgba(7,13,30,0.04)] hover:shadow-[0_20px_50px_rgba(14,23,60,0.12)] flex flex-col justify-between group ${pillar.accentBorder}`}
                >
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center gap-3.5 mb-6">
                      <div className={`w-12 h-12 rounded-2xl ${pillar.iconBg} flex items-center justify-center shrink-0 border border-slate-100 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp className={`w-6 h-6 ${pillar.iconColor}`} />
                      </div>
                      <div>
                        <div className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#0E173C]">
                          {pillar.badge}
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0E173C] group-hover:text-[#0E173C] transition-colors">
                          {pillar.name}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 text-xs sm:text-[14px] leading-relaxed font-body mb-6">
                      {pillar.description}
                    </p>

                    {/* 2-Column Deliverables Grid for Wide Cards (Generous space, no truncation) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-slate-100 mb-8">
                      {pillar.deliverables.map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/services/${item.slug}`}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-xl hover:bg-slate-50 transition-all border border-slate-100/70 hover:border-slate-200 group/item"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <CheckCircle2 className="w-4 h-4 text-[#0E173C] shrink-0" />
                            <span className="text-xs sm:text-[13px] font-semibold text-slate-700 group-hover/item:text-[#0E173C] transition-colors leading-snug">
                              {item.title}
                            </span>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-[#0E173C] shrink-0 transition-transform group-hover/item:translate-x-0.5" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <ShieldCheck className="w-4 h-4 text-[#0E173C] shrink-0" />
                      <span>End-to-end milestone delivery with enterprise SLA</span>
                    </div>

                    <button
                      onClick={() => openServiceApplyModal({ serviceTitle: `${pillar.name} Advisory`, category: "Service Inquiry" })}
                      className="w-full sm:w-auto py-2.5 px-6 rounded-full bg-[#0E173C] text-white text-xs sm:text-sm font-bold font-heading hover:bg-[#162456] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-95 shrink-0"
                    >
                      <span>Explore {pillar.name.split("&")[0].trim()} Architecture</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Global Catalog Footer Link */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-primary font-bold mb-1">
              {ctaEyebrow}
            </div>
            <div className="text-base sm:text-lg font-bold font-heading text-[#0E173C]">
              {ctaTitle}
            </div>
          </div>
          <Link
            href={ctaBtnLink}
            className="btn-primary py-3 px-6 sm:px-8 rounded-full font-bold text-xs sm:text-sm shadow-md whitespace-nowrap hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>{ctaBtnText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
