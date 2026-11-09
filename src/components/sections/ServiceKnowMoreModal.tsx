"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  FileText, 
  PhoneCall, 
  Landmark, 
  Clock, 
  TrendingUp,
  ArrowRight
} from "lucide-react";
import { openServiceApplyModal } from "./ServiceApplyModal";

export interface ServiceKnowMoreModalData {
  title: string;
  subtitle?: string;
  description?: string;
  pdfUrl?: string;
  pdfName?: string;
  pricing?: string;
  category?: string;
  slug?: string;
  documents?: string[];
}

export const openServiceKnowMoreModal = (data: ServiceKnowMoreModalData) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-service-know-more-modal", { detail: data }));
  }
};

export const ServiceKnowMoreModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<ServiceKnowMoreModalData>({
    title: "Startup India Seed Fund Scheme",
    subtitle: "Upto ₹25 Lakh Funding",
    description: "Early-stage financial support for startups under the Startup India Seed Fund Scheme (SISFS).",
    pdfUrl: "/uploads/startup_india_seed_fund_brochure.pdf",
    pdfName: "Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure"
  });

  const [downloadTriggered, setDownloadTriggered] = useState(false);

  useEffect(() => {
    const handleOpen = (e: any) => {
      if (e.detail) {
        setData(e.detail);
      }
      setDownloadTriggered(false);
      setIsOpen(true);
    };

    window.addEventListener("open-service-know-more-modal", handleOpen);
    return () => window.removeEventListener("open-service-know-more-modal", handleOpen);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const liveBrochure = typeof window !== "undefined" ? (window as any).__VENTURES_CMS__?.serviceData?.brochure_pdf_url : null;
  const liveBrochureName = typeof window !== "undefined" ? (window as any).__VENTURES_CMS__?.serviceData?.brochure_pdf_name : null;

  const pdfUrl = data.pdfUrl || liveBrochure || (data.slug === "seed-fund" 
    ? "/uploads/startup_india_seed_fund_brochure.pdf" 
    : "/uploads/venturesnodes_service_guide.pdf");

  const pdfTitle = data.pdfName || liveBrochureName || `${data.title} Official Guidelines & Scheme Brochure`;

  const handleApplyClick = () => {
    setIsOpen(false);
    openServiceApplyModal({
      serviceTitle: data.title,
      serviceSlug: data.slug,
      pricing: data.pricing || data.subtitle,
      category: data.category
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-secondary/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.45 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[92vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-secondary via-[#09102A] to-secondary text-white p-6 sm:p-8 shrink-0">
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/20 text-blue-300 border border-primary/30">
                  <Sparkles className="w-3 h-3" /> Know More & Guidelines
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> DPIIT Advisory
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                {data.title}
              </h2>
              {data.subtitle && (
                <p className="text-primary font-bold text-xs sm:text-sm mt-1">
                  {data.subtitle}
                </p>
              )}
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 font-body text-slate-700">
              
              {/* Scheme Summary */}
              {data.description && (
                <div className="text-sm sm:text-base leading-relaxed text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
                  <p>{data.description}</p>
                </div>
              )}

              {/* Key Specs Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-sky-50/70 rounded-xl border border-sky-100 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Grant / Value</span>
                  <span className="font-bold text-secondary text-xs sm:text-sm">{data.pricing || data.subtitle || "Up to ₹25 Lakhs"}</span>
                </div>
                <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Timeline</span>
                  <span className="font-bold text-emerald-700 text-xs sm:text-sm">15 - 45 Days</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Eligibility</span>
                  <span className="font-bold text-secondary text-xs sm:text-sm">Pvt Ltd, LLP, MSME</span>
                </div>
              </div>

              {/* PDF Document Download Card (Clean, Unhighlighted, Text-Style Clickable Button) */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-primary flex items-center justify-center font-extrabold text-xs shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        Official Scheme Document
                      </span>
                      <h4 className="font-heading font-bold text-secondary text-sm sm:text-base leading-snug">
                        {pdfTitle}
                      </h4>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                        Contains complete eligibility checklist, allocation rules, application roadmap, and statutory compliance steps.
                      </p>
                    </div>
                  </div>

                  {/* UNHIGHLIGHTED TEXT-STYLE CLICK BUTTON: Changes color on hover */}
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    onClick={() => setDownloadTriggered(true)}
                    className="group/dl inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:text-secondary py-2.5 px-3.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 transition-all duration-200 cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4 text-primary group-hover/dl:text-secondary transition-colors" />
                    <span className="underline underline-offset-4 decoration-primary/40 group-hover/dl:decoration-secondary">Download PDF Brochure</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/dl:translate-x-1" />
                  </a>
                </div>

                {downloadTriggered && (
                  <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-emerald-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Your PDF brochure download has started!</span>
                  </div>
                )}
              </div>

              {/* Statutory Checklist Included */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  What is Covered in this Scheme Guide
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Detailed Eligibility & Qualification Rules</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Mandatory KYC & Incorporate Documents</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Fund Disbursement & Milestone Phases</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Committee Presentation & Mock Drills</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 sm:p-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-500 font-medium hidden sm:inline-block">
                Need help applying? Our advisors are available.
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-200/70 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleApplyClick}
                  className="btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-primary/20"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Apply for this Service</span>
                </button>
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

