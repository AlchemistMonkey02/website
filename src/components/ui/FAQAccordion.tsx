"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export const FAQAccordion = ({ items }: FAQAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <motion.div 
            key={idx}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
              isOpen 
                ? "bg-white border-[#0E173C] shadow-lg shadow-[#0E173C]/10 ring-1 ring-[#0E173C]" 
                : "bg-white border-[#0E173C]/15 hover:border-[#0E173C]/40 hover:shadow-xs"
            }`}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 sm:px-8 sm:py-6 flex items-start justify-between text-left group gap-4 cursor-pointer focus:outline-none"
            >
              <div className="flex items-start gap-3.5 pr-2">
                <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md transition-colors mt-0.5 shrink-0 ${
                  isOpen ? "bg-[#0E173C] text-white" : "bg-[#0E173C]/5 text-[#0E173C]/70 group-hover:bg-[#0E173C]/10 group-hover:text-[#0E173C]"
                }`}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-heading font-bold text-base sm:text-lg leading-snug text-[#0E173C]">
                  {item.question}
                </span>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isOpen ? "bg-[#0E173C] text-white" : "bg-[#0E173C]/5 text-[#0E173C] group-hover:bg-[#0E173C]/15"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            </button>
            
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 sm:px-8 sm:pb-8 text-[#0E173C]/75 text-sm sm:text-base leading-relaxed border-t border-[#0E173C]/10 pt-4 font-body">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};
