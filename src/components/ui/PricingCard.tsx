"use client";

import { motion } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface PricingCardProps {
  tier: string;
  price: string;
  period: string;
  features: { text: string; included: boolean }[];
  isPopular?: boolean;
  index: number;
}

export const PricingCard = ({ tier, price, period, features, isPopular, index }: PricingCardProps) => {
  const handleSelectPlan = () => {
    openServiceApplyModal({
      serviceTitle: `${tier} Package`,
      pricing: `${price} / ${period}`,
      category: "Advisory Package"
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative p-8 sm:p-10 rounded-3xl border transition-all duration-500 overflow-hidden flex flex-col",
        isPopular 
          ? "bg-secondary text-white border-primary shadow-2xl scale-105 z-10" 
          : "bg-white text-secondary border-slate-200/80 hover:border-primary/30 hover:shadow-xl"
      )}
    >
      {isPopular && (
        <div className="absolute top-0 right-0">
          <div className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-10 rotate-45 translate-x-8 translate-y-3 shadow-md">
            Most Chosen
          </div>
        </div>
      )}

      <div className="mb-8">
        <span className={cn(
          "font-heading font-bold uppercase tracking-[0.2em] text-xs mb-3 block",
          isPopular ? "text-sky-300" : "text-primary"
        )}>
          {tier}
        </span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-4xl sm:text-5xl font-extrabold font-heading">{price}</span>
          <span className={cn(
            "text-xs font-semibold uppercase tracking-wider",
            isPopular ? "text-slate-300" : "text-slate-400"
          )}>/{period}</span>
        </div>
      </div>

      <div className="space-y-4 mb-10 flex-grow font-body">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className={cn(
              "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
              feature.included 
                ? (isPopular ? "bg-primary text-white" : "bg-sky-100 text-primary")
                : (isPopular ? "bg-white/10 text-white/30" : "bg-slate-100 text-slate-300")
            )}>
              {feature.included ? <Check className="w-3 h-3 stroke-[2.5]" /> : <X className="w-3 h-3" />}
            </div>
            <span className={cn(
              "text-xs sm:text-sm font-medium",
              !feature.included && "opacity-40",
              isPopular ? "text-slate-200" : "text-slate-600"
            )}>
              {feature.text}
            </span>
          </div>
        ))}
      </div>

      <button 
        onClick={handleSelectPlan}
        className={cn(
          "btn-primary w-full py-4 !rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md",
          isPopular 
            ? "bg-primary text-white hover:bg-white hover:text-secondary shadow-primary/30" 
            : "bg-secondary text-white hover:bg-primary shadow-slate-900/10"
        )}
      >
        <span>Enroll in {tier}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};