"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Landmark, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Search, 
  Coins, 
  Building2, 
  Sprout, 
  Award, 
  SlidersHorizontal,
  FileCheck2,
  HelpCircle,
  TrendingUp,
  Download
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import { openServiceKnowMoreModal } from "@/components/sections/ServiceKnowMoreModal";

export interface SchemeItem {
  id: string;
  title: string;
  category: "seed" | "msme" | "agri" | "dpiit";
  ministry: string;
  quantum: string;
  nature: string;
  stage: string;
  description: string;
  highlights: string[];
  slug?: string;
  brochurePdf?: string;
}

const DEFAULT_SCHEMES: SchemeItem[] = [
  {
    id: "sisfs",
    title: "Startup India Seed Fund Scheme (SISFS)",
    category: "seed",
    ministry: "DPIIT, Ministry of Commerce & Industry",
    quantum: "Up to ₹50 Lakhs",
    nature: "Non-Dilutive Grant / Soft Debt",
    stage: "Idea, PoC & Prototype",
    description: "Financial assistance to early-stage startups for proof of concept, prototype development, product trials, and market-entry commercialization via 190+ accredited incubators.",
    highlights: [
      "Up to ₹20 Lakhs as 100% grant for validation & prototype",
      "Up to ₹50 Lakhs via convertible debentures or debt for scaling",
      "Zero promoter equity dilution during grant tranche",
      "Incubation mentorship, lab access & testing support"
    ],
    slug: "seed-fund",
    brochurePdf: "/uploads/startup_india_seed_fund_brochure.pdf"
  },
  {
    id: "pmegp",
    title: "Prime Minister's Employment Generation (PMEGP)",
    category: "msme",
    ministry: "Ministry of MSME & KVIC",
    quantum: "Up to 35% Govt Subsidy",
    nature: "Credit-Linked Capital Subsidy",
    stage: "Manufacturing & Service Setup",
    description: "Credit-linked subsidy program aimed at generating self-employment through micro-enterprise ventures in both urban and rural non-farm sectors.",
    highlights: [
      "Project cost covered up to ₹50 Lakhs (Manufacturing) / ₹20 Lakhs (Services)",
      "Govt capital subsidy of 15% to 35% on total project cost",
      "Bank loan covers 60% to 75% with zero collateral up to ₹10 Lakhs",
      "Special priority & extra subsidy for women, SC/ST, and rural founders"
    ],
    slug: "pmegp-scheme",
    brochurePdf: "/uploads/pmegp_scheme_guidelines.pdf"
  },
  {
    id: "birac-big",
    title: "BIRAC Biotechnology Ignition Grant (BIG)",
    category: "seed",
    ministry: "Dept. of Biotechnology, Ministry of Science & Tech",
    quantum: "Up to ₹50 Lakhs",
    nature: "100% Equity-Free Grant",
    stage: "Ideation to Proof of Concept",
    description: "Prestige equity-free funding for biotech, medtech, healthcare, diagnostics, waste management, and synthetic biology innovations across India.",
    highlights: [
      "Up to ₹50 Lakhs disbursed in milestone tranches over 18 months",
      "100% equity-free; no repayment or personal collateral required",
      "Direct access to BIRAC bio-incubators and specialized labs",
      "Open to individual innovators, researchers, and early startups"
    ],
    slug: "birac-big-grant",
    brochurePdf: "/uploads/birac_big_guidelines.pdf"
  },
  {
    id: "cgtmse",
    title: "CGTMSE Collateral-Free Credit Guarantee",
    category: "msme",
    ministry: "Ministry of MSME & SIDBI",
    quantum: "Up to ₹5 Crore",
    nature: "Collateral-Free Institutional Credit",
    stage: "Working Capital & Plant Expansion",
    description: "Credit guarantee cover enabling micro and small enterprises to access bank loans for plant, machinery, and working capital without pledging third-party collateral.",
    highlights: [
      "Credit facility up to ₹5 Crore without third-party guarantee or property mortgage",
      "Guarantee coverage between 75% to 85% extended directly by SIDBI trust",
      "Reduced processing fees & competitive interest rates via scheduled banks",
      "Applicable for both term loans and working capital credit limits"
    ],
    slug: "cgtmse-scheme",
    brochurePdf: "/uploads/cgtmse_official_scheme_brochure.pdf"
  },
  {
    id: "rkvy-raftaar",
    title: "RKVY RAFTAAR Agribusiness Incubation",
    category: "agri",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    quantum: "Up to ₹25 - ₹50 Lakhs",
    nature: "100% Non-Dilutive Grant-in-Aid",
    stage: "Agri-Tech PoC & Market Scale",
    description: "Flagship central grant program providing financial support, incubation, and infrastructure to technology startups innovating in agriculture and allied domains.",
    highlights: [
      "₹5 Lakhs grant for idea stage (Idea2PoC / Agripreneurship Orientation)",
      "Up to ₹25 Lakhs grant for scale-up startups with functional prototypes",
      "Knowledge partnership with premier institutes like IARI, NIAM & IITs",
      "Zero equity dilution; focus on farmer income enhancement and food tech"
    ],
    slug: "rkvy-raftaar",
    brochurePdf: "/uploads/rkvy_raftaar_scheme_brochure.pdf"
  },
  {
    id: "dpiit-80iac",
    title: "Section 80-IAC 3-Year 100% Tax Holiday",
    category: "dpiit",
    ministry: "DPIIT & Inter-Ministerial Board (IMB)",
    quantum: "100% Profit Tax Exemption",
    nature: "Statutory Tax Exemption",
    stage: "DPIIT Recognized Startups",
    description: "Full statutory exemption from corporate income tax for 3 consecutive financial years out of the first 10 years of incorporation for qualifying startups.",
    highlights: [
      "100% exemption from corporate tax on business profits for 3 consecutive years",
      "Angel tax exemption under Section 56(2)(viib) of Income Tax Act",
      "80% government fee rebate on patent applications and 50% on trademarks",
      "Fast-track patent examination and green-channel trademark processing"
    ],
    slug: "dpiit-recognition",
    brochurePdf: "/uploads/dpiit_80iac_tax_exemption_guide.pdf"
  },
  {
    id: "nidhi-prayas",
    title: "DST NIDHI-PRAYAS Hardware Prototype Grant",
    category: "seed",
    ministry: "Department of Science & Technology (DST)",
    quantum: "Up to ₹10 Lakhs",
    nature: "Proof-of-Concept Hardware Grant",
    stage: "Idea to Physical Hardware Prototype",
    description: "Specialized grant support for young innovators to convert their innovative hardware, IoT, robotics, and clean-tech ideas into physical prototypes within 18 months.",
    highlights: [
      "Direct grant up to ₹10 Lakhs for raw materials, prototyping, and fabrication",
      "Access to PRAYAS FabLabs with high-end 3D printers, CNCs & oscilloscopes",
      "Individual innovators eligible without mandatory prior incorporation",
      "Pathway to subsequent NIDHI-Seed Support System (up to ₹1 Crore)"
    ],
    slug: "nidhi-prayas-grant",
    brochurePdf: "/uploads/nidhi_prayas_scheme_brochure.pdf"
  },
  {
    id: "zed-certification",
    title: "MSME Zero Defect Zero Effect (ZED) Scheme",
    category: "msme",
    ministry: "Ministry of MSME",
    quantum: "Up to 80% Subsidy",
    nature: "Govt Subsidy & Concessional Loans",
    stage: "Manufacturing & Quality Modernization",
    description: "Quality competitiveness program offering up to 80% government subsidy on certification, handholding fees, and 0.5% interest concessions on bank loans.",
    highlights: [
      "Financial assistance of up to ₹5 Lakhs for technology upgradation and testing",
      "Subsidy of 80% (Micro), 60% (Small), and 50% (Medium) on certification cost",
      "Interest rate concession of 0.5% on MSME bank loans for certified units",
      "Priority vendor empanelment for central government public procurement"
    ],
    slug: "zed-certification",
    brochurePdf: "/uploads/zed_certification_scheme_guide.pdf"
  }
];

const CATEGORIES = [
  { id: "all", label: "All Strategic Schemes", icon: Landmark },
  { id: "seed", label: "Seed Grants & SISFS (Up to ₹50L)", icon: Coins },
  { id: "msme", label: "MSME & Capital Subsidies (PMEGP)", icon: Building2 },
  { id: "agri", label: "Agri & Sector Cohorts (RKVY)", icon: Sprout },
  { id: "dpiit", label: "DPIIT & 80-IAC Tax Exemption", icon: Award }
];

interface GrantMatrixProps {
  data?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    description?: string;
    schemes?: SchemeItem[];
  };
}

export const GrantMatrix = ({ data }: GrantMatrixProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStage, setSelectedStage] = useState<string>("all");

  const badge = data?.badge || "Sovereign Funding & Non-Dilutive Capital Hub";
  const title = data?.title || "Central & State Government Schemes for Indian Startups";
  const subtitle = data?.subtitle || "Discover equity-free grants, credit-linked capital subsidies, and statutory tax exemptions tailored to your venture's stage and sector.";

  const allSchemes = useMemo(() => {
    return (data?.schemes && data.schemes.length > 0) ? data.schemes : DEFAULT_SCHEMES;
  }, [data]);

  const filteredSchemes = useMemo(() => {
    return allSchemes.filter((item) => {
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Stage filter
      if (selectedStage !== "all") {
        const stageMatch = item.stage.toLowerCase().includes(selectedStage.toLowerCase());
        if (!stageMatch) return false;
      }
      // Search filter
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesMinistry = item.ministry.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesQuantum = item.quantum.toLowerCase().includes(q);
        const matchesHighlights = item.highlights.some(h => h.toLowerCase().includes(q));
        if (!matchesTitle && !matchesMinistry && !matchesDesc && !matchesQuantum && !matchesHighlights) {
          return false;
        }
      }
      return true;
    });
  }, [allSchemes, selectedCategory, selectedStage, searchQuery]);

  const handleApply = (scheme: SchemeItem) => {
    openServiceApplyModal({
      serviceTitle: scheme.title,
      category: scheme.category === "seed" ? "Seed Fund & Grants" : scheme.category === "msme" ? "MSME Schemes" : "Advisory"
    });
  };

  const handleKnowMore = (scheme: SchemeItem) => {
    openServiceKnowMoreModal({
      title: scheme.title,
      subtitle: `${scheme.quantum} | ${scheme.nature}`,
      description: scheme.description,
      pdfUrl: scheme.brochurePdf || "/uploads/venturesnodes_service_guide.pdf",
      pdfName: `${scheme.title} - Official Guidelines & Dossier`,
      category: scheme.ministry,
      documents: scheme.highlights
    });
  };

  return (
    <section id="grant-matrix" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      {/* Subtle background ambient grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,23,60,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,23,60,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Sparkles className="w-3.5 h-3.5 text-[#0E173C]" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E173C] tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            {subtitle}
          </p>
        </div>


        {/* Filter Controls & Search */}
        <div className="flex flex-col gap-6 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/25 border border-primary scale-[1.02]"
                      : "bg-white text-slate-700 hover:text-primary hover:bg-slate-50 border border-slate-200 shadow-sm"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-primary"}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar & Stage Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="relative w-full sm:flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search schemes by name, ministry, grant quantum, or keyword..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 focus:bg-white border border-transparent focus:border-primary rounded-xl outline-none transition-all text-secondary placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:inline font-heading">
                Stage:
              </span>
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="w-full sm:w-auto px-3.5 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl text-secondary outline-none focus:border-primary cursor-pointer"
              >
                <option value="all">All Startup Stages</option>
                <option value="Idea">Idea / PoC Phase</option>
                <option value="Prototype">Prototype Ready</option>
                <option value="Market">Market Entry / Scaling</option>
              </select>
            </div>
          </div>
        </div>

        {/* Schemes Grid */}
        <AnimatePresence mode="popLayout">
          {filteredSchemes.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8"
            >
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-secondary font-heading">No matching schemes found</h3>
              <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
                Try loosening your search terms or view All Strategic Schemes. Our consultants can also review custom state-level incentives.
              </p>
              <button
                onClick={() => { setSelectedCategory("all"); setSelectedStage("all"); setSearchQuery(""); }}
                className="mt-4 px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-hover transition"
              >
                Reset All Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8">
              {filteredSchemes.map((scheme, idx) => (
                <motion.div
                  key={scheme.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-primary/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="p-6 sm:p-8">
                    
                    {/* Top Row: Ministry & Quantum Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
                        {scheme.ministry}
                      </span>
                      
                      <div className="flex items-center gap-1.5 bg-[#0E173C]/5 border border-[#0E173C]/15 px-3 py-1 rounded-md text-[#0E173C] font-bold text-xs">
                        <Coins className="w-3.5 h-3.5 text-[#0E173C]" />
                        <span>{scheme.quantum}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0E173C] font-heading leading-snug group-hover:text-[#0E173C] transition-colors mb-2">
                      {scheme.title}
                    </h3>

                    {/* Subtitle / Nature Tag */}
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span className="text-xs font-medium text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/15 px-2.5 py-0.5 rounded-full">
                        ✓ {scheme.nature}
                      </span>
                      <span className="text-xs font-medium text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/15 px-2.5 py-0.5 rounded-full">
                        Stage: {scheme.stage}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-body">
                      {scheme.description}
                    </p>

                    {/* Highlights List */}
                    <div className="space-y-2.5 border-t border-slate-100 pt-5">
                      <div className="text-xs font-bold text-secondary uppercase tracking-wider font-heading mb-3">
                        Key Strategic Provisions:
                      </div>
                      {scheme.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-body">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-4 sm:p-6 bg-slate-50/80 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      onClick={() => handleKnowMore(scheme)}
                      className="w-full sm:w-auto text-xs font-bold text-slate-600 hover:text-primary transition flex items-center justify-center gap-1.5 py-2.5 px-3 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Guidelines & Dossier</span>
                    </button>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <Link
                        href={scheme.slug ? `/services/${scheme.slug}` : "/services"}
                        className="flex-1 sm:flex-none text-xs font-bold text-secondary hover:text-primary border border-slate-200 bg-white hover:bg-slate-100 px-3.5 py-2.5 rounded-xl transition text-center"
                      >
                        Details
                      </Link>
                      <button
                        onClick={() => handleApply(scheme)}
                        className="flex-1 sm:flex-none btn-primary !py-2.5 !px-4 text-xs font-bold shadow-md shadow-primary/20 flex items-center justify-center gap-1.5 cursor-pointer !rounded-xl"
                      >
                        <span>Apply with Advisor</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Bottom Statutory Notice */}
        <div className="mt-12 text-center text-xs text-slate-500 max-w-2xl mx-auto flex items-center justify-center gap-2 font-body">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span>
            VenturesNodes is an independent strategic consultancy. Grant sanctions and subsidies are governed exclusively by respective ministries and accredited incubation committees pursuant to official statutory guidelines.
          </span>
        </div>

      </div>
    </section>
  );
};

