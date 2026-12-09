"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { startupRegistrations } from "@/data/startupRegistrations";
import {
  Building2,
  Users,
  UserCheck,
  Briefcase,
  ShieldCheck,
  Globe,
  Landmark,
  Sprout,
  HeartHandshake,
  FileText,
  Award,
  Plane,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

const iconMap: Record<string, React.ElementType> = {
  proprietorship: UserCheck,
  partnership: Users,
  "one-person-company": Briefcase,
  "limited-liability-partnership": ShieldCheck,
  "private-limited-company": Building2,
  "public-limited-company": Landmark,
  "nidhi-company": FileText,
  "producer-company": Sprout,
  "section-8-company": HeartHandshake,
  "trust-registration": Award,
  "society-registration": Globe,
  "indian-subsidiary": Plane,
  "startup-india-registration": Rocket,
};

export default function StartupRegistrationPage() {
  return (
    <main className="min-h-screen bg-white pt-32 sm:pt-36 pb-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0E173C]/70 mb-3">
            STARTUP REGISTRATION
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-heading text-[#0E173C] leading-tight tracking-tight">
            A Wide Range of Entity &amp;{" "}
            <span className="text-[#0E173C]/85">Incorporation Services</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            Choose the right legal foundation for your venture. From Proprietorships and LLPs to
            investor-ready Private Limited Companies and DPIIT Startup India recognition.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {startupRegistrations.map((item, idx) => {
            const Icon = iconMap[item.slug] || Building2;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-[0_6px_24px_rgba(14,23,60,0.05)] hover:shadow-[0_16px_40px_rgba(14,23,60,0.12)] hover:border-[#0E173C]/40 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Top Image */}
                <div className="relative h-44 w-full overflow-visible bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Overlapping Circular Navy Icon Badge */}
                  <div className="absolute -bottom-6 left-6 w-12 h-12 rounded-full bg-[#0E173C] text-white flex items-center justify-center shadow-lg ring-4 ring-white">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="pt-9 pb-6 px-6 flex flex-col flex-1">
                  <Link href={`/startup-registration/${item.slug}`}>
                    <h2 className="text-lg font-bold font-heading text-[#0E173C] mb-2 hover:underline">
                      {item.title}
                    </h2>
                  </Link>
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mb-5 flex-1">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <Link
                      href={`/startup-registration/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0E173C] hover:gap-2.5 transition-all"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() =>
                        openServiceApplyModal({
                          serviceTitle: item.title,
                          serviceSlug: item.slug,
                          category: "Startup Registration",
                        })
                      }
                      className="inline-flex items-center gap-1.5 bg-[#0E173C] hover:bg-[#162254] text-white text-xs font-bold px-4 py-2 rounded-lg shadow-xs transition-all cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
