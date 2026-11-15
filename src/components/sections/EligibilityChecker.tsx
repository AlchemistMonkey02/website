"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  Building, 
  Rocket, 
  IndianRupee, 
  Lock, 
  ShieldCheck, 
  PhoneCall, 
  Download, 
  Loader2,
  FileCheck
} from "lucide-react";
import Link from "next/link";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

type Step = 1 | 2 | 3 | 4 | 5;

export const EligibilityChecker = () => {
  const [step, setStep] = useState<Step>(1);
  const [answers, setAnswers] = useState({
    sector: "",
    stage: "",
    revenue: "",
  });

  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    email: "",
    companyName: "",
    cityState: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allSchemes, setAllSchemes] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    const data = [
      {
        id: "1",
        title: "Startup India Seed Fund (SISFS)",
        description: "Up to ₹25 - ₹50 Lakhs non-dilutive seed grant & convertible debenture for early prototype & validation.",
        url: "/services/seed-fund",
        conditions: { sectors: ["All"], stages: ["Prototype", "Early Traction"], minRevenue: 0 }
      },
      {
        id: "2",
        title: "RKVY RAFTAAR Agri Scheme",
        description: "Up to ₹50 Lakhs direct grant for agri-business, food-tech, supply-chain, and post-harvest technology.",
        url: "/services/rkvy-raftaar",
        conditions: { sectors: ["Agriculture"], stages: ["Idea", "Prototype", "Early Traction"], minRevenue: 0 }
      },
      {
        id: "3",
        title: "Samridh MeitY Accelerator Scheme",
        description: "Up to ₹40 Lakhs acceleration funding and mentorship for IT, software, and product startups.",
        url: "/services/samridh-scheme",
        conditions: { sectors: ["IT/Tech"], stages: ["Early Traction", "Scaling"], minRevenue: 0 }
      },
      {
        id: "4",
        title: "PMEGP Loan Subsidy",
        description: "Up to ₹50 Lakhs project outlay with 15% to 35% government capital subsidy for manufacturing units.",
        url: "/services/pmegp-scheme",
        conditions: { sectors: ["Manufacturing"], stages: ["Idea", "Prototype"], minRevenue: 0 }
      },
      {
        id: "5",
        title: "DPIIT Recognition & Tax Exemption",
        description: "Income Tax exemption under Section 80-IAC, Angel Tax exemption, and 80% rebate on IP & Patent fees.",
        url: "/services/dpiit-recognition",
        conditions: { sectors: ["All"], stages: ["Idea", "Prototype", "Early Traction", "Scaling"], minRevenue: 0 }
      }
    ];
    setAllSchemes(data);
  }, []);

  const handleSelect = (key: keyof typeof answers, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleLeadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLeadForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const calculateEligibility = () => {
    const eligible = allSchemes.filter((scheme) => {
      const conditions = scheme.conditions || { sectors: [], stages: [], minRevenue: 0 };
      const sectorMatch = !conditions.sectors || conditions.sectors.length === 0 || conditions.sectors.includes("All") || conditions.sectors.includes(answers.sector);
      const stageMatch = !conditions.stages || conditions.stages.length === 0 || conditions.stages.includes(answers.stage);
      
      let revValue = 0;
      if (answers.revenue === "Generating Revenue" || answers.revenue === "Profitable") revValue = 2000000;
      const revenueMatch = revValue >= (conditions.minRevenue || 0);

      return sectorMatch && stageMatch && revenueMatch;
    });

    setResults(eligible.length > 0 ? eligible : allSchemes.slice(0, 3));
    setStep(4);
  };

  const handleUnlockResults = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      source: "Eligibility Engine Assessment",
      name: leadForm.name,
      phone: leadForm.phone,
      email: leadForm.email,
      companyName: leadForm.companyName || "Not Specified",
      cityState: leadForm.cityState,
      sector: answers.sector,
      companyStage: answers.stage,
      fundingRequired: answers.revenue,
      subject: `Scheme Assessment - ${leadForm.name}`,
      message: `Sector: ${answers.sector} | Stage: ${answers.stage} | Revenue: ${answers.revenue} | City: ${leadForm.cityState}`
    };

    try {
      await fetch("/process.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch {
      // Ignore network errors in local dev
    } finally {
      setIsSubmitting(false);
      setStep(5);
    }
  };

  const nextStep = () => {
    if (step === 3) {
      calculateEligibility();
    } else {
      setStep((prev) => (prev + 1) as Step);
    }
  };

  return (
    <div className="bg-white p-6 sm:p-10 md:p-14 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-200/80 max-w-4xl mx-auto w-full">
      
      {/* Header */}
      <div className="mb-10 text-center">
        <span className="text-primary font-bold text-xs uppercase tracking-widest mb-3 block font-heading">
          Interactive Scheme Diagnostic
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-secondary font-heading uppercase tracking-tight">
          Find Your <span className="text-primary">Eligible Grants</span>
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-3 max-w-xl mx-auto font-body">
          Answer 3 quick questions and our diagnostic will match you with government schemes, seed funds, and subsidies tailored to your exact business stage.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center justify-center mb-10">
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 ${
                (step >= i && step <= 4) || (step === 5) ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-400'
              }`}>
                {i === 4 && step === 5 ? <CheckCircle2 className="w-5 h-5 text-white" /> : i}
              </div>
              {i < 4 && (
                <div className={`w-8 sm:w-14 h-[2px] transition-all duration-300 ${
                  step > i ? 'bg-primary' : 'bg-slate-200'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="min-h-[300px]">
        {/* Step 1: Sector */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary text-center mb-6">
              1. What is your primary industry sector?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {['IT/Tech', 'Agriculture', 'Manufacturing', 'Healthcare', 'General/Other', 'E-commerce'].map((sector) => (
                <button
                  key={sector}
                  onClick={() => handleSelect('sector', sector === 'General/Other' || sector === 'Healthcare' || sector === 'E-commerce' ? 'All' : sector)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    answers.sector === (sector === 'General/Other' || sector === 'Healthcare' || sector === 'E-commerce' ? 'All' : sector) 
                      ? 'border-[#0E173C] bg-[#0E173C]/5 shadow-md ring-2 ring-[#0E173C]/20' 
                      : 'border-slate-100 hover:border-[#0E173C]/40 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <Building className={`w-5 h-5 ${answers.sector === sector ? 'text-[#0E173C]' : 'text-slate-400'}`} />
                    <span className="font-bold text-secondary text-base">{sector}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Stage */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary text-center mb-6">
              2. What is the current stage of your business?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {['Idea', 'Prototype', 'Early Traction', 'Scaling'].map((stage) => (
                <button
                  key={stage}
                  onClick={() => handleSelect('stage', stage)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    answers.stage === stage 
                      ? 'border-[#0E173C] bg-[#0E173C]/5 shadow-md ring-2 ring-[#0E173C]/20' 
                      : 'border-slate-100 hover:border-[#0E173C]/40 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <Rocket className={`w-5 h-5 ${answers.stage === stage ? 'text-[#0E173C]' : 'text-slate-400'}`} />
                    <span className="font-bold text-secondary text-base">{stage}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 font-body">
                    {stage === 'Idea' && 'Concept validation & initial market research.'}
                    {stage === 'Prototype' && 'Building the functional MVP / prototype.'}
                    {stage === 'Early Traction' && 'Initial customers, pilots, or early revenue.'}
                    {stage === 'Scaling' && 'Established model ready for state/national expansion.'}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Revenue */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary text-center mb-6">
              3. What is your current annual turnover / revenue?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {['Pre-Revenue', 'Generating Revenue', 'Profitable'].map((rev) => (
                <button
                  key={rev}
                  onClick={() => handleSelect('revenue', rev)}
                  className={`p-6 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    answers.revenue === rev 
                      ? 'border-[#0E173C] bg-[#0E173C]/5 shadow-md ring-2 ring-[#0E173C]/20' 
                      : 'border-slate-100 hover:border-[#0E173C]/40 bg-slate-50/50'
                  }`}
                >
                  <IndianRupee className={`w-7 h-7 mx-auto mb-3 ${answers.revenue === rev ? 'text-[#0E173C]' : 'text-slate-400'}`} />
                  <span className="font-bold text-secondary text-base block">{rev}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 4: Gated Lead Capture to Unlock Matches */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="text-center max-w-lg mx-auto mb-6">
              <div className="w-14 h-14 bg-[#0E173C] text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-extrabold font-heading text-secondary leading-snug">
                We Found {results.length} Eligible Schemes for Your Venture!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 font-body leading-relaxed">
                Enter your official details below to unlock your personalized scheme qualification matrix, download the 2026 grant roadmap, and receive a free screening call from our advisory desk.
              </p>
            </div>

            <form onSubmit={handleUnlockResults} className="max-w-lg mx-auto space-y-3.5 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Full Name *</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={leadForm.name}
                  onChange={handleLeadChange}
                  placeholder="e.g. Ramesh Patel"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:border-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">WhatsApp / Phone *</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={leadForm.phone}
                    onChange={handleLeadChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:border-primary outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Official Email *</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={leadForm.email}
                    onChange={handleLeadChange}
                    placeholder="name@startup.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">Company / Venture Name</label>
                  <input
                    type="text"
                    name="companyName"
                    value={leadForm.companyName}
                    onChange={handleLeadChange}
                    placeholder="e.g. NovaTech Labs"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:border-primary outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">City & State</label>
                  <input
                    type="text"
                    name="cityState"
                    value={leadForm.cityState}
                    onChange={handleLeadChange}
                    placeholder="e.g. Jaipur, Rajasthan"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm focus:border-primary outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-3.5 text-xs sm:text-sm font-bold !rounded-xl mt-3 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Unlocking Schemes...
                  </>
                ) : (
                  <>
                    <span>Unlock Scheme Matches & Roadmap</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="text-xs text-slate-400 hover:text-slate-600 transition-colors mx-auto underline"
                >
                  Skip & View General Matches
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Step 5: Unlocked Scheme Opportunities */}
        {step === 5 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-[#0E173C] text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0E173C]">
                Scheme Analysis Complete!
              </h3>
              <p className="text-slate-600 text-sm max-w-lg mx-auto mt-2 font-body">
                Based on your profile, our system identified <strong className="text-[#0E173C]">{results.length} high-probability schemes</strong> for your venture.
              </p>
            </div>

            {/* Schemes List */}
            <div className="space-y-4">
              {results.map((scheme) => (
                <div 
                  key={scheme.id} 
                  className="p-5 sm:p-6 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col md:flex-row gap-5 items-start md:items-center justify-between hover:shadow-md hover:border-[#0E173C]/40 transition-all"
                >
                  <div className="flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E173C] bg-[#0E173C]/5 px-2 py-0.5 rounded border border-[#0E173C]/15 inline-block mb-1.5">
                      High Probability Match
                    </span>
                    <h4 className="text-lg font-bold text-[#0E173C] font-heading">
                      {scheme.title}
                    </h4>
                    <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                      {scheme.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <button
                      onClick={() => openServiceApplyModal({
                        serviceTitle: scheme.title,
                        category: "Scheme Advisory"
                      })}
                      className="py-2.5 px-4 text-xs font-bold whitespace-nowrap rounded-xl cursor-pointer bg-[#0E173C] text-white hover:bg-[#0E173C]/90 shadow-md"
                    >
                      Apply with Advisor
                    </button>
                    <Link 
                      href={scheme.url} 
                      className="px-4 py-2.5 bg-white hover:bg-slate-100 border border-slate-200 text-[#0E173C] text-xs font-bold rounded-xl transition-colors whitespace-nowrap"
                    >
                      Know More
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Value Bonus Card */}
            <div className="mt-8 p-6 rounded-2xl bg-[#0E173C] text-white flex flex-col sm:flex-row items-center justify-between gap-5 border border-white/15">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-white/10 text-white border border-white/20 flex items-center justify-center shrink-0">
                  <FileCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white/80">Free Bonus Guide</div>
                  <div className="text-sm font-bold text-white">2026 Startup India Seed Fund &amp; Grant Roadmap</div>
                </div>
              </div>
              <a
                href="/uploads/startup_india_seed_fund_brochure.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 text-xs font-bold rounded-xl inline-flex items-center gap-2 whitespace-nowrap shrink-0 bg-white text-[#0E173C] hover:bg-white/90 shadow-md"
              >
                <Download className="w-4 h-4" /> Download PDF Brochure
              </a>
            </div>

            <div className="mt-8 text-center pt-6 border-t border-slate-100">
              <button
                onClick={() => setStep(1)}
                className="text-xs font-bold text-slate-400 hover:text-primary transition-colors cursor-pointer"
              >
                ← Restart Assessment
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation Buttons for Steps 1-3 */}
      {step < 4 && (
        <div className="mt-10 flex justify-between items-center border-t border-slate-100 pt-6">
          <button
            onClick={() => setStep((prev) => Math.max(1, prev - 1) as Step)}
            className={`font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer ${
              step === 1 ? 'text-transparent pointer-events-none' : 'text-slate-400 hover:text-secondary'
            }`}
          >
            ← Back
          </button>
          <button
            onClick={nextStep}
            disabled={(step === 1 && !answers.sector) || (step === 2 && !answers.stage) || (step === 3 && !answers.revenue)}
            className="btn-primary py-3 px-6 text-xs sm:text-sm font-bold !rounded-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {step === 3 ? 'Analyze Scheme Matches' : 'Continue'} <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};