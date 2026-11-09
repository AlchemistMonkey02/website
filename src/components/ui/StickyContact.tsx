"use client";

import { MessageCircle, PhoneCall, Sparkles, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { useCmsSettings } from "@/lib/useCms";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

export const StickyContact = ({ settings: initialSettings }: { settings?: any }) => {
  const settings = useCmsSettings(initialSettings);

  const phone = settings?.phone || "+91 70231 49122";
  const rawPhone = phone.replace(/[^0-9+]/g, '');
  const whatsapp = settings?.whatsapp || "+91 70231 49122";
  const rawWhatsapp = whatsapp.replace(/[^0-9]/g, '');
  const waMsg = encodeURIComponent(settings?.whatsapp_message || "Hi VenturesNodes, I would like to book a free consultation for startup grants and advisory.");

  const handleBookConsultation = () => {
    openServiceApplyModal({
      serviceTitle: "Free 1-on-1 Strategy Consultation",
      category: "Grant & Startup Advisory"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col gap-3.5 items-end">
      
      {/* 1. Free Advisory Session Trigger */}
      <div className="group relative flex items-center justify-end">
        <button
          onClick={handleBookConsultation}
          className="relative z-10 w-13 h-13 sm:w-14 sm:h-14 bg-[linear-gradient(135deg,#0493B1_0%,#0E173C_45%,#252122_100%)] text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(4,147,177,0.35)] border-2 border-primary/40 hover:border-primary hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          aria-label="Book Free Consultation"
        >
          <Sparkles className="w-6 h-6 text-primary animate-pulse" />
        </button>
        <span className="absolute right-[120%] bg-secondary text-white text-xs sm:text-sm font-bold font-heading px-3.5 py-1.5 rounded-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300 whitespace-nowrap shadow-xl border border-white/10 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-primary" /> Book Free Strategy Call
        </span>
      </div>

      {/* 2. Direct Phone Call */}
      <div className="group relative flex items-center justify-end">
        <a 
          href={`tel:${rawPhone}`}
          className="relative z-10 w-13 h-13 sm:w-14 sm:h-14 bg-white/95 backdrop-blur-sm text-primary rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-black/5 hover:bg-primary hover:text-white hover:scale-110 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          aria-label="Call Senior Consultant"
        >
          <PhoneCall className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.7} />
        </a>
        <span className="absolute right-[120%] bg-secondary text-white text-xs sm:text-sm font-bold font-heading px-3.5 py-1.5 rounded-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300 whitespace-nowrap shadow-xl border border-white/10">
          Call Senior Advisor
        </span>
      </div>
      
      {/* 3. WhatsApp Direct Chat */}
      <div className="group relative flex items-center justify-end">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          {/* Subtle pulse ring */}
          <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-30 pointer-events-none" />
          
          <a 
            href={`https://wa.me/${rawWhatsapp}?text=${waMsg}`}
            target="_blank" 
            rel="noopener noreferrer"
            className="relative z-10 w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:bg-[#128C7E] hover:scale-110 transition-all duration-300 border-[3px] border-white cursor-pointer"
            aria-label="WhatsApp Senior Consultant"
          >
            <MessageCircle className="w-6 h-6" strokeWidth={2} />
          </a>
        </motion.div>
        
        <span className="absolute right-[120%] bg-secondary text-white text-xs sm:text-sm font-bold font-heading px-3.5 py-1.5 rounded-xl opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-x-2 transition-all duration-300 whitespace-nowrap shadow-xl border border-white/10">
          WhatsApp Senior Advisor
        </span>
      </div>

    </div>
  );
};