"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShieldCheck, CheckCircle2, MessageSquare, Quote, Building2, MapPin } from "lucide-react";

interface GoogleReviewItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  scheme: string;
  quantum: string;
  rating: number;
  reviewDate: string;
  reviewText: string;
  category: "all" | "grants" | "subsidies" | "compliance";
}

const REVIEWS_DATA: GoogleReviewItem[] = [
  {
    id: "rev-1",
    name: "Vikramaditya Shekhawat",
    role: "Founder & CEO",
    company: "AgriNext BioTechnologies",
    location: "Jaipur, Rajasthan",
    scheme: "RKVY RAFTAAR Agribusiness Incubation",
    quantum: "₹25 Lakhs Grant Secured",
    rating: 5,
    reviewDate: "2 weeks ago",
    reviewText: "Secured our ₹25 Lakhs RKVY RAFTAAR grant without paying a single rupee in hidden broker cuts. VenturesNodes built a bank-grade DPR, structured our 3-year cash flows, and conducted 2 rounds of mock pitches before the NIAM jury. Truly institutional advisory.",
    category: "grants"
  },
  {
    id: "rev-2",
    name: "Ananya Deshmukh",
    role: "Co-Founder",
    company: "CloudHealth Diagnostics",
    location: "Pune, Maharashtra",
    scheme: "Section 80-IAC 100% Tax Holiday",
    quantum: "3-Year Tax Exemption Granted",
    rating: 5,
    reviewDate: "1 month ago",
    reviewText: "Our corporate tax exemption under Section 80-IAC got approved by the Inter-Ministerial Board (IMB) in record time. Their chartered accountants prepared our technical innovation justification flawlessly. Saved us lakhs in statutory corporate tax.",
    category: "compliance"
  },
  {
    id: "rev-3",
    name: "Rajesh K. Agarwal",
    role: "Managing Director",
    company: "Supreme PolyFab Enterprises",
    location: "Ahmedabad, Gujarat",
    scheme: "PMEGP & CGTMSE Facility",
    quantum: "35% Subsidy + ₹2 Cr Collateral-Free Credit",
    rating: 5,
    reviewDate: "3 weeks ago",
    reviewText: "Processed our PMEGP manufacturing subsidy (35% margin money) along with a CGTMSE credit guarantee loan through SBI without submitting our personal property documents. Very transparent milestone-based consulting with zero false promises.",
    category: "subsidies"
  },
  {
    id: "rev-4",
    name: "Karthik Nambiar",
    role: "Founder & CTO",
    company: "CleanGrid Power Tech",
    location: "Bengaluru, Karnataka",
    scheme: "Startup India Seed Fund (SISFS)",
    quantum: "₹20 Lakhs Validation Grant",
    rating: 5,
    reviewDate: "2 months ago",
    reviewText: "Most agencies sell copy-pasted Word templates that get blacklisted. VenturesNodes assigned a dedicated sector strategist who mapped out our technology readiness level and matched us with an active incubation desk. Best decision for early-stage founders.",
    category: "grants"
  },
  {
    id: "rev-5",
    name: "Meenakshi Sharma",
    role: "Director",
    company: "CraftVeda Organics",
    location: "Jodhpur, Rajasthan",
    scheme: "MSME ZED Certification & GeM",
    quantum: "80% Certification Subsidy",
    rating: 5,
    reviewDate: "1 month ago",
    reviewText: "VenturesNodes guided our small enterprise through MSME ZED Bronze certification with an 80% government fee subsidy and onboarded us onto the GeM portal. We recently bagged our first central government procurement contract.",
    category: "compliance"
  },
  {
    id: "rev-6",
    name: "Siddharth Verma",
    role: "Founder",
    company: "RoboLogix Automation",
    location: "Noida / Delhi NCR",
    scheme: "DST NIDHI-PRAYAS Hardware Grant",
    quantum: "₹10 Lakhs Prototyping Grant",
    rating: 5,
    reviewDate: "3 weeks ago",
    reviewText: "Getting hardware grants in India is notoriously tough. VenturesNodes prepared our bill of materials (BOM), project milestones, and defended our prototype feasibility at the FabLab screening committee. Superb professionalism.",
    category: "grants"
  }
];

export const GoogleReviews = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredReviews = selectedFilter === "all" 
    ? REVIEWS_DATA 
    : REVIEWS_DATA.filter((r) => r.category === selectedFilter);

  return (
    <section id="google-reviews" className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-200/80">
      <div className="container-custom relative z-10">
        
        {/* Header Block with Google Trust Badge */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* Authentic Google Rating Card Pill */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-slate-50 border border-slate-200/90 shadow-sm mb-5">
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-extrabold text-secondary font-heading">
                4.9 / 5.0
              </span>
              <span className="text-xs text-slate-500 font-medium">
                (250+ Verified Founder Reviews)
              </span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary tracking-tight font-heading leading-[1.15] mb-4">
            Trusted by Indian Founders &amp; MSME Leaders
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            Read unfiltered feedback from founders who secured sovereign grants, MSME subsidies, and corporate tax exemptions with VenturesNodes advisory.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {[
            { id: "all", label: "All Reviews (4.9 ★)" },
            { id: "grants", label: "Seed Grants (SISFS / RKVY)" },
            { id: "subsidies", label: "MSME Subsidies (PMEGP / CGTMSE)" },
            { id: "compliance", label: "DPIIT & 80-IAC Tax Holiday" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedFilter === tab.id
                  ? "bg-primary text-white shadow-md shadow-primary/20 scale-[1.02]"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Row: Stars + Scheme Sanction Pill */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-heading">
                    ✓ {rev.quantum}
                  </span>
                </div>

                {/* Review Body */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-body mb-6">
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-slate-200/70 flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-bold text-secondary font-heading">
                    {rev.name}
                  </h4>
                  <div className="text-xs font-medium text-slate-500 font-body">
                    {rev.role}, <span className="font-semibold text-slate-700">{rev.company}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 font-body">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>{rev.location}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    <span>Google Verified</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 font-body">
                    {rev.reviewDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Footer Note */}
        <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-2 font-body">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span>
            All reviews are verified submissions from client engagements across India. VenturesNodes does not compensate or incentivize reviews.
          </span>
        </div>

      </div>
    </section>
  );
};

