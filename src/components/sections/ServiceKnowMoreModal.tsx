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
            className="fixed inset-0 bg-[#0E173C]/80 backdrop-blur-md"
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
            <div className="relative bg-[#0E173C] text-white p-6 sm:p-8 shrink-0">
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                  <Sparkles className="w-3 h-3" /> Know More & Guidelines
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-white/80 bg-white/10 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3 text-white" /> DPIIT Advisory
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">
                {data.title}
              </h2>
              {data.subtitle && (
                <p className="text-white/80 font-bold text-xs sm:text-sm mt-1">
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
                <div className="p-3 bg-[#0E173C]/5 rounded-xl border border-[#0E173C]/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    {data.category?.toLowerCase().includes("registration") ? "Category" : "Grant / Value"}
                  </span>
                  <span className="font-bold text-[#0E173C] text-xs sm:text-sm">
                    {data.category?.toLowerCase().includes("registration")
                      ? data.category
                      : data.pricing || data.subtitle || "Up to ₹25 Lakhs"}
                  </span>
                </div>
                <div className="p-3 bg-[#0E173C]/5 rounded-xl border border-[#0E173C]/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Timeline</span>
                  <span className="font-bold text-[#0E173C] text-xs sm:text-sm">
                    {data.category?.toLowerCase().includes("registration") && data.subtitle
                      ? data.subtitle
                      : "15 - 45 Days"}
                  </span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    {data.category?.toLowerCase().includes("registration") ? "Execution" : "Eligibility"}
                  </span>
                  <span className="font-bold text-[#0E173C] text-xs sm:text-sm">
                    {data.category?.toLowerCase().includes("registration")
                      ? "100% End-to-End"
                      : "Pvt Ltd, LLP, MSME"}
                  </span>
                </div>
              </div>

              {/* PDF Document Download Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#0E173C]/5 text-[#0E173C] flex items-center justify-center font-extrabold text-xs shrink-0 border border-[#0E173C]/10">
                      <FileText className="w-5 h-5 text-[#0E173C]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                        {data.category?.toLowerCase().includes("registration")
                          ? "Official Service Guide"
                          : "Official Scheme Document"}
                      </span>
                      <h4 className="font-heading font-bold text-[#0E173C] text-sm sm:text-base leading-snug">
                        {data.category?.toLowerCase().includes("registration")
                          ? `${data.title} Official Service Brochure`
                          : pdfTitle}
                      </h4>
                      <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                        {data.category?.toLowerCase().includes("registration")
                          ? "Contains complete document checklist, incorporation steps, timelines, and post-setup compliance."
                          : "Contains complete eligibility checklist, allocation rules, application roadmap, and statutory compliance steps."}
                      </p>
                    </div>
                  </div>

                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    onClick={() => setDownloadTriggered(true)}
                    className="group/dl inline-flex items-center gap-2 text-xs sm:text-sm font-bold bg-[#0E173C] hover:bg-[#162254] text-white py-3 px-5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer shrink-0"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>Download PDF</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/dl:translate-x-1" />
                  </a>
                </div>

                {downloadTriggered && (
                  <div className="mt-3 pt-3 border-t border-slate-200 flex items-center gap-2 text-xs text-[#0E173C]">
                    <CheckCircle2 className="w-4 h-4 text-[#0E173C] shrink-0" />
                    <span>Your PDF brochure download has started!</span>
                  </div>
                )}
              </div>

              {/* Statutory Checklist Included */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0E173C]" />
                  {data.category?.toLowerCase().includes("registration")
                    ? "What is Covered in this Service Guide"
                    : "What is Covered in this Scheme Guide"}
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                    <span>
                      {data.category?.toLowerCase().includes("registration")
                        ? "Entity Structuring & Name Approval"
                        : "Detailed Eligibility & Qualification Rules"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                    <span>Mandatory KYC &amp; Incorporation Documents</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                    <span>
                      {data.category?.toLowerCase().includes("registration")
                        ? "Govt. Portal & MCA / DPIIT Filing"
                        : "Fund Disbursement & Milestone Phases"}
                    </span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                    <span>
                      {data.category?.toLowerCase().includes("registration")
                        ? "Post-Setup Compliance Briefing"
                        : "Committee Presentation & Mock Drills"}
                    </span>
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

