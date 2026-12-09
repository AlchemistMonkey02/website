"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      source: "contact",
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      formType: "Contact Form",
      sourcePage: typeof window !== "undefined" ? window.location.pathname : "/contact",
      sourceUrl: typeof window !== "undefined" ? window.location.href : "",
    };

    try {
      const response = await fetch("/process.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(data),
      });

      let result: any = null;
      try {
        result = await response.json();
      } catch {
        // Fallback
      }

      if (response.ok && (result === null || result.success !== false)) {
        setSubmitted(true);
      } else {
        setError(result?.message || "Failed to submit. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 1, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-3xl shadow-xl text-center border border-slate-100"
      >
        <div className="w-16 h-16 bg-[#0E173C] rounded-full flex items-center justify-center mx-auto mb-5 text-white border border-[#0E173C]">
          <ArrowRight className="w-8 h-8 rotate-[-45deg]" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-[#0E173C] font-heading mb-2">Inquiry Received</h2>
        <p className="text-slate-600 text-sm max-w-sm mx-auto font-body">Thank you for contacting VenturesNodes. A senior advisor will review your requirements and reach out within 24 hours.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-[#0E173C] font-semibold text-xs tracking-wider uppercase hover:underline cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_16px_40px_rgba(7,13,30,0.06)] border border-slate-200/80"
    >
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-primary font-bold text-xs uppercase tracking-wider font-heading">Consultation Desk</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-secondary font-heading tracking-tight leading-snug">
          Connect With Our <span className="text-primary">Advisory Team</span>
        </h2>
        <p className="text-slate-500 text-sm mt-1 font-body">Share your requirement and get strategic direction on IT scaling, AI and central funding schemes.</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-semibold text-slate-700">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Rahul Sharma"
              required
              aria-label="Your Name"
              className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl focus:border-[#0E173C] focus:bg-white focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-slate-700">Official / Work Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@company.com"
              required
              aria-label="Your Email"
              className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl focus:border-[#0E173C] focus:bg-white focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="text-xs font-semibold text-slate-700">Phone / WhatsApp</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              required
              aria-label="Your Phone"
              className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl focus:border-[#0E173C] focus:bg-white focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="subject" className="text-xs font-semibold text-slate-700">Advisory Area</label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="e.g. IT Architecture / Seed Fund"
              required
              aria-label="Subject"
              className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl focus:border-[#0E173C] focus:bg-white focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-xs font-semibold text-slate-700">Project / Consultation Brief</label>
          <textarea
            id="message"
            name="message"
            placeholder="Tell us about your venture, current stage, and specific goals..."
            rows={4}
            required
            aria-label="Your Message"
            className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl focus:border-[#0E173C] focus:bg-white focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800 resize-none"
          />
        </div>

        {error && <p className="text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/20 p-3 rounded-xl text-sm font-medium">{error}</p>}

        <button
          disabled={isSubmitting}
          className="btn-primary w-full md:w-auto mt-2 !px-8 flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Details...</span>
            </>
          ) : (
            <>
              <span>Submit Consultation Request</span>
              <ArrowRight className="ml-1 w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};
