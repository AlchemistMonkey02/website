"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Landmark, HeartHandshake, ArrowRight } from "lucide-react";
import Link from "next/link";

const benefits = [
  {
    title: "DEDICATED 1-ON-1 GUIDANCE",
    description: "Work directly with an assigned scheme advisor who reviews your business model, pitch deck, and filings.",
    icon: HeartHandshake,
  },
  {
    title: "END-TO-END COMPLIANCE",
    description: "From incorporation to Udyam, DPIIT recognition, and tax registrations, we manage statutory requirements.",
    icon: FileCheck,
  },
  {
    title: "OFFICIAL SCHEME ROADMAP",
    description: "Clear, structured navigation through Startup India Seed Fund, RKVY, and MSME subsidy eligibility.",
    icon: Landmark,
  },
  {
    title: "COMPLETE TRANSPARENCY",
    description: "Straightforward advisory fees, honest feasibility checks, and zero exaggerated claims or hidden clauses.",
    icon: ShieldCheck,
  },
];

const ICON_MAP: Record<string, any> = {
  HeartHandshake,
  FileCheck,
  Landmark,
  ShieldCheck
};

interface BenefitsProps {
  data?: {
    title: string;
    description: string;
    icon?: string;
  }[];
}

export const Benefits = ({ data }: BenefitsProps) => {
  const displayBenefits = data && data.length > 0 ? data : benefits;

  return (
    <section className="bg-secondary py-20 md:py-28 overflow-hidden relative">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Content Left */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-12 bg-primary" />
              <span className="text-primary font-heading font-bold uppercase tracking-[0.2em] text-xs">
                Our Core Principles
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.15] font-heading tracking-tight">
              A Transparent Approach to <br />
              <span className="text-primary">Startup Growth & Schemes</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-body">
              As a dedicated startup advisory firm, VenturesNodes focuses on genuine handholding for founders. We simplify the bureaucratic landscape so you can focus on building your product and serving customers.
            </p>

            <div className="pt-2">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                <span>Talk to an Advisor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-8 rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative group">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
                alt="Startup Advisory Meeting" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-secondary/30 mix-blend-multiply" />
            </div>
          </div>

          {/* Cards Right */}
          <div className="flex flex-col gap-5">
            {displayBenefits.map((item: any, idx: number) => {
              const IconComponent = typeof item.icon === "string" ? (ICON_MAP[item.icon] || ShieldCheck) : (item.icon || ShieldCheck);
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white/[0.04] backdrop-blur-md border border-white/10 p-6 sm:p-7 rounded-2xl hover:bg-white/[0.08] transition-all duration-300 hover:border-primary/40 group"
                >
                  <div className="flex items-start gap-5">
                    <div className="h-12 w-12 bg-primary/15 rounded-xl flex items-center justify-center text-primary group-hover:text-white group-hover:bg-primary transition-all duration-300 shrink-0 border border-primary/25">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-heading font-bold text-base sm:text-lg mb-1 tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};