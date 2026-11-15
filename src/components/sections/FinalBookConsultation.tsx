"use client";

import React from "react";
import { PhoneCall, MessageCircle, ArrowRight, ShieldCheck, CheckCircle2, Lock } from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface FinalBookConsultationProps {
  data?: {
    badge?: string;
    title?: string;
    description?: string;
    buttonText?: string;
  };
}

export const FinalBookConsultation = ({ data }: FinalBookConsultationProps) => {
  const badge = data?.badge || "14 • Direct Strategy & Advisory";
  const title = data?.title || "Let's Discuss Your Business Goals";
  const description = data?.description || "Book a 1-on-1 strategy consultation with our senior advisors or request a customized proposal. We evaluate your sovereign grant eligibility, audit technical prerequisites, and chart your path to scale.";
  const buttonText = data?.buttonText || "Book a Consultation";

  const handleBook = (e: React.MouseEvent) => {
    e.preventDefault();
    openServiceApplyModal({
      serviceTitle: "Executive Strategy Consultation",
      category: "Free Strategy Consultation"
    });
  };

  const handleRequestProposal = (e: React.MouseEvent) => {
    e.preventDefault();
    openServiceApplyModal({
      serviceTitle: "Custom Project & Scheme Proposal",
      category: "Request a Proposal"
    });
  };

  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="container-custom relative z-10">
        <div className="p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[#0E173C] text-white shadow-2xl relative overflow-hidden border border-white/15">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-white font-heading">
                {badge} &bull; 100% Confidential
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white leading-[1.15] tracking-tight">
              {title}
            </h2>

            {/* Description */}
            <p className="text-white/80 text-base sm:text-lg leading-relaxed font-body max-w-2xl mx-auto">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleBook}
                className="w-full sm:w-auto py-4 px-8 text-sm sm:text-base font-bold bg-white text-[#0E173C] hover:bg-white/90 shadow-xl transition-all !rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer font-heading"
              >
                <PhoneCall className="w-4 h-4 text-[#0E173C]" />
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4 text-[#0E173C]" />
              </button>

              <button
                onClick={handleRequestProposal}
                className="w-full sm:w-auto py-4 px-8 rounded-xl bg-transparent hover:bg-white/10 text-white text-sm sm:text-base font-bold transition-all border border-white/30 inline-flex items-center justify-center gap-2 cursor-pointer font-heading"
              >
                <span>Request a Proposal</span>
              </button>

              <a
                href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20with%20your%20senior%20advisors."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-bold transition-all border border-white/20 inline-flex items-center justify-center gap-2 font-heading"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 3 Trust Seals Under Buttons */}
            <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-white/80 font-body">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                <span>100% Free Initial Assessment</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4 text-white shrink-0" />
                <span>Strict Non-Disclosure Protection</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white shrink-0" />
                <span>Zero Hidden Broker Cuts</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

