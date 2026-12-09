"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Phone, 
  Mail, 
  Building, 
  MapPin, 
  Landmark, 
  Loader2 
} from "lucide-react";

export interface ServiceApplyModalData {
  serviceTitle: string;
  serviceSlug?: string;
  pricing?: string;
  category?: string;
}

export const openServiceApplyModal = (data: ServiceApplyModalData) => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-service-apply-modal", { detail: data }));
  }
};

export const ServiceApplyModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceData, setServiceData] = useState<ServiceApplyModalData>({
    serviceTitle: "Startup Advisory & Scheme Program",
    pricing: "DPIIT Verified Scheme"
  });

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    companyName: "",
    entityType: "Private Limited Company (Pvt Ltd)",
    cityState: "Jaipur, Rajasthan",
    fundingRequired: "Early Stage Grant (Up to ₹20 Lakhs)",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleOpen = (e: any) => {
      if (e.detail) {
        setServiceData(e.detail);
      }
      setSubmitted(false);
      setError("");
      setIsOpen(true);
    };

    window.addEventListener("open-service-apply-modal", handleOpen);
    return () => window.removeEventListener("open-service-apply-modal", handleOpen);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const payload = {
      source: `Service Application: ${serviceData.serviceTitle}`,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      subject: `Application for ${serviceData.serviceTitle}`,
      companyName: formData.companyName || "Not Specified",
      entityType: formData.entityType,
      cityState: formData.cityState,
      fundingRequired: formData.fundingRequired,
      message: formData.message,
      serviceTitle: serviceData.serviceTitle,
      serviceSlug: serviceData.serviceSlug || "",
      servicePricing: serviceData.pricing || "",
      category: serviceData.category || "",
      sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
      sourceUrl: typeof window !== "undefined" ? window.location.href : ""
    };

    try {
      const res = await fetch("/process.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      let result: any = null;
      try {
        result = await res.json();
      } catch {}

      if (res.ok && (result === null || result.success !== false)) {
        setSubmitted(true);
      } else {
        setError(result?.message || "Failed to submit application. Please try again.");
      }
    } catch (err) {
      setError("Network connection issue. Please try again or reach out on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const waText = encodeURIComponent(
    `Hi VenturesNodes, I have just submitted an application for ${serviceData.serviceTitle}. My name is ${formData.name || 'Founder'} (${formData.phone}). Please guide me on next steps.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#0E173C]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-200/80 my-8"
          >
            {/* Header Strip with Service Name */}
            <div className="bg-[#0E173C] text-white p-6 sm:p-8 relative border-b border-white/15">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/10 text-white border border-white/20">
                  <Sparkles className="w-3 h-3" /> Official Application
                </span>
                {serviceData.pricing && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold text-white bg-white/10 border border-white/20">
                    <Landmark className="w-3 h-3" /> {serviceData.pricing}
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-white tracking-tight leading-tight">
                Apply for {serviceData.serviceTitle}
              </h2>
              <p className="text-white/80 text-xs sm:text-sm mt-1.5 font-body">
                Fill in your details below. Our senior grant & legal advisors will assess your eligibility and contact you.
              </p>
            </div>

            {/* Modal Content Body */}
            <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
              {submitted ? (
                /* SUCCESS STATE */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 sm:py-8"
                >
                  <div className="w-16 h-16 bg-[#0E173C]/5 text-[#0E173C] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#0E173C]/15 shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#0E173C] font-heading mb-2">
                    Application Successfully Submitted!
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto mb-6 font-body">
                    Thank you, <strong className="text-[#0E173C]">{formData.name}</strong>. Your application for <strong className="text-[#0E173C]">{serviceData.serviceTitle}</strong> has been logged in our priority queue.
                  </p>

                  <div className="p-4 rounded-2xl bg-[#0E173C]/5 border border-[#0E173C]/15 text-left max-w-md mx-auto mb-6 text-xs sm:text-sm text-slate-700 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-[#0E173C]">
                      <ShieldCheck className="w-4 h-4 text-[#0E173C]" /> What happens next?
                    </div>
                    <p className="text-slate-600 leading-relaxed text-xs">
                      A Senior Grant & Compliance Specialist will review your entity details and reach out on <strong>{formData.phone}</strong> within 24 business hours for a 1-on-1 strategy call.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://api.whatsapp.com/send?phone=917023149122&text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0E173C] hover:bg-[#162456] text-white font-bold text-sm transition-all shadow-md"
                    >
                      <span>💬 Chat Instantly on WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* FORM STATE */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3.5 rounded-xl bg-[#0E173C]/5 border border-[#0E173C]/20 text-[#0E173C] text-xs sm:text-sm font-medium font-body">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        Full Name <span className="text-[#0E173C]">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="E.g. Vikram Sharma"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        WhatsApp / Mobile No. <span className="text-[#0E173C]">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                          +91
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        Email Address <span className="text-[#0E173C]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="founder@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                      />
                    </div>

                    {/* Company / Startup Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        Startup / Business Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="E.g. AgriTech Innovations"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Entity Type */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        Entity Type
                      </label>
                      <select
                        name="entityType"
                        value={formData.entityType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                      >
                        <option value="Private Limited Company (Pvt Ltd)">Private Limited Company (Pvt Ltd)</option>
                        <option value="Limited Liability Partnership (LLP)">Limited Liability Partnership (LLP)</option>
                        <option value="Registered Partnership Firm">Registered Partnership Firm</option>
                        <option value="MSME / Sole Proprietorship">MSME / Sole Proprietorship</option>
                        <option value="Unregistered / Ideation Stage">Unregistered / Ideation Stage</option>
                      </select>
                    </div>

                    {/* City & State */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                        City & State
                      </label>
                      <input
                        type="text"
                        name="cityState"
                        value={formData.cityState}
                        onChange={handleChange}
                        placeholder="E.g. Jaipur, Rajasthan"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Funding / Assistance Requirement */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                      Funding or Stage Requirement
                    </label>
                    <select
                      name="fundingRequired"
                      value={formData.fundingRequired}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                    >
                      <option value="Early Stage Grant (Up to ₹20 Lakhs)">Early Stage Seed Grant (Up to ₹20 Lakhs)</option>
                      <option value="Growth Stage Grant (₹20L - ₹50 Lakhs)">Growth Stage Grant (₹20L - ₹50 Lakhs)</option>
                      <option value="Scale-Up / Venture Subsidy (₹50L - ₹2 Cr)">Scale-Up / Venture Subsidy (₹50L - ₹2 Cr)</option>
                      <option value="Full Company Incorporation & Legal Setup">Full Company Incorporation & Legal Setup</option>
                      <option value="Custom Enterprise IT / AI Solution">Custom Enterprise IT / AI Solution</option>
                    </select>
                  </div>

                  {/* Optional Message */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 font-heading">
                      Specific Requirements / Notes (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={2}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Mention any specific schemes, current turnover, or timelines..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-secondary text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-body bg-slate-50/50"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Application...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Application for {serviceData.serviceTitle}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Trust Footer */}
                  <div className="flex items-center justify-center gap-2 text-center text-[11.5px] text-slate-500 pt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0E173C]" />
                    <span>100% Confidential • Directly stored in CRM • Certified DPIIT Advisory</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

