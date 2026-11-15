"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface IncubationProps {
  data?: {
    subtitle?: string;
    title?: string;
    description?: string;
    features?: string[];
    phone?: string;
    ctaText?: string;
    secondaryCtaText?: string;
  } | null;
}

export const Incubation = ({ data }: IncubationProps) => {
  const subtitle = data?.subtitle || "04 • ABOUT VENTURESNODES";
  const title = data?.title || "Who We Are & What We Do";
  const description = data?.description || 
    "VenturesNodes is India's dedicated executive business consultancy and technology advisory firm. We bridge high-potential Indian startups, MSMEs, and enterprises with non-dilutive sovereign capital, bank-grade Detailed Project Reports (DPR), bespoke AI automation, and institutional compliance.";

  const features = data?.features || [
    "Our Mission: Democratize non-dilutive capital and modern technology across Bharat without surrendering promoter equity.",
    "What We Do: Bank-grade DPR financial modeling, central & state grant routing (SISFS, PMEGP, RKVY), and AI transformation.",
    "Business Approach: Research-driven financial engineering, 100% equity preservation, and direct alignment with 190+ accredited incubators."
  ];

  const phone = data?.phone || "+91 70231 49122";
  const ctaText = data?.ctaText || "Get Consultation";
  const secondaryCtaText = data?.secondaryCtaText || "Explore Our Mission & Vision";

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden border-y border-slate-100" id="about">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[600px] h-[350px] bg-[#0E173C]/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#0E173C]/2 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2-Column Showcase Grid matching Reference Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: 3-Image Executive Collage */}
          <div className="lg:col-span-6 relative">
            
            {/* Background Decorative Accent Shapes */}
            <div className="absolute -top-6 -right-4 w-44 h-44 bg-[#0E173C]/10 rounded-3xl -z-10 rotate-12 blur-xs pointer-events-none" />
            <div className="absolute -bottom-8 -left-6 w-56 h-56 bg-[#0E173C]/5 rounded-full blur-2xl -z-10 pointer-events-none" />

            {/* Collage Stage Container */}
            <div className="relative max-w-[520px] mx-auto">
              
              {/* Top Row: Two Complementary Consulting Photos */}
              <div className="grid grid-cols-12 gap-4 sm:gap-5 items-end mb-4 sm:mb-5">
                
                {/* Photo 1: Consultant with laptop and coffee */}
                <div className="col-span-6 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-[5px] border-white aspect-[4/4.8] relative bg-slate-100 group">
                  <Image
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                    alt="Senior Consultant at VenturesNodes"
                    fill
                    sizes="(max-width: 768px) 50vw, 300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Photo 2: Strategic Discussion & Collaboration */}
                <div className="col-span-6 rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-[5px] border-white aspect-[4/4] relative bg-slate-100 group">
                  <Image
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800"
                    alt="Strategic Advisory Team Collaboration"
                    fill
                    sizes="(max-width: 768px) 50vw, 300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

              </div>

              {/* Bottom Row: Full Professional Team Seated Together */}
              <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-[5px] border-white aspect-[16/9.5] bg-slate-100 group">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200"
                  alt="VenturesNodes Dedicated Advisory Team"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

            </div>

          </div>

          {/* Right Column: Content, Key Features & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Top Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-primary font-heading font-extrabold uppercase tracking-[0.18em] text-xs sm:text-[13px]">
                {subtitle}
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0E173C] font-heading tracking-tight leading-[1.18] mb-5">
              {title}
            </h2>

            {/* Paragraph */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-body mb-6">
              {description}
            </p>

            {/* 3 Checkmark Feature Points */}
            <div className="space-y-3.5 mb-7">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#0E173C] text-white border border-[#0E173C] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <p className="text-[#0E173C] font-semibold text-xs sm:text-[14px] leading-snug">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Inquiry Contact Row */}
            <div className="mb-8 flex items-center gap-2 text-slate-700 text-sm sm:text-base font-medium">
              <span>Call to ask any question</span>
              <a 
                href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                className="text-[#0E173C] font-bold hover:underline tracking-wide font-heading"
              >
                {phone}
              </a>
            </div>

            {/* Two Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: "Advisory Strategy Consultation", category: "Integrity Review" })}
                className="btn-primary py-3.5 px-8 rounded-xl font-bold text-sm sm:text-base shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-all text-center"
              >
                {ctaText}
              </button>

              <Link
                href="/about"
                className="py-3.5 px-8 rounded-xl font-bold text-sm sm:text-base border border-[#0E173C]/20 text-[#0E173C] hover:bg-[#0E173C]/5 hover:border-[#0E173C]/40 transition-all text-center"
              >
                {secondaryCtaText}
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
