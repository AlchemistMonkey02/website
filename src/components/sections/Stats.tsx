"use client";

import { Users, FileText, Banknote, ShieldCheck, Globe, Briefcase } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  users: Users,
  file: FileText,
  bank: Banknote,
  shield: ShieldCheck,
  globe: Globe,
  briefcase: Briefcase,
};

const stats = [
  { value: "1-on-1", label: "Dedicated Scheme Advisory", icon: "briefcase" },
  { value: "Pan-India", label: "Startup & MSME Reach", icon: "globe" },
  { value: "Founder-First", label: "Personalized Handholding", icon: "users" },
  { value: "100%", label: "Transparent & Genuine Process", icon: "shield" },
];

interface StatsProps {
  data?: {
    value: string;
    label: string;
    icon: string;
  }[];
}

export const Stats = ({ data }: StatsProps) => {
  const displayStats = data && data.length > 0 ? data : stats;
  return (
    <section className="bg-secondary relative overflow-hidden py-16 md:py-24 border-y border-white/10">
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-secondary/25 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative z-10">
        {displayStats.map((stat, idx) => {
          const IconComponent = ICON_MAP[stat.icon] || ShieldCheck;
          return (
            <div
              key={idx}
              className="flex flex-col items-center text-center p-6 md:p-8 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md hover:border-primary/50 hover:bg-white/[0.07] transition-all duration-300 group"
            >
              <div className="h-14 w-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-blue-300 mb-5 group-hover:scale-110 transition-transform duration-300">
                <IconComponent className="h-7 w-7" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white font-heading leading-tight tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-slate-300 font-medium text-[13.5px] leading-snug font-body">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
