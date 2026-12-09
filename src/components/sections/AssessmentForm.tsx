"use client";

import { useState } from "react";

export const AssessmentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      source: "assessment",
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      companyStage: formData.get("companyStage"),
      goals: formData.getAll("goals"),
      formType: "Assessment Form",
      sourcePage: typeof window !== "undefined" ? window.location.pathname : "/assessment",
      sourceUrl: typeof window !== "undefined" ? window.location.href : "",
    };

    try {
      const response = await fetch("/process.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccess(true);
      } else {
        setError(result.message || "Failed to submit. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#0E173C]/5 p-8 rounded-2xl text-center border border-[#0E173C]/10 shadow-sm">
        <div className="w-12 h-12 bg-[#0E173C] rounded-full flex items-center justify-center mx-auto mb-3 text-white">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#0E173C] font-heading mb-2">Assessment Received!</h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto font-body">
          Thank you for reaching out. A senior consultant will review your profile against active grant schemes and contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-[#0E173C]/5 p-4 rounded-xl border border-[#0E173C]/20 text-[#0E173C] text-sm font-body">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 font-body">First Name</label>
          <input required name="firstName" type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800" placeholder="e.g. Rahul" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 font-body">Last Name</label>
          <input required name="lastName" type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800" placeholder="Sharma" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 font-body">Email</label>
          <input required name="email" type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800" placeholder="name@company.com" />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700 font-body">Phone / WhatsApp</label>
          <input required name="phone" type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800" placeholder="+91 98765 43210" />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700 font-body">Company / Venture Stage</label>
        <select name="companyStage" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 outline-none transition-all font-body text-sm text-slate-800">
          <option value="Idea Stage">Idea Stage (Concept Validation)</option>
          <option value="Prototype Ready">Prototype / MVP Ready</option>
          <option value="Early Revenue">Early Revenue / Seed Stage</option>
          <option value="Scaling">Growth / Expansion Stage</option>
        </select>
      </div>

      <div className="space-y-2 pt-2">
        <label className="text-xs font-semibold text-slate-700 font-body block">Primary Goals (Select all that apply)</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white cursor-pointer text-xs font-medium text-slate-700 font-body transition-colors">
            <input name="goals" value="Startup India Certificate" type="checkbox" className="w-4 h-4 text-primary rounded" />
            <span>Startup India Certificate</span>
          </label>
          <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white cursor-pointer text-xs font-medium text-slate-700 font-body transition-colors">
            <input name="goals" value="Seed Funding / Grants" type="checkbox" className="w-4 h-4 text-primary rounded" />
            <span>Seed Funding & Grants</span>
          </label>
          <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white cursor-pointer text-xs font-medium text-slate-700 font-body transition-colors">
            <input name="goals" value="Incubation Support" type="checkbox" className="w-4 h-4 text-primary rounded" />
            <span>Incubation & Lab Support</span>
          </label>
          <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white cursor-pointer text-xs font-medium text-slate-700 font-body transition-colors">
            <input name="goals" value="Compliance & Registration" type="checkbox" className="w-4 h-4 text-primary rounded" />
            <span>IT Scaling & Compliance</span>
          </label>
        </div>
      </div>

      <button disabled={isSubmitting} type="submit" className="btn-primary w-full py-4 text-[15px] !rounded-xl mt-6 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
        {isSubmitting ? "Submitting Assessment..." : "Submit & Request Free Consultation"}
      </button>
      <p className="text-xs text-slate-500 text-center mt-3 font-body">
        🔒 100% Confidential. An advisor will review your eligibility within 24 hours.
      </p>
    </form>
  );
};
