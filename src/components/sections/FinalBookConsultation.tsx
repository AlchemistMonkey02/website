"use client";

import React from "react";
import { PhoneCall, MessageCircle, ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Lock } from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import Link from "next/link";

interface FinalBookConsultationProps {
  data?: {
    badge?: string;
    title?: string;
    description?: string;
    buttonText?: string;
  };
}

export const FinalBookConsultation = ({ data }: FinalBookConsultationProps) => {
  const badge = data?.badge || "Free Founder Strategy Briefing";
  const title = data?.title || "Ready to Secure Non-Dilutive Capital & Scale Your Enterprise?";
  const description = data?.description || "Book your free 1-on-1 strategy session with our senior scheme advisors. We evaluate your grant eligibility, audit statutory prerequisites, and chart your path to sovereign capital.";
  const buttonText = data?.buttonText || "Book Consultation for Free";

  const handleBook = (e: React.MouseEvent) => {
    e.preventDefault();
    openServiceApplyModal({
      serviceTitle: "Free Executive Strategy Consultation",
      category: "Free Strategy Consultation"
    });
  };

  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden border-t border-slate-200/80">
      <div className="container-custom relative z-10">
        <div className="p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[linear-gradient(135deg,#0493B1_0%,#0E173C_45%,#252122_100%)] text-white shadow-2xl relative overflow-hidden border border-[#0493B1]/35">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-[#0493B1]/25 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0E173C]/60 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#38D2F0] font-heading">
                {badge} &bull; 100% Confidential
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white leading-[1.15] tracking-tight">
              {title}
            </h2>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-body max-w-2xl mx-auto">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleBook}
                className="btn-primary w-full sm:w-auto py-4 px-10 text-sm sm:text-base font-bold shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-all !rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20would%20like%20to%20book%20a%20free%20consultation%20with%20your%20senior%20advisors."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm sm:text-base font-bold transition-all shadow-lg shadow-emerald-500/20 inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 3 Trust Seals Under Buttons */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300 font-body">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Free Initial Assessment</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4 text-primary shrink-0" />
                <span>Strict Non-Disclosure Protection</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Hidden Broker Cuts</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

