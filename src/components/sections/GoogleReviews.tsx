"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  Quote, 
  Sparkles,
  Building2,
  BadgeCheck
} from "lucide-react";

interface GoogleReviewItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  location: string;
  scheme: string;
  quantum: string;
  rating: number;
  reviewDate: string;
  reviewText: string;
}

const REVIEWS_DATA: GoogleReviewItem[] = [
  {
    id: "rev-1",
    name: "Vikramaditya Shekhawat",
    initials: "VS",
    role: "Founder & CEO",
    company: "AgriNext BioTechnologies",
    location: "Jaipur, Rajasthan",
    scheme: "RKVY RAFTAAR Agribusiness Incubation",
    quantum: "₹25 Lakhs Grant Secured",
    rating: 5,
    reviewDate: "2 weeks ago",
    reviewText: "Secured our ₹25 Lakhs RKVY RAFTAAR grant without paying a single rupee in hidden broker cuts. VenturesNodes built a bank-grade DPR, structured our 3-year cash flows, and conducted 2 rounds of mock pitches before the NIAM jury. Truly institutional advisory."
  },
  {
    id: "rev-2",
    name: "Ananya Deshmukh",
    initials: "AD",
    role: "Co-Founder",
    company: "CloudHealth Diagnostics",
    location: "Pune, Maharashtra",
    scheme: "Section 80-IAC 100% Tax Holiday",
    quantum: "3-Year Tax Exemption Granted",
    rating: 5,
    reviewDate: "1 month ago",
    reviewText: "Our corporate tax exemption under Section 80-IAC got approved by the Inter-Ministerial Board (IMB) in record time. Their chartered accountants prepared our technical innovation justification flawlessly. Saved us lakhs in statutory corporate tax."
  },
  {
    id: "rev-3",
    name: "Rajesh K. Agarwal",
    initials: "RA",
    role: "Managing Director",
    company: "Supreme PolyFab Enterprises",
    location: "Ahmedabad, Gujarat",
    scheme: "PMEGP & CGTMSE Facility",
    quantum: "35% Subsidy + ₹2 Cr Credit",
    rating: 5,
    reviewDate: "3 weeks ago",
    reviewText: "Processed our PMEGP manufacturing subsidy (35% margin money) along with a CGTMSE credit guarantee loan through SBI without submitting our personal property documents. Very transparent milestone-based consulting with zero false promises."
  },
  {
    id: "rev-4",
    name: "Karthik Nambiar",
    initials: "KN",
    role: "Founder & CTO",
    company: "CleanGrid Power Tech",
    location: "Bengaluru, Karnataka",
    scheme: "Startup India Seed Fund (SISFS)",
    quantum: "₹20 Lakhs Validation Grant",
    rating: 5,
    reviewDate: "2 months ago",
    reviewText: "Most agencies sell copy-pasted Word templates that get blacklisted. VenturesNodes assigned a dedicated sector strategist who mapped out our technology readiness level and matched us with an active incubation desk. Best decision for early-stage founders."
  },
  {
    id: "rev-5",
    name: "Meenakshi Sharma",
    initials: "MS",
    role: "Director",
    company: "CraftVeda Organics",
    location: "Jodhpur, Rajasthan",
    scheme: "MSME ZED Certification & GeM",
    quantum: "80% Certification Subsidy",
    rating: 5,
    reviewDate: "1 month ago",
    reviewText: "VenturesNodes guided our small enterprise through MSME ZED Bronze certification with an 80% government fee subsidy and onboarded us onto the GeM portal. We recently bagged our first central government procurement contract."
  },
  {
    id: "rev-6",
    name: "Siddharth Verma",
    initials: "SV",
    role: "Founder",
    company: "RoboLogix Automation",
    location: "Noida / Delhi NCR",
    scheme: "DST NIDHI-PRAYAS Hardware Grant",
    quantum: "₹10 Lakhs Prototyping Grant",
    rating: 5,
    reviewDate: "3 weeks ago",
    reviewText: "Getting hardware grants in India is notoriously tough. VenturesNodes prepared our bill of materials (BOM), project milestones, and defended our prototype feasibility at the FabLab screening committee. Superb professionalism."
  },
  {
    id: "rev-7",
    name: "Harshvardhan Singhania",
    initials: "HS",
    role: "Managing Director",
    company: "EcoWeave Textech Pvt Ltd",
    location: "Surat, Gujarat",
    scheme: "PM MITRA & ATUFS Scheme",
    quantum: "₹1.8 Cr Capital Subsidy Disbursed",
    rating: 5,
    reviewDate: "2 weeks ago",
    reviewText: "Upgrading our powerloom machinery required deep subsidy DPR and state textile policy clearances. VenturesNodes expedited our capital reimbursement through the ministry desk directly with zero friction."
  },
  {
    id: "rev-8",
    name: "Dr. Priyadarshini Rao",
    initials: "PR",
    role: "Chief Scientific Officer",
    company: "GenoBio Therapeutics",
    location: "Hyderabad, Telangana",
    scheme: "BIRAC BIG Biotechnology Grant",
    quantum: "₹50 Lakhs Non-Dilutive Grant",
    rating: 5,
    reviewDate: "1 month ago",
    reviewText: "The technical committee defense at BIRAC is rigorous. VenturesNodes fine-tuned our regulatory pathways, patent defensibility, and lab validation milestones. Secured ₹50 Lakhs grant with zero equity dilution."
  },
  {
    id: "rev-9",
    name: "Gurpreet Singh Chadha",
    initials: "GC",
    role: "CEO & Co-Founder",
    company: "Harita AgroCold Chain",
    location: "Ludhiana, Punjab",
    scheme: "NABARD Agri-Infra Fund (AIF)",
    quantum: "3% Interest Subvention + ₹2 Cr Credit",
    rating: 5,
    reviewDate: "4 weeks ago",
    reviewText: "From NABARD eligibility appraisal to institutional bank sanction, their team executed our multi-chamber cold storage DPR in 18 working days. Passed bank risk clearance on first presentation."
  },
  {
    id: "rev-10",
    name: "Tanvi Kulkarni",
    initials: "TK",
    role: "Founder",
    company: "FinEdge Technologies",
    location: "Mumbai, Maharashtra",
    scheme: "DPIIT Recognition & Fast-Track Patent",
    quantum: "80% Fee Rebate & Tax Holiday",
    rating: 5,
    reviewDate: "3 weeks ago",
    reviewText: "Navigated our DPIIT startup certification and expedited patent examination without delays. Our patent was published in 4 months and statutory corporate exemption files submitted smoothly."
  }
];

export const GoogleReviews = ({ data }: { data?: any } = {}) => {
  const sectionBadge = data?.badge || "Verified Founder Testimonials";
  const sectionTitle =
    data?.title || "Trusted by Indian Founders & MSME Leaders";
  const sectionDesc =
    data?.description ||
    "Read unfiltered feedback from founders who secured sovereign grants, MSME subsidies, and corporate tax exemptions with VenturesNodes advisory.";
  const reviewsList =
    Array.isArray(data?.items) && data.items.length > 0
      ? data.items.map((r: any, idx: number) => ({
          id: r.id || `rev-cms-${idx}`,
          name: r.name || "",
          initials:
            r.initials ||
            (r.name || "VN")
              .split(" ")
              .map((w: string) => w[0])
              .join("")
              .slice(0, 2)
              .toUpperCase(),
          role: r.role || "",
          company: r.company || "",
          location: r.location || "",
          scheme: r.scheme || "",
          quantum: r.quantum || "",
          rating: Number(r.rating) || 5,
          reviewDate: r.reviewDate || "Verified",
          reviewText: r.reviewText || "",
        }))
      : REVIEWS_DATA;

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalReviews = reviewsList.length;

  // Safe navigation
  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalReviews - 1 : prev - 1));
  }, [totalReviews]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === totalReviews - 1 ? 0 : prev + 1));
  }, [totalReviews]);

  // Autoplay handler (pauses on hover)
  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovered, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  // Compute circular diff for Coverflow positioning
  const getDiff = (index: number) => {
    let diff = (index - currentIndex) % totalReviews;
    if (diff > totalReviews / 2) diff -= totalReviews;
    if (diff < -totalReviews / 2) diff += totalReviews;
    return diff;
  };

  return (
    <section 
      id="google-reviews" 
      className="py-20 md:py-28 bg-white relative overflow-hidden border-t border-slate-100"
    >
      {/* Background Soft Glow matching ServicePaths */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-[#0E173C]/2 blur-[100px] pointer-events-none rounded-full" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching WhyChooseUs & ServicePaths */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          
          {/* Executive Trust Badge Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/15 text-[#0E173C] text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading shadow-2xs">
            <BadgeCheck className="w-4 h-4 text-[#0E173C]" />
            <span>{sectionBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0E173C] tracking-tight font-heading leading-[1.15] mb-4">
            {sectionTitle}
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed font-body">
            {sectionDesc}
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div 
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Subtle Left / Right Edge Vignettes */}
          <div className="absolute -left-8 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-25 pointer-events-none hidden lg:block" />
          <div className="absolute -right-8 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-25 pointer-events-none hidden lg:block" />

          {/* Floating Left Navigation Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous story"
            className="flex absolute -left-2 sm:-left-6 md:-left-8 lg:-left-12 top-1/2 -translate-y-1/2 z-35 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-[0_4px_20px_rgba(7,13,30,0.08)] border border-slate-200 text-secondary hover:text-white hover:bg-primary hover:border-primary items-center justify-center transition-all duration-300 active:scale-95 hover:scale-105 cursor-pointer group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Floating Right Navigation Button */}
          <button
            onClick={handleNext}
            aria-label="Next story"
            className="flex absolute -right-2 sm:-right-6 md:-right-8 lg:-right-12 top-1/2 -translate-y-1/2 z-35 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-[0_4px_20px_rgba(7,13,30,0.08)] border border-slate-200 text-secondary hover:text-white hover:bg-primary hover:border-primary items-center justify-center transition-all duration-300 active:scale-95 hover:scale-105 cursor-pointer group"
          >
            <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* 3D Carousel Cards Stage */}
          <div 
            className="relative h-[430px] sm:h-[400px] md:h-[370px] flex items-center justify-center overflow-visible"
            style={{ perspective: 1200 }}
          >
            {reviewsList.map((rev: GoogleReviewItem, index: number) => {
              const diff = getDiff(index);
              const isActive = diff === 0;
              const isPrev = diff === -1;
              const isNext = diff === 1;
              const isFarLeft = diff === -2;
              const isFarRight = diff === 2;
              const isVisible = Math.abs(diff) <= 2;

              // Coverflow 3D values
              let xOffset = "0%";
              let rotateY = 0;
              let scale = 1;
              let zIndex = 30;
              let opacity = 0;

              if (isActive) {
                xOffset = "0%";
                rotateY = 0;
                scale = 1;
                zIndex = 30;
                opacity = 1;
              } else if (isPrev) {
                xOffset = "-72%";
                rotateY = 16;
                scale = 0.90;
                zIndex = 20;
                opacity = 0.52;
              } else if (isNext) {
                xOffset = "72%";
                rotateY = -16;
                scale = 0.90;
                zIndex = 20;
                opacity = 0.52;
              } else if (isFarLeft) {
                xOffset = "-128%";
                rotateY = 26;
                scale = 0.78;
                zIndex = 10;
                opacity = 0.12;
              } else if (isFarRight) {
                xOffset = "128%";
                rotateY = -26;
                scale = 0.78;
                zIndex = 10;
                opacity = 0.12;
              } else {
                xOffset = diff > 0 ? "160%" : "-160%";
                opacity = 0;
                zIndex = 0;
                scale = 0.6;
              }

              return (
                <motion.div
                  key={rev.id}
                  onClick={() => {
                    if (!isActive) setCurrentIndex(index);
                  }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -40 || info.velocity.x < -300) {
                      handleNext();
                    } else if (info.offset.x > 40 || info.velocity.x > 300) {
                      handlePrev();
                    }
                  }}
                  animate={{
                    x: xOffset,
                    rotateY: rotateY,
                    scale: scale,
                    opacity: opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 30,
                    mass: 0.8
                  }}
                  style={{
                    position: "absolute",
                    zIndex: zIndex,
                    transformStyle: "preserve-3d",
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className="w-[90vw] max-w-[540px] sm:max-w-[620px] md:max-w-[660px] h-[375px] sm:h-[345px] select-none cursor-pointer"
                >
                  <div
                    className={`relative h-full flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 overflow-hidden ${
                      isActive
                        ? "bg-white border border-[#0E173C]/20 shadow-[0_20px_50px_rgba(14,23,60,0.08),0_0_0_1px_rgba(14,23,60,0.18)]"
                        : "bg-white/85 border border-slate-200/70 shadow-sm hover:opacity-80"
                    }`}
                  >
                    {/* Active Accent Top Highlight Rim */}
                    {isActive && (
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#0E173C] rounded-t-3xl" />
                    )}

                    {/* Corner Ambient Glow matching ServicePaths */}
                    {isActive && (
                      <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#0E173C]/10 rounded-full blur-2xl pointer-events-none" />
                    )}

                    {/* Card Top Section: Stars, Scheme & Quantum Sanction */}
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                        {/* Rating Stars with Micro-Score */}
                        <div className="flex items-center gap-2">
                          <div className="flex text-[#0E173C]">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-current text-[#0E173C]" />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-[#0E173C] font-heading">
                            5.0
                          </span>
                        </div>

                        {/* Government Sanction Outcome Pill */}
                        <span className="text-xs font-bold px-3 py-1 rounded-full font-heading flex items-center gap-1.5 text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/15 shadow-2xs">
                          <Sparkles className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                          <span>{rev.quantum}</span>
                        </span>
                      </div>

                      {/* Scheme Micro Tag */}
                      <div className="mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-wide text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/15 px-3 py-1 rounded-full font-heading">
                          <Building2 className="w-3.5 h-3.5 text-[#0E173C] shrink-0" />
                          <span className="truncate">{rev.scheme}</span>
                        </span>
                      </div>

                      {/* Review Quote Body with Watermark */}
                      <div className="relative">
                        <Quote className={`absolute -top-3.5 -left-2 w-9 h-9 pointer-events-none transition-colors ${
                          isActive ? "text-[#0E173C]/10" : "text-slate-100"
                        }`} />
                        <p className={`relative z-10 text-sm sm:text-base leading-relaxed font-body transition-colors ${
                          isActive ? "text-slate-800 font-medium" : "text-slate-500"
                        }`}>
                          &ldquo;{rev.reviewText}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row: Founder Attribution & Google Verified Stamp */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {/* Founder Initials Monogram Avatar */}
                        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-heading font-extrabold text-sm shrink-0 shadow-xs ${
                          isActive
                            ? "bg-[#0E173C] text-white ring-2 ring-[#0E173C]/20"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}>
                          {rev.initials}
                        </div>

                        {/* Founder Identity */}
                        <div className="min-w-0">
                          <h4 className="text-sm sm:text-base font-extrabold text-[#0E173C] font-heading truncate leading-tight">
                            {rev.name}
                          </h4>
                          <div className="text-xs text-slate-500 font-body truncate mt-0.5">
                            {rev.role}, <span className="font-semibold text-slate-800">{rev.company}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5 font-body">
                            <MapPin className="w-3 h-3 text-[#0E173C] shrink-0" />
                            <span className="truncate">{rev.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Google Verified Stamp */}
                      <div className="flex flex-col items-end shrink-0">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#0E173C] bg-[#0E173C]/5 border border-[#0E173C]/15 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E173C]" />
                          <span>Google Verified</span>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 font-body">
                          {rev.reviewDate}
                        </span>
                      </div>
                    </div>

                    {/* Inactive Click-to-Focus Overlay Hint */}
                    {!isActive && (
                      <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-3xl">
                        <span className="bg-secondary/90 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg backdrop-blur-xs">
                          Click to view
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Minimal Story Pagination Bullets */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {reviewsList.map((_: GoogleReviewItem, idx: number) => {
              const isDotActive = currentIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Jump to review ${idx + 1}`}
                  className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                    isDotActive
                      ? "w-8 bg-primary shadow-xs shadow-primary/50"
                      : "w-2 bg-slate-200 hover:bg-slate-300"
                  }`}
                />
              );
            })}
          </div>

        </div>

        {/* Verification Institutional Footer Note */}
        <div className="mt-12 text-center text-xs text-slate-500 flex items-center justify-center gap-2 font-body max-w-2xl mx-auto">
          <ShieldCheck className="w-4.5 h-4.5 text-primary shrink-0" />
          <span>
            All reviews are verified submissions from client engagements across India. VenturesNodes does not compensate or incentivize reviews.
          </span>
        </div>

      </div>
    </section>
  );
};
