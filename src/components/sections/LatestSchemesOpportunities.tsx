"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  ArrowRight, 
  Coins, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp,
  Play,
  RotateCcw
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export interface SchemeOpportunity {
  id: string;
  name: string;
  code: string;
  amount: string;
  equity: string;
  category: "seed" | "subsidy" | "tax" | "credit";
  categoryLabel: string;
  deadline: string;
  description: string;
  highlights: string[];
}

const NINE_SCHEMES: SchemeOpportunity[] = [
  {
    id: "sisfs",
    name: "Startup India Seed Fund Scheme",
    code: "SISFS / DPIIT",
    amount: "Upto ₹50 Lakhs",
    equity: "100% Non-Dilutive Capital",
    category: "seed",
    categoryLabel: "Seed Grant & Debt",
    deadline: "Open All Year",
    description: "Financial assistance for proof-of-concept, prototype development, product trials, market entry, and commercialization through accredited incubators.",
    highlights: ["₹20 Lakhs grant for PoC validation", "₹50 Lakhs convertible debentures", "190+ accredited incubators"]
  },
  {
    id: "pmegp",
    name: "Prime Minister's Employment Generation",
    code: "PMEGP / KVIC",
    amount: "Upto 35% Subsidy",
    equity: "Capital Bank Subsidy",
    category: "subsidy",
    categoryLabel: "Capital Subsidy",
    deadline: "Active Fiscal Cycle",
    description: "Credit-linked sovereign subsidy for micro-enterprises in manufacturing (loans up to ₹50L) and service sectors (up to ₹20L) with up to 35% direct government grant.",
    highlights: ["15% to 35% margin money grant", "Bank project loan up to ₹50 Lakhs", "Special rural & women quotas"]
  },
  {
    id: "80-iac",
    name: "Section 80-IAC 3-Year Tax Holiday",
    code: "CBDT / IMB",
    amount: "100% Tax Exemption",
    equity: "Statutory Tax Relief",
    category: "tax",
    categoryLabel: "Tax Exemption",
    deadline: "10-Year Incorporation Window",
    description: "Complete exemption from corporate income tax for any consecutive 3 out of 10 years for innovative DPIIT-recognized Private Limited companies and LLPs.",
    highlights: ["Zero corporate tax for 3 years", "Turnover eligible up to ₹100 Cr", "IMB certification defense support"]
  },
  {
    id: "birac-big",
    name: "Biotechnology Ignition Grant",
    code: "BIRAC / BIG",
    amount: "Upto ₹50 Lakhs",
    equity: "Non-Dilutive Grant",
    category: "seed",
    categoryLabel: "Biotech & MedTech",
    deadline: "Biannual Call",
    description: "India's premier sovereign grant for early-stage innovators in biotechnology, medical devices, diagnostics, industrial biotech, and bioinformatics.",
    highlights: ["Direct grant-in-aid", "No repayment required", "Mentorship from national research hubs"]
  },
  {
    id: "rkvy-raftaar",
    name: "RKVY RAFTAAR Agri-Startup Grant",
    code: "MoA / Agri-Gov",
    amount: "Upto ₹25 Lakhs",
    equity: "100% Grant Support",
    category: "seed",
    categoryLabel: "Agri-Tech & Allied",
    deadline: "Cohort Based",
    description: "Dedicated ministry grant funding for agriculture, farm mechanization, post-harvest processing, cold storage, and sustainable organic supply chain startups.",
    highlights: ["₹5 Lakhs ideation stipend", "₹25 Lakhs seed grant tranche", "Zero collateral required"]
  },
  {
    id: "nidhi-prayas",
    name: "DST NIDHI-PRAYAS Prototype Grant",
    code: "DST / GOI",
    amount: "Upto ₹10 Lakhs",
    equity: "100% Sovereign Grant",
    category: "seed",
    categoryLabel: "Hardware & Prototype",
    deadline: "Annual Cohorts",
    description: "Supports tech innovators to convert their innovative ideas into functional physical or digital prototypes with fab lab access and maker spaces.",
    highlights: ["Up to ₹10 Lakhs prototype funding", "18-month prototyping runway", "Access to national innovation labs"]
  },
  {
    id: "cgtmse",
    name: "CGTMSE Collateral-Free Credit",
    code: "SIDBI / MSME",
    amount: "Upto ₹5 Crore",
    equity: "Guaranteed Credit",
    category: "credit",
    categoryLabel: "Institutional Credit",
    deadline: "Continuous Window",
    description: "Government-backed collateral-free credit guarantee scheme enabling startups and manufacturing MSMEs to secure institutional term loans without third-party collateral.",
    highlights: ["Up to ₹500 Lakhs coverage", "Up to 85% credit guarantee", "Fast-track bank sanctions"]
  },
  {
    id: "msme-zed",
    name: "MSME ZED Certification Subsidy",
    code: "MSME / ZED",
    amount: "Upto 80% Subsidy",
    equity: "Quality & Testing Grant",
    category: "subsidy",
    categoryLabel: "Certification Subsidy",
    deadline: "Continuous Window",
    description: "Ministry subsidy covering up to 80% of certification costs for Zero Defect Zero Effect (ZED) quality ratings, unlocking preferential bank interest rates.",
    highlights: ["80% subsidy on Bronze/Silver/Gold", "Handholding consultancy included", "Subsidized bank interest concessions"]
  },
  {
    id: "stand-up-india",
    name: "Stand-Up India Scheme",
    code: "DFS / MOF",
    amount: "₹10L to ₹1 Crore",
    equity: "Greenfield Term Loan",
    category: "credit",
    categoryLabel: "Enterprise Credit",
    deadline: "Open All Year",
    description: "Bank loans between ₹10 Lakhs and ₹1 Crore to at least one SC/ST borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise.",
    highlights: ["Composite term & working capital loan", "Margin money support up to 15%", "Priority sanction via public banks"]
  }
];

export const LatestSchemesOpportunities = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  React.useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.load();
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  }, []);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const filteredSchemes = selectedCategory === "all"
    ? NINE_SCHEMES
    : NINE_SCHEMES.filter(s => s.category === selectedCategory);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden border-t border-slate-100">
      
      {/* Ambient Radial Soft Floor Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[650px] bg-[#0E173C]/[0.018] blur-[160px] pointer-events-none rounded-full" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 relative z-10">

        {/* Section Header: Integrated cleanly into page story */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Sparkles className="w-3.5 h-3.5 text-[#0E173C]" />
            <span>07.5 &bull; Sovereign Capital Conduit</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0E173C] tracking-tight font-heading leading-[1.12] mb-4">
            Explore Latest Opportunities
          </h2>

          <p className="text-[#0E173C]/75 text-base sm:text-lg md:text-xl leading-relaxed font-body max-w-3xl mx-auto">
            VenturesNodes channels non-dilutive sovereign capital, capital subsidies, and institutional grants directly into your startup—transforming policy into scalable growth.
          </p>
        </div>

        {/* ============================================================== */}
        {/* FULL-PAGE PANORAMIC 3D SHOWCASE (STRETCHED TO COMPLETE WIDTH)  */}
        {/* ============================================================== */}
        <div className="w-full mb-16 sm:mb-20 lg:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-center">
            
            {/* LEFT WING: Sovereign Conduit Pipeline & Sourced Schemes */}
            <div className="lg:col-span-3 flex flex-col gap-3.5 order-2 lg:order-1">
              
              {/* Badge: VenturesNodes Official Sovereign Conduit */}
              <div className="flex items-center gap-3 bg-white border border-[#0E173C]/15 shadow-sm rounded-2xl p-4">
                <img src="/logo.png" alt="VenturesNodes Official Emblem" className="w-8 h-8 object-contain shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-[#0E173C] font-heading uppercase tracking-wide">
                    VenturesNodes
                  </h4>
                  <p className="text-[11px] text-[#0E173C]/65 font-mono font-medium">
                    Sovereign Grant Conduit
                  </p>
                </div>
              </div>

              {/* Card 1: Seed Fund Sourcing */}
              <div className="bg-white border border-[#0E173C]/10 rounded-2xl p-4 shadow-xs hover:border-[#0E173C]/30 hover:shadow-md transition-all">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#0E173C]/5 text-[#0E173C] uppercase">
                    SISFS / DPIIT
                  </span>
                  <span className="text-xs font-extrabold text-[#0E173C] font-heading">
                    Upto ₹50 Lakhs
                  </span>
                </div>
                <p className="text-xs text-[#0E173C]/80 font-body leading-relaxed">
                  Direct non-dilutive prototype & seed funding through 190+ accredited incubators.
                </p>
              </div>

              {/* Card 2: Capital Subsidy */}
              <div className="bg-white border border-[#0E173C]/10 rounded-2xl p-4 shadow-xs hover:border-[#0E173C]/30 hover:shadow-md transition-all">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#0E173C]/5 text-[#0E173C] uppercase">
                    PMEGP / KVIC
                  </span>
                  <span className="text-xs font-extrabold text-[#0E173C] font-heading">
                    Upto 35% Subsidy
                  </span>
                </div>
                <p className="text-xs text-[#0E173C]/80 font-body leading-relaxed">
                  Sovereign margin money grant for micro & small manufacturing & service units.
                </p>
              </div>

              {/* Card 3: Tax Holiday */}
              <div className="bg-white border border-[#0E173C]/10 rounded-2xl p-4 shadow-xs hover:border-[#0E173C]/30 hover:shadow-md transition-all">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#0E173C]/5 text-[#0E173C] uppercase">
                    Section 80-IAC
                  </span>
                  <span className="text-xs font-extrabold text-[#0E173C] font-heading">
                    100% Tax Free
                  </span>
                </div>
                <p className="text-xs text-[#0E173C]/80 font-body leading-relaxed">
                  Zero corporate income tax for any 3 consecutive years in a 10-year block.
                </p>
              </div>

              {/* Continuous Flow Badge */}
              <div className="hidden lg:flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#0E173C]/[0.03] border border-[#0E173C]/10 text-[11px] font-mono font-semibold text-[#0E173C]/70">
                <span>Direct Conduit Disbursal</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0E173C]" />
              </div>

            </div>

            {/* CENTER: Massive 3D Continuous Flow Animation (Stretched Across Center Stage) */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center order-1 lg:order-2">
              <div className="relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] lg:max-w-[800px] xl:max-w-[840px] aspect-[896/1200] select-none flex items-center justify-center group">
                <video
                  ref={videoRef}
                  src="/venturesnodes-funding-journey.mp4?v=20261116_random_orientations"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  controls={false}
                  controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
                  onEnded={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      videoRef.current.play().catch(() => {});
                    }
                  }}
                  className="w-full h-full object-contain pointer-events-none select-none"
                  poster="/schemes-cascade-3d.png"
                >
                  <source src="/venturesnodes-funding-journey.mp4?v=20261116_random_orientations" type="video/mp4" />
                </video>

                {/* Subtle Interactive Status Pill */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#0E173C]/20 shadow-md text-[#0E173C] text-[11px] font-mono font-bold transition-all duration-300 pointer-events-auto">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Sovereign Grant Flow</span>
                  <button
                    onClick={toggleVideoPlayback}
                    className="ml-1 p-1 hover:bg-[#0E173C]/10 rounded-md transition-colors"
                    title={isPlaying ? "Pause Flow" : "Play Flow"}
                  >
                    {isPlaying ? <RotateCcw className="w-3 h-3 text-[#0E173C]" /> : <Play className="w-3 h-3 text-[#0E173C]" />}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT WING: Client Success Reception, Thought Bubble & Action */}
            <div className="lg:col-span-3 flex flex-col gap-3.5 order-3">
              
              {/* Client Thought Bubble */}
              <div className="relative bg-white border-2 border-[#0E173C] text-[#0E173C] rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-start gap-2.5">
                  <span className="text-xl shrink-0 mt-0.5">💭</span>
                  <div>
                    <h4 className="font-heading font-extrabold text-sm text-[#0E173C] leading-snug">
                      "Our Grants Are Sanctioned!"
                    </h4>
                    <p className="text-xs text-[#0E173C]/75 font-body leading-relaxed mt-1">
                      100% Retained Equity & Sovereign Capital Infusion directly into our Business Tub.
                    </p>
                  </div>
                </div>
              </div>

              {/* Stat 1: Zero Equity Dilution */}
              <div className="bg-[#0E173C] text-white rounded-2xl p-4 shadow-sm flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-lg font-black font-heading leading-tight">
                    100% Equity Retained
                  </div>
                  <div className="text-[11px] text-white/70 font-body">
                    Zero promoter shares pledged or diluted
                  </div>
                </div>
              </div>

              {/* Stat 2: Incubator Network */}
              <div className="bg-white border border-[#0E173C]/10 rounded-2xl p-4 shadow-xs">
                <div className="text-2xl font-black font-heading text-[#0E173C] leading-tight">
                  190+ Accredited Hubs
                </div>
                <div className="text-xs text-[#0E173C]/75 font-body mt-0.5">
                  Direct alignment with national IIT, IIM, and DST incubators
                </div>
              </div>

              {/* Instant Action Button */}
              <button
                onClick={() => openServiceApplyModal({
                  serviceTitle: "Sovereign Scheme Eligibility Audit",
                  category: "Latest Schemes & Opportunities"
                })}
                className="w-full bg-[#0E173C] hover:bg-[#1a2b6d] text-white text-xs sm:text-sm font-bold py-3.5 px-5 rounded-xl transition-all duration-200 font-heading cursor-pointer shadow-md flex items-center justify-center gap-2 group"
              >
                <span>Check Your Grant Eligibility</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* DIRECTLY BELOW: 9 SCHEME OPPORTUNITIES IN A 3X3 GRID           */}
        {/* ============================================================== */}
        <div className="max-w-6xl mx-auto">
          
          {/* Subheading & Filter Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 border-b border-[#0E173C]/10 pb-6">
            <div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#0E173C]">
                Flagship Central Government Schemes & Grants
              </h3>
              <p className="text-xs sm:text-sm text-[#0E173C]/70 font-body mt-0.5">
                Select your startup category to explore all 9 verified government scheme pathways.
              </p>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "All 9 Schemes" },
                { id: "seed", label: "Seed Grants (3)" },
                { id: "subsidy", label: "Capital Subsidies (2)" },
                { id: "tax", label: "Tax Exemption (1)" },
                { id: "credit", label: "Guaranteed Credit (3)" },
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#0E173C] text-white shadow-md shadow-[#0E173C]/20 scale-105"
                        : "bg-white text-[#0E173C]/80 border border-[#0E173C]/15 hover:border-[#0E173C]/40 hover:text-[#0E173C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3x3 Responsive Grid of 9 Schemes */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredSchemes.map((scheme) => (
                <motion.div
                  key={scheme.id}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl border border-[#0E173C]/15 hover:border-[#0E173C] p-6 shadow-sm hover:shadow-xl hover:shadow-[#0E173C]/10 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Header: Code & Sanction Amount */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#0E173C]/5 text-[#0E173C] uppercase tracking-wider">
                        {scheme.code}
                      </span>
                      <span className="text-sm font-extrabold text-[#0E173C] font-heading">
                        {scheme.amount}
                      </span>
                    </div>

                    {/* Scheme Name */}
                    <h4 className="font-heading font-bold text-lg text-[#0E173C] leading-snug mb-2.5">
                      {scheme.name}
                    </h4>

                    {/* Equity Tag */}
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0E173C] bg-[#0E173C]/5 px-2.5 py-1 rounded-md mb-3.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0E173C]" />
                      <span>{scheme.equity}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-[#0E173C]/75 font-body leading-relaxed mb-4 line-clamp-3">
                      {scheme.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1.5 mb-5 border-t border-[#0E173C]/10 pt-3.5">
                      {scheme.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-[#0E173C]/80 font-body">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Apply Button */}
                  <button
                    onClick={() => openServiceApplyModal({ 
                      serviceTitle: scheme.name, 
                      category: "Latest Schemes & Opportunities" 
                    })}
                    className="w-full bg-white text-[#0E173C] border border-[#0E173C]/20 hover:bg-[#0E173C] hover:text-white text-xs font-bold py-3 px-4 rounded-xl transition-all duration-200 font-heading cursor-pointer flex items-center justify-center gap-2 group-hover:border-[#0E173C] shadow-xs"
                  >
                    <span>Check Eligibility & Apply</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Action Ribbon */}
          <div className="mt-12 rounded-2xl bg-[#0E173C] text-white p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <Coins className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base sm:text-lg text-white">
                  Not Sure Which of These 9 Schemes Fits You Best?
                </h4>
                <p className="text-white/75 text-xs sm:text-sm font-body mt-1">
                  Our chartered grant analysts evaluate your entity age, sector, and project costs to calculate maximum non-dilutive sanctions under strict NDA.
                </p>
              </div>
            </div>

            <button
              onClick={() => openServiceApplyModal({ serviceTitle: "Complete 9-Scheme Audit", category: "Latest Schemes" })}
              className="bg-white text-[#0E173C] hover:bg-white/90 text-xs sm:text-sm font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shrink-0 font-heading cursor-pointer shadow-lg whitespace-nowrap"
            >
              Book Free Grant Audit Call &rarr;
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
