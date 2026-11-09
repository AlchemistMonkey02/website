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
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    question: "Do government grants require me to give up equity in my startup?",
    answer: "No. Flagship central government seed grants—such as the Startup India Seed Fund Scheme (SISFS up to ₹20 Lakhs grant tranche), BIRAC Biotechnology Ignition Grant (up to ₹50 Lakhs), and DST NIDHI-PRAYAS (up to ₹10 Lakhs)—are 100% non-dilutive sovereign capital. You retain full promoter equity, voting power, and board autonomy."
  },
  {
    question: "Can an early-stage startup with zero revenue or just an MVP apply for SISFS?",
    answer: "Yes, absolutely. The Startup India Seed Fund Scheme is explicitly formulated to support proof-of-concept (PoC), prototype fabrication, and product testing prior to commercialization. As long as your company is DPIIT-recognized, incorporated for less than 2 years at application time, and developing an innovative tech or business model, you are fully eligible."
  },
  {
    question: "What is the difference between the PMEGP capital subsidy and the SISFS grant?",
    answer: "PMEGP (Prime Minister's Employment Generation Programme) is a credit-linked capital subsidy for micro-enterprises in manufacturing and service trades, providing 15% to 35% government subsidy on bank project loans up to ₹50 Lakhs. SISFS is an equity-free innovation grant/convertible debt scheme administered through accredited technology business incubators for tech and scalable startups."
  },
  {
    question: "What are the mandatory requirements for the Section 80-IAC 3-year 100% tax holiday?",
    answer: "To qualify for Section 80-IAC: (1) The entity must be incorporated as a Private Limited Company or LLP between April 1, 2016 and March 31, 2025/extended; (2) Total annual turnover must not exceed ₹100 Crore in any financial year; (3) The business must hold valid DPIIT recognition; and (4) The entity must obtain certification from the Inter-Ministerial Board (IMB) proving innovation, scalability, and employment generation."
  },
  {
    question: "How does VenturesNodes assist during the Incubator Seed Management Committee (ISMC) pitch?",
    answer: "The ISMC presentation is the critical hurdle where 80%+ of applicants falter due to unpreparedness. VenturesNodes conducts 2 rounds of simulated mock juries with seasoned venture advisors. We coach you on unit economics defense, TAM/SAM/SOM market sizing, fund tranche milestones, and intellectual property defensibility, ensuring you enter the official jury panel with total clarity."
  },
  {
    question: "Are founders in Tier-2, Tier-3 cities and rural India eligible for these schemes?",
    answer: "Yes, and in many cases they receive higher priority. For example, under PMEGP, rural units receive a 35% government subsidy compared to 15% for general urban units. Central schemes like SISFS and state startup initiatives actively allocate special quotas to foster entrepreneurship outside Tier-1 metros."
  }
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

  const badge = data?.badge || "Founder Intelligence & FAQs";
  const title = data?.title || "Clear Answers to Critical Funding & Compliance Questions";
  const subtitle = data?.subtitle || "Everything you need to know about equity dilution, statutory compliance, scheme timelines, and jury evaluation criteria.";

  const items = (data?.items && data.items.length > 0) ? data.items : DEFAULT_FAQS;

  const toggleFaq = (index: number) => {
    setOpenIndices((prev) => 
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const halfLength = Math.ceil(items.length / 2);
  const leftColumnItems = items.slice(0, halfLength);
  const rightColumnItems = items.slice(halfLength);

  const renderFaqCard = (item: FaqItem, idx: number) => {
    const isOpen = openIndices.includes(idx);
    return (
      <div
        key={idx}
        className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
          isOpen 
            ? "border-primary/50 shadow-md shadow-primary/5 ring-1 ring-primary/20" 
            : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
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
              isOpen ? "bg-primary text-white" : "bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary"
            }`}>
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className={`font-heading font-bold text-base sm:text-lg leading-snug transition-colors ${
              isOpen ? "text-primary" : "text-secondary group-hover:text-primary"
            }`}>
              {item.question}
            </span>
          </div>

          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 mt-0.5 ${
            isOpen ? "bg-primary text-white rotate-180 shadow-xs" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
          }`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-slate-600 text-sm sm:text-base leading-relaxed font-body border-t border-slate-100 pt-4">
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden border-t border-slate-200/80">
      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary tracking-tight font-heading leading-[1.15] mb-5">
            {title}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            {subtitle}
          </p>
        </div>

        {/* Divided Half-and-Half Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6 max-w-6xl mx-auto mb-14 items-start">
          {/* Left Column */}
          <div className="space-y-4 sm:space-y-5">
            {leftColumnItems.map((item, colIdx) => renderFaqCard(item, colIdx))}
          </div>

          {/* Right Column */}
          <div className="space-y-4 sm:space-y-5">
            {rightColumnItems.map((item, colIdx) => renderFaqCard(item, halfLength + colIdx))}
          </div>
        </div>

        {/* Bottom Help Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-4xl mx-auto shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-secondary font-heading text-base">
                Have a specific question about your sector or entity?
              </h4>
              <p className="text-slate-500 text-xs sm:text-sm font-body">
                Our senior scheme analysts review company dossiers with complete NDA protection.
              </p>
            </div>
          </div>

          <button
            onClick={() => openServiceApplyModal({ serviceTitle: "Statutory Scheme Advisory", category: "Founder FAQ" })}
            className="btn-primary !py-2.5 !px-5 text-xs sm:text-sm font-bold shadow-md shadow-primary/25 cursor-pointer !rounded-xl shrink-0"
          >
            Ask an Advisor
          </button>
        </div>

      </div>
    </section>
  );
};

