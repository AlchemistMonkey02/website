"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  HelpCircle, 
  ChevronDown, 
  Sparkles, 
  ArrowRight, 
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Building2,
  Coins
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import { Faq3DCharacter } from "@/components/ui/Faq3DCharacter";

export interface FaqItem {
  question: string;
  answer: string;
  category?: "grants" | "tax" | "incorporation" | "incubation";
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "Do government grants require me to give up equity in my startup?",
    answer: "No. Flagship central government seed grants—such as the Startup India Seed Fund Scheme (SISFS up to ₹20 Lakhs grant tranche), BIRAC Biotechnology Ignition Grant (up to ₹50 Lakhs), and DST NIDHI-PRAYAS (up to ₹10 Lakhs)—are 100% non-dilutive sovereign capital. You retain full promoter equity, voting power, and board autonomy.",
    category: "grants"
  },
  {
    question: "Can an early-stage startup with zero revenue or just an MVP apply for SISFS?",
    answer: "Yes, absolutely. The Startup India Seed Fund Scheme is explicitly formulated to support proof-of-concept (PoC), prototype fabrication, and product testing prior to commercialization. As long as your company is DPIIT-recognized, incorporated for less than 2 years at application time, and developing an innovative tech or business model, you are fully eligible.",
    category: "grants"
  },
  {
    question: "What is the difference between the PMEGP capital subsidy and the SISFS grant?",
    answer: "PMEGP (Prime Minister's Employment Generation Programme) is a credit-linked capital subsidy for micro-enterprises in manufacturing and service trades, providing 15% to 35% government subsidy on bank project loans up to ₹50 Lakhs. SISFS is an equity-free innovation grant/convertible debt scheme administered through accredited technology business incubators for tech and scalable startups.",
    category: "grants"
  },
  {
    question: "What are the mandatory requirements for the Section 80-IAC 3-year 100% tax holiday?",
    answer: "To qualify for Section 80-IAC: (1) The entity must be incorporated as a Private Limited Company or LLP between April 1, 2016 and March 31, 2025/extended; (2) Total annual turnover must not exceed ₹100 Crore in any financial year; (3) The business must hold valid DPIIT recognition; and (4) The entity must obtain certification from the Inter-Ministerial Board (IMB) proving innovation, scalability, and employment generation.",
    category: "tax"
  },
  {
    question: "How does VenturesNodes assist during the Incubator Seed Management Committee (ISMC) pitch?",
    answer: "The ISMC presentation is the critical hurdle where 80%+ of applicants falter due to unpreparedness. VenturesNodes conducts 2 rounds of simulated mock juries with seasoned venture advisors. We coach you on unit economics defense, TAM/SAM/SOM market sizing, fund tranche milestones, and intellectual property defensibility, ensuring you enter the official jury panel with total clarity.",
    category: "incubation"
  },
  {
    question: "Are founders in Tier-2, Tier-3 cities and rural India eligible for these schemes?",
    answer: "Yes, and in many cases they receive higher priority. For example, under PMEGP, rural units receive a 35% government subsidy compared to 15% for general urban units. Central schemes like SISFS and state startup initiatives actively allocate special quotas to foster entrepreneurship outside Tier-1 metros.",
    category: "grants"
  },
  {
    question: "How long does it typically take to incorporate a Private Limited Company in India?",
    answer: "The standard end-to-end incorporation timeline is 7 to 12 business days. This includes obtaining Director Digital Signature Certificates (DSC), Name Reservation via MCA SPICe+ Part A, drafting customized MoA & AoA, PAN/TAN generation, EPFO/ESIC enrollment, and receiving the final Certificate of Incorporation (COI).",
    category: "incorporation"
  },
  {
    question: "Can an existing sole proprietorship or LLP convert into a Private Limited Company?",
    answer: "Yes. Conversion under Chapter XXI of the Companies Act allows established sole proprietors and LLPs to convert into a Private Limited Company without triggering capital gains tax, provided that all statutory conditions, assets, and liabilities are mapped with full regulatory compliance.",
    category: "incorporation"
  }
];

const CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "grants", label: "Grants & SISFS" },
  { id: "tax", label: "Tax Exemption (80-IAC)" },
  { id: "incubation", label: "Incubation & Juries" },
  { id: "incorporation", label: "Company Formation" }
];

interface FounderFaqProps {
  data?: {
    badge?: string;
    title?: string;
    subtitle?: string;
    items?: FaqItem[];
  };
}

export const FounderFaq = ({ data }: FounderFaqProps) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const badge = data?.badge || "Founder Intelligence & FAQs";
  const title = data?.title || "Clear Answers to Critical Funding & Compliance Questions";
  const subtitle = data?.subtitle || "Everything you need to know about equity dilution, statutory compliance, scheme timelines, and jury evaluation criteria.";

  const rawItems = (data?.items && data.items.length > 0) ? data.items : DEFAULT_FAQS;

  const filteredItems = selectedCategory === "all" 
    ? rawItems 
    : rawItems.filter(item => (item.category || "grants") === selectedCategory);

  const toggleFaq = (index: number) => {
    setOpenIndices((prev) => 
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-[#0E173C]/10">
      
      {/* Background Subtle Ambient Wave Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(#0E173C 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }} />

      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/20 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <HelpCircle className="w-3.5 h-3.5 text-[#0E173C]" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E173C] tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-[#0E173C]/70 text-base md:text-lg leading-relaxed font-body">
            {subtitle}
          </p>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#0E173C] text-white shadow-md shadow-[#0E173C]/20 scale-105"
                      : "bg-white text-[#0E173C]/80 border border-[#0E173C]/15 hover:border-[#0E173C]/40 hover:text-[#0E173C]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Responsive Layout: Left 3D Animated Showcase, Right FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start max-w-6xl mx-auto mb-14">
          
          {/* LEFT COLUMN: Question Mark & Pondering Man Advisory Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <Faq3DCharacter maxWidth="w-full max-w-[440px]" />

            {/* Quick Action Help Card Underneath 3D Showcase */}
            <div className="bg-[#0E173C] text-white rounded-2xl p-6 border border-[#0E173C] shadow-xl flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-heading text-sm">
                    Have an Unlisted Question?
                  </h4>
                  <p className="text-white/75 text-xs font-body">
                    Get answers directly from our senior grant strategists under NDA.
                  </p>
                </div>
              </div>

              <button
                onClick={() => openServiceApplyModal({ serviceTitle: "Statutory Scheme Advisory", category: "Founder FAQ" })}
                className="w-full mt-2 bg-white text-[#0E173C] hover:bg-white/90 text-xs sm:text-sm font-bold py-3 px-4 rounded-xl transition-all duration-200 text-center font-heading cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-white/10"
              >
                <span>Ask a Scheme Advisor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: FAQ Accordion List */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div 
                key={selectedCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {filteredItems.map((item, idx) => {
                  const isOpen = openIndices.includes(idx);
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen 
                          ? "border-[#0E173C] shadow-lg shadow-[#0E173C]/10 ring-1 ring-[#0E173C]" 
                          : "border-[#0E173C]/15 hover:border-[#0E173C]/40 hover:shadow-xs"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer focus:outline-none group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-3 sm:gap-3.5 pr-2">
                          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md transition-colors mt-0.5 shrink-0 ${
                            isOpen ? "bg-[#0E173C] text-white" : "bg-[#0E173C]/5 text-[#0E173C]/70 group-hover:bg-[#0E173C]/10 group-hover:text-[#0E173C]"
                          }`}>
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className={`font-heading font-bold text-base sm:text-lg leading-snug transition-colors ${
                            isOpen ? "text-[#0E173C]" : "text-[#0E173C] group-hover:text-[#0E173C]"
                          }`}>
                            {item.question}
                          </span>
                        </div>

                        <motion.div 
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isOpen ? "bg-[#0E173C] text-white shadow-xs" : "bg-[#0E173C]/5 text-[#0E173C] group-hover:bg-[#0E173C]/15"
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-[#0E173C]/75 text-sm sm:text-base leading-relaxed font-body border-t border-[#0E173C]/10 pt-4">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
