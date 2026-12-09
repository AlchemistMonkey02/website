"use client";

import { motion } from "framer-motion";
import { ShieldCheck, FileCheck, Landmark, HeartHandshake, ArrowRight, Globe2 } from "lucide-react";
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
  ShieldCheck,
  briefcase: Landmark,
  globe: Globe2,
  shield: ShieldCheck,
};

interface BenefitsProps {
  data?: {
    title: string;
    description: string;
    icon?: string;
  }[];
  header?: {
    badge?: string;
    title?: string;
    description?: string;
    btnText?: string;
    btnLink?: string;
    image?: string;
  };
}

export const Benefits = ({ data, header }: BenefitsProps) => {
  const displayBenefits = data && data.length > 0 ? data : benefits;
  const badge = header?.badge || "Our Core Principles";
  const title = header?.title || "A Transparent Approach to Startup Growth & Schemes";
  const description =
    header?.description ||
    "As a dedicated startup advisory firm, VenturesNodes focuses on genuine handholding for founders. We simplify the bureaucratic landscape so you can focus on building your product and serving customers.";
  const btnText = header?.btnText || "Talk to an Advisor";
  const btnLink = header?.btnLink || "/contact";
  const image =
    header?.image ||
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=900";

  return (
    <section className="bg-[#0E173C] py-20 md:py-28 overflow-hidden relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Content Left */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-white font-heading font-bold uppercase tracking-[0.18em] text-[11px]">
                {badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-[1.18] font-heading tracking-tight">
              {title}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-body">
              {description}
            </p>

            <div className="pt-1">
              <Link
                href={btnLink}
                className="inline-flex items-center gap-2 bg-white text-[#0E173C] hover:bg-slate-100 font-heading font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-lg transition-all"
              >
                <span>{btnText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-4 rounded-2xl overflow-hidden shadow-2xl border border-white/15 relative aspect-[16/10]">
              <img
                src={image}
                alt="VenturesNodes Advisory Team Collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Cards Right */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {displayBenefits.map((item: any, idx: number) => {
              const fallbackIcons = [Landmark, Globe2, ShieldCheck, FileCheck];
              const IconComponent =
                typeof item.icon === "string"
                  ? ICON_MAP[item.icon] || fallbackIcons[idx % fallbackIcons.length]
                  : item.icon || fallbackIcons[idx % fallbackIcons.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="bg-white/[0.05] backdrop-blur-md border border-white/12 p-6 sm:p-7 rounded-2xl hover:bg-white/[0.09] hover:border-white/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-5">
                    <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center text-white group-hover:text-[#0E173C] group-hover:bg-white transition-all duration-300 shrink-0 border border-white/20">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-heading font-bold text-base sm:text-lg mb-1.5 tracking-tight">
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
