import React from "react";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { 
  Scale, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Building2, 
  FileText, 
  Award, 
  TrendingUp, 
  PhoneCall, 
  MessageCircle,
  HelpCircle,
  Lock,
  Layers,
  Sparkles
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export async function generateMetadata() {
  return await getPageMetadata("why-choose-us");
}

const COMPARISON_DIMENSIONS = [
  {
    dimension: "Founder Equity Protection",
    category: "Cap Table Safety",
    venturesNodes: {
      title: "100% Equity Retained",
      desc: "Pure sovereign non-dilutive grants and subsidies. Zero promoter equity dilution, zero warrant demands, zero advisory cap table cuts."
    },
    traditionalBrokers: {
      title: "5% - 15% Equity Demands",
      desc: "Often demand equity kickbacks, sweat equity percentages, or high finder fees that permanently dilute founder ownership."
    }
  },
  {
    dimension: "DPR & Financial Engineering",
    category: "Institutional Quality",
    venturesNodes: {
      title: "Bespoke Bank-Grade DPRs",
      desc: "40-60 page institutional project reports, 3-5 year financial models, sensitivity matrices, and milestone-linked budget tranches."
    },
    traditionalBrokers: {
      title: "Generic Copy-Paste Templates",
      desc: "Superficial 5-page Word templates filled with generic descriptions that get rejected at the initial incubator screening stage."
    }
  },
  {
    dimension: "Incubator & ISMC Jury Routing",
    category: "Direct Network",
    venturesNodes: {
      title: "Direct Routing Across 190+ Incubators",
      desc: "Strategic matching with accredited central & state incubators, backed by simulated mock jury defense rehearsals before live presentations."
    },
    traditionalBrokers: {
      title: "Blind Public Portal Submissions",
      desc: "Indiscriminately upload forms onto government portals without understanding jury scoring criteria or incubator mandate nuances."
    }
  },
  {
    dimension: "Statutory & Ministry Compliance",
    category: "Legal Rigor",
    venturesNodes: {
      title: "100% Statutory Adherence",
      desc: "Rigorous compliance with DPIIT, Ministry of MSME, and Section 80-IAC regulatory guidelines to ensure legally sound sanctions."
    },
    traditionalBrokers: {
      title: "Gray-Market Shortcuts",
      desc: "Use dubious shortcuts and misclassified categories that expose founders to severe post-sanction government clawback audits."
    }
  },
  {
    dimension: "Fee Architecture & Invoicing",
    category: "Transparency",
    venturesNodes: {
      title: "Milestone-Linked Transparent Fees",
      desc: "Structured milestone billing with complete GST compliance, backed by a 100% legally enforceable mutual Non-Disclosure Agreement (NDA)."
    },
    traditionalBrokers: {
      title: "Opaque Upfront Cash Demands",
      desc: "Demand non-refundable upfront cash fees with no milestone accountability, no signed NDA, and zero service guarantee."
    }
  },
  {
    dimension: "Post-Sanction Tranche Release Support",
    category: "Long-Term Execution",
    venturesNodes: {
      title: "End-to-End Tranche Management",
      desc: "Ongoing guidance for Utilization Certificate (UC) filings, milestone audit preparation, and second/third tranche disbursements."
    },
    traditionalBrokers: {
      title: "Complete Post-Payment Abandonment",
      desc: "Disappear immediately after initial fee collection, leaving founders to navigate complex government tranche releases alone."
    }
  }
];

const TRUST_METRICS = [
  {
    value: "₹500Cr+",
    label: "Schemes & Subsidies Mapped",
    subtext: "Across 55+ central & state programs"
  },
  {
    value: "190+",
    label: "Accredited Incubators",
    subtext: "Pan-India institutional network"
  },
  {
    value: "100%",
    label: "Non-Dilutive Capital Focus",
    subtext: "Zero promoter equity lost"
  },
  {
    value: "100%",
    label: "Mutual NDA Protected",
    subtext: "Complete IP & data confidentiality"
  }
];

const FOUNDER_CHECKLIST = [
  "You want to secure up to ₹50 Lakhs in non-dilutive government grants without giving up cap table equity.",
  "You are preparing for an Incubator Seed Management Committee (ISMC) jury defense and need simulated mock practice.",
  "You need a bank-grade 40+ page Detailed Project Report (DPR) with 3-5 year financial modeling for scheme sanction.",
  "You are scaling an MSME manufacturing or service enterprise and want to maximize PMEGP / CGTMSE capital subsidies.",
  "You want statutory Section 80-IAC certification to secure a 3-year 100% corporate tax holiday for your startup.",
  "You refuse to work with dubious middlemen who demand undeclared equity cuts or high upfront cash tokens."
];

export default function WhyChooseUsPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Why Choose VenturesNodes",
    "description": "Discover why Indian founders choose VenturesNodes over traditional brokers: bank-grade DPR structuring, zero equity dilution, and 190+ incubator alignment.",
    "publisher": {
      "@type": "Organization",
      "name": "VenturesNodes",
      "url": "https://venturesnodes.com"
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <JsonLd data={pageSchema} />
      
      {/* Page Hero Header */}
      <PageHero 
        title="Why Choose Us"
        breadcrumb={[
          { name: "Home", href: "/" },
          { name: "Why Choose Us", href: "/why-choose-us" }
        ]}
      />

      {/* =================================================================== */}
      {/* 1. CORE SECTION: THE INTEGRITY DIFFERENCE (FROM SCREENSHOT)         */}
      {/* =================================================================== */}
      <WhyChooseUs />

      {/* =================================================================== */}
      {/* 2. STATISTICAL PROOF & INSTITUTIONAL TRUST METRICS                  */}
      {/* =================================================================== */}
      <section className="py-14 bg-[#0E173C] text-white border-y border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-[#0493B1]/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-white/10">
            {TRUST_METRICS.map((metric, idx) => (
              <div 
                key={metric.label} 
                className={`flex flex-col items-center text-center ${idx > 0 ? "pt-6 sm:pt-0 sm:pl-6 lg:pl-8" : ""}`}
              >
                <span className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-[#0493B1] tracking-tight mb-1">
                  {metric.value}
                </span>
                <span className="font-heading font-bold text-sm sm:text-base text-white mb-1">
                  {metric.label}
                </span>
                <span className="font-body text-xs text-white/60">
                  {metric.subtext}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. HEAD-TO-HEAD COMPARISON MATRIX: VENTURESNODES VS BROKERS         */}
      {/* =================================================================== */}
      <section className="py-20 md:py-28 bg-slate-50/60 relative overflow-hidden border-b border-slate-200">
        <div className="container-custom max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs font-bold font-heading uppercase tracking-wider mb-4 shadow-sm">
              <Scale className="w-3.5 h-3.5 text-[#0493B1]" />
              <span>Head-To-Head Comparison</span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#0E173C] tracking-tight leading-tight">
              Institutional Advisory vs. Traditional Brokers
            </h2>

            <p className="mt-4 font-body text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              How our structured, bank-grade consulting model safeguards your equity, protects your proprietary IP, and dramatically outperforms unverified middlemen.
            </p>
          </div>

          {/* Comparison Cards Grid */}
          <div className="space-y-6 max-w-5xl mx-auto">
            {COMPARISON_DIMENSIONS.map((item, idx) => (
              <div 
                key={item.dimension}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(14,23,60,0.04)] hover:shadow-[0_8px_30px_rgba(14,23,60,0.08)] transition-all"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-[#0E173C] text-white flex items-center justify-center text-xs font-heading font-black">
                      {idx + 1}
                    </span>
                    <h3 className="font-heading font-black text-lg sm:text-xl text-[#0E173C]">
                      {item.dimension}
                    </h3>
                  </div>
                  <span className="text-[11px] font-heading font-bold text-[#0493B1] uppercase tracking-wider px-3 py-1 rounded-full bg-[#0493B1]/10">
                    {item.category}
                  </span>
                </div>

                {/* Two-Column Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left: VenturesNodes (The Institutional Standard) */}
                  <div className="p-5 rounded-2xl bg-[#0E173C]/[0.03] border border-[#0E173C]/10 relative group">
                    <div className="flex items-center gap-2 text-[#0E173C] font-heading font-bold text-sm sm:text-base mb-2">
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      <span>VenturesNodes Methodology</span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-[#0E173C] mb-1.5">
                      {item.venturesNodes.title}
                    </h4>
                    <p className="font-body text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {item.venturesNodes.desc}
                    </p>
                  </div>

                  {/* Right: Traditional Brokers (The Risk) */}
                  <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-100 relative group">
                    <div className="flex items-center gap-2 text-rose-800 font-heading font-bold text-sm sm:text-base mb-2">
                      <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                      <span>Traditional Brokers / Agents</span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-rose-900 mb-1.5">
                      {item.traditionalBrokers.title}
                    </h4>
                    <p className="font-body text-xs sm:text-[13px] text-rose-800/80 leading-relaxed">
                      {item.traditionalBrokers.desc}
                    </p>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. FOUNDER SELF-DIAGNOSTIC: IS VENTURESNODES RIGHT FOR YOU?         */}
      {/* =================================================================== */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#0E173C]/[0.02] via-white to-[#0493B1]/[0.04] border border-[#0E173C]/15 shadow-sm">
            
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold font-heading uppercase tracking-wider text-[#0493B1] block mb-2">
                Founder Self-Assessment
              </span>
              <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0E173C] tracking-tight">
                Is VenturesNodes the Right Partner for Your Venture?
              </h3>
              <p className="font-body text-sm text-slate-600 mt-3 leading-relaxed">
                If you resonate with two or more of the following institutional mandates, our senior advisory team is built uniquely for your growth stage:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
              {FOUNDER_CHECKLIST.map((point, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-[#0E173C]/30 transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-[#10B981]/15 text-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <p className="font-body text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600 font-body">
                <Lock className="w-4 h-4 text-[#0E173C]" />
                <span>All consultations are conducted under a mutual 100% NDA.</span>
              </div>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0E173C] font-heading hover:text-[#0493B1] transition-colors"
              >
                <span>Take Complete Scheme Eligibility Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. FINAL EXECUTIVE BRIEFING CALLOUT CTA                             */}
      {/* =================================================================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[#0E173C] text-white shadow-2xl relative overflow-hidden border border-white/15">
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-3xl space-y-6">
              
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-white font-heading">
                  Executive Founder Briefing &bull; 100% NDA Protected
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight">
                Partner With Our Dedicated Startup &amp; Scheme Advisory Desk
              </h2>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-body">
                Whether you are structuring your initial Private Limited incorporation, preparing for an Incubator Seed Management Committee (ISMC) jury defense, or evaluating your grant eligibility across central and state schemes, our senior partners are here to guide you with uncompromising precision.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link 
                  href="/contact" 
                  className="bg-white text-[#0E173C] hover:bg-white/90 py-4 px-8 text-xs sm:text-sm font-bold !rounded-xl shadow-lg transition-all inline-flex items-center gap-2 font-heading"
                >
                  <PhoneCall className="w-4 h-4 text-[#0E173C]" />
                  <span>Schedule Executive Briefing</span>
                  <ArrowRight className="w-4 h-4 text-[#0E173C]" />
                </Link>
                <a 
                  href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20would%20like%20to%20schedule%20an%20executive%20founder%20briefing%20with%20your%20senior%20advisors."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 font-heading"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
