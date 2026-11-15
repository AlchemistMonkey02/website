"use client";

import React, { useState } from "react";
import { TrendingUp, CheckCircle2, Download, ArrowRight, Loader2, FileCheck } from "lucide-react";
import { motion } from "framer-motion";

interface BlogSidebarLeadMagnetProps {
  category?: string;
  articleTitle?: string;
}

export const BlogSidebarLeadMagnet = ({ category, articleTitle }: BlogSidebarLeadMagnetProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const payload = {
      source: `Blog Lead Magnet (${category || "Article"}: ${articleTitle || "Guide"})`,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      subject: `Grant Kit Download from Blog - ${formData.name}`,
      message: `Downloaded from article: ${articleTitle || "Blog Post"}`
    };

    try {
      const res = await fetch("/process.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && (data.success || !data.message?.includes("Failed"))) {
        setSubmitted(true);
      } else {
        setError(data.message || "Please check your details and try again.");
      }
    } catch {
      // In dev or static environment
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#0E173C] text-white border border-white/15 shadow-xl">
      <div className="flex items-center gap-2 text-white/80 font-bold text-xs uppercase tracking-wider mb-2">
        <TrendingUp className="w-4 h-4 text-white" /> Free Founder Resource
      </div>

      <h4 className="font-heading font-bold text-base text-white mb-2 leading-snug">
        2026 Startup Grant &amp; Compliance Blueprint
      </h4>

      <p className="text-white/70 text-xs leading-relaxed mb-4 font-body">
        Get the exact statutory checklist, ISMC pitch slides, and qualification matrix aligned with official central &amp; state guidelines.
      </p>

      {submitted ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-3 pt-2">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
            <span>Kit Unlocked! Check your download below:</span>
          </div>

          <a
            href="/uploads/startup_india_seed_fund_brochure.pdf"
            download
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 text-xs font-bold rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer shadow-md bg-white text-[#0E173C] hover:bg-white/90 transition-all"
          >
            <Download className="w-4 h-4" /> Download PDF Kit (Free)
          </a>

          <p className="text-[11px] text-slate-400 text-center leading-relaxed">
            A senior consultant will also reach out to offer a free 15-minute eligibility audit.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2.5">
          {error && (
            <div className="p-2 rounded bg-white/10 border border-white/20 text-white text-[11px] font-body">
              {error}
            </div>
          )}

          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Founder Full Name"
            className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:bg-white/15 focus:border-primary outline-none transition-all"
          />

          <input
            required
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="WhatsApp / Phone No."
            className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:bg-white/15 focus:border-primary outline-none transition-all"
          />

          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Official / Work Email"
            className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-xs focus:bg-white/15 focus:border-primary outline-none transition-all"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 text-xs font-bold rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70 bg-white text-[#0E173C] hover:bg-white/90 transition-all"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Unlocking Kit...
              </>
            ) : (
              <>
                <span>Get Free Blueprint & Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          <span className="text-[10px] text-slate-400 text-center block pt-0.5">
            🔒 100% Free • Direct PDF access
          </span>
        </form>
      )}
    </div>
  );
};
