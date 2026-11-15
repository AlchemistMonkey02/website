"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Landmark, 
  ChevronRight
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import { INDIA_STATE_PATHS, INDIA_SVG_VIEWBOX } from "@/lib/geo/indiaSvgData";

interface StateInfo {
  id: string;
  name: string;
  scheme: string;
  maxGrant: string;
  subsidy: string;
  incubators: string[];
  focusSector?: string;
  capitalType: string;
}

interface CentralScheme {
  id: string;
  name: string;
  ministry: string;
  grantCeiling: string;
  subsidyBenefit: string;
  category: string;
}

// 1. Central Government Schemes (Shown when the entire map is unified in the same color)
const CENTRAL_GOVT_SCHEMES: CentralScheme[] = [
  {
    id: "sisfs",
    name: "Startup India Seed Fund Scheme (SISFS)",
    ministry: "DPIIT, Ministry of Commerce & Industry",
    grantCeiling: "Up to ₹20L Grant + ₹50L Debt",
    subsidyBenefit: "100% Non-Dilutive grant for Proof of Concept & Prototype development",
    category: "Early-Stage Seed"
  },
  {
    id: "pmegp",
    name: "PMEGP (Prime Minister's Employment Generation)",
    ministry: "Ministry of MSME & KVIC",
    grantCeiling: "Up to ₹50 Lakhs Project Cost",
    subsidyBenefit: "15% to 35% Direct Capital Subsidy for Manufacturing & Service MSMEs",
    category: "Capital Subsidy"
  },
  {
    id: "mudra",
    name: "Mudra Loan (Tarun / Kishor / Shishu)",
    ministry: "Department of Financial Services",
    grantCeiling: "Up to ₹20 Lakhs Collateral-Free",
    subsidyBenefit: "Expanded 2026 limits, zero third-party collateral, concessional interest",
    category: "Institutional Debt"
  },
  {
    id: "cgtmse",
    name: "CGTMSE Credit Guarantee Scheme",
    ministry: "SIDBI & Ministry of MSME",
    grantCeiling: "Up to ₹5 Crores Credit Facility",
    subsidyBenefit: "100% Sovereign Credit Guarantee for Indian small & medium businesses",
    category: "Credit Guarantee"
  },
  {
    id: "80iac",
    name: "Section 80-IAC Corporate Tax Exemption",
    ministry: "Ministry of Finance & DPIIT",
    grantCeiling: "100% Income Tax Holiday",
    subsidyBenefit: "Consecutive 3-year complete income tax waiver for eligible recognized startups",
    category: "Direct Tax Relief"
  },
  {
    id: "nidhi",
    name: "DST NIDHI-PRAYAS & EIR Scheme",
    ministry: "Department of Science & Technology",
    grantCeiling: "Up to ₹10 Lakhs Prototype Grant",
    subsidyBenefit: "₹30,000/Month Founder Fellowship + FabLab prototyping hardware access",
    category: "DeepTech / Hardware"
  }
];

// 2. Comprehensive State-by-State Data for All Indian States and UTs
const STATES_DATA: Record<string, StateInfo> = {
  rajasthan: {
    id: "rajasthan",
    name: "Rajasthan",
    scheme: "iStart Rajasthan & MLUPY Scheme",
    maxGrant: "Up to ₹25 Lakhs (QRate Seed)",
    subsidy: "8% Interest Subsidy on MSME Loans",
    incubators: ["Bhamashah Techno Hub (Jaipur HQ)", "MNIT Incubation Centre", "iStart Nest (Udaipur, Jodhpur, Kota)"],
    focusSector: "Fintech, AgriTech & CleanTech",
    capitalType: "State Non-Dilutive Grant"
  },
  maharashtra: {
    id: "maharashtra",
    name: "Maharashtra",
    scheme: "Maharashtra State Innovative Startup Policy & MSInS",
    maxGrant: "Up to ₹15 Lakhs Seed Grant",
    subsidy: "100% Stamp Duty Waiver & 5% Interest Relief",
    incubators: ["SINE IIT Bombay", "Venture Center (NCL Pune)", "AIC-PIN (Pune)"],
    focusSector: "DeepTech, BFSI & Manufacturing",
    capitalType: "State Seed Fund"
  },
  karnataka: {
    id: "karnataka",
    name: "Karnataka",
    scheme: "ELEVATE 100 Idea2PoC Scheme",
    maxGrant: "Up to ₹50 Lakhs Non-Dilutive Grant",
    subsidy: "100% SGST Reimbursement for 3 Years",
    incubators: ["C-CAMP Bengaluru", "NSRCEL IIM Bangalore", "Deshpande Startups (Hubballi)"],
    focusSector: "AI, BioTech & Enterprise SaaS",
    capitalType: "State Innovation Grant"
  },
  gujarat: {
    id: "gujarat",
    name: "Gujarat",
    scheme: "Gujarat Industrial Policy & i-Hub Scheme",
    maxGrant: "Up to ₹30 Lakhs Seed Support",
    subsidy: "7% Term Loan Interest Subsidy",
    incubators: ["i-Hub Ahmedabad", "CIIE.CO (IIM Ahmedabad)", "PDEU IIC"],
    focusSector: "Renewables, Chemicals & Hardware",
    capitalType: "State Seed & Scaleup"
  },
  delhi: {
    id: "delhi",
    name: "Delhi NCR",
    scheme: "Delhi Startup Policy & Central 80-IAC",
    maxGrant: "Up to ₹20 Lakhs Collateral-Free Support",
    subsidy: "Fast-Track Section 80-IAC Tax Exemption",
    incubators: ["FITT IIT Delhi", "DTU Innovation Centre", "AIC-IIITD"],
    focusSector: "Consumer Tech, Logistics & EdTech",
    capitalType: "Capital & Tax Relief"
  },
  uttarpradesh: {
    id: "uttarpradesh",
    name: "Uttar Pradesh",
    scheme: "StartInUP & ODOP MSME Subsidy",
    maxGrant: "Up to ₹7.5 Lakhs Seed Fund + Sustenance",
    subsidy: "Up to 25% Project Cost Subsidy (ODOP)",
    incubators: ["SIIC IIT Kanpur", "TBI IIT BHU Varanasi", "BIMTECH AIC Greater Noida"],
    focusSector: "Agri-Processing, Defense & Handlooms",
    capitalType: "Seed & Cluster Subsidy"
  },
  tamilnadu: {
    id: "tamilnadu",
    name: "Tamil Nadu",
    scheme: "StartupTN TANSEED 5.0 Scheme",
    maxGrant: "Up to ₹15 Lakhs Equity-Free Grant",
    subsidy: "Special Green Energy & EV Subsidies",
    incubators: ["IITM Incubation Cell (Chennai)", "Forge Innovation (Coimbatore)", "VEL TECH TBI"],
    focusSector: "Automotive, DeepTech & SaaS",
    capitalType: "Equity-Free Grant"
  },
  telangana: {
    id: "telangana",
    name: "Telangana",
    scheme: "Telangana State Innovation Policy & T-Fund",
    maxGrant: "Up to ₹25 Lakhs Idea-to-PoC Support",
    subsidy: "100% Patent Cost Reimbursement",
    incubators: ["T-Hub Hyderabad", "WE Hub (Women Incubator)", "T-Works Prototyping Centre"],
    focusSector: "Life Sciences, Aerospace & AI",
    capitalType: "T-Fund Seed Grant"
  },
  madhyapradesh: {
    id: "madhyapradesh",
    name: "Madhya Pradesh",
    scheme: "MP Startup Policy & Mukhyamantri Udyam Kranti",
    maxGrant: "Up to ₹15 Lakhs Innovation Assistance",
    subsidy: "3% Interest Subsidy on MSME Loans",
    incubators: ["Bhopal Angels Desk", "AIC-AARTECH", "SGSITS TBI Indore"],
    focusSector: "AgriTech, Pharma & Logistics",
    capitalType: "State Innovation Grant"
  },
  haryana: {
    id: "haryana",
    name: "Haryana",
    scheme: "Haryana Entrepreneurship & Startup Policy",
    maxGrant: "Up to ₹10 Lakhs Seed Capital",
    subsidy: "Reimbursement of Lease Rentals & Cloud Credits",
    incubators: ["AIC-Great Lakes (Gurugram)", "HARTRON Innovation Centre", "NIFTEM Agri Incubator"],
    focusSector: "Auto Components, FinTech & B2B SaaS",
    capitalType: "Seed & Rental Grant"
  },
  punjab: {
    id: "punjab",
    name: "Punjab",
    scheme: "Startup Punjab & Invest Punjab Framework",
    maxGrant: "Up to ₹10 Lakhs Seed Grant",
    subsidy: "Exemption from Electricity Duty for 7 Years",
    incubators: ["TBISPPS Mohali", "STEP GNDEC Ludhiana", "IIT Ropar TBIF"],
    focusSector: "AgriTech, Food Processing & Textiles",
    capitalType: "State Seed Fund"
  },
  westbengal: {
    id: "westbengal",
    name: "West Bengal",
    scheme: "Bangla Swanirbhar Karmasansthan Prakalpa (BSKP)",
    maxGrant: "Up to ₹10 Lakhs Subsidy & Loans",
    subsidy: "Margin Money Subsidy for New MSMEs",
    incubators: ["IIM Calcutta Innovation Park", "WEBFIL TBI", "TIH IIT Kharagpur"],
    focusSector: "Creative Industries, Leather & IT Services",
    capitalType: "Margin Money Subsidy"
  },
  kerala: {
    id: "kerala",
    name: "Kerala",
    scheme: "Kerala Startup Mission (KSUM) Idea Grant",
    maxGrant: "Up to ₹15 Lakhs Equity-Free Grant",
    subsidy: "Early Stage Scale-up Loan Assistance",
    incubators: ["Maker Village Kochi", "Technopark TBI Trivandrum", "KSUM Integrated Startup Complex"],
    focusSector: "Hardware, MedTech & Tourism Tech",
    capitalType: "Equity-Free Seed Grant"
  },
  andhrapradesh: {
    id: "andhrapradesh",
    name: "Andhra Pradesh",
    scheme: "AP Innovation Society Seed Funding",
    maxGrant: "Up to ₹10 Lakhs Prototype Grant",
    subsidy: "Reimbursement of Patent Costs & Registration",
    incubators: ["IIM Visakhapatnam", "Atal Incubation Centre SKIT", "Sri Padmavati Women Incubator"],
    focusSector: "AquaTech, Electronics & Logistics",
    capitalType: "State Prototype Grant"
  },
  bihar: {
    id: "bihar",
    name: "Bihar",
    scheme: "Bihar Startup Policy 2022",
    maxGrant: "Up to ₹10 Lakhs Seed Fund (0% Interest)",
    subsidy: "Matching Grant up to ₹30 Lakhs for VC-funded Startups",
    incubators: ["IIT Patna Incubation Centre", "Chandragupt Institute of Management Patna", "BIT Mesra Patna"],
    focusSector: "Food Tech, Handicrafts & Clean Energy",
    capitalType: "0% Interest Seed Fund"
  },
  odisha: {
    id: "odisha",
    name: "Odisha",
    scheme: "Startup Odisha Seed Fund & Allowance",
    maxGrant: "Up to ₹16 Lakhs Seed Assistance + Monthly Grant",
    subsidy: "100% SGST Exemption & Cloud Subsidy",
    incubators: ["O-Hub Bhubaneswar", "KIIT-TBI", "IIT Bhubaneswar Research Park"],
    focusSector: "Minerals, AgriTech & IT",
    capitalType: "Seed & Sustenance Grant"
  },
  assam: {
    id: "assam",
    name: "Assam",
    scheme: "Assam Startup Policy 'The Nest'",
    maxGrant: "Up to ₹50 Lakhs Scaleup & Idea Subsidy",
    subsidy: "33% Capital Subsidy on Plant & Machinery",
    incubators: ["Assam Startup Nest (Guwahati)", "IIT Guwahati TBI", "NID Assam IIC"],
    focusSector: "Tea, Organic Farming & Bio-Resources",
    capitalType: "Scaleup & Capital Subsidy"
  },
  uttarakhand: {
    id: "uttarakhand",
    name: "Uttarakhand",
    scheme: "Startup Uttarakhand Policy & Incubation Fund",
    maxGrant: "Up to ₹10 Lakhs Seed Support",
    subsidy: "100% Marketing & Quality Certification Subsidy",
    incubators: ["IIT Roorkee TIDES", "Graphic Era TBI Dehradun", "IIM Kashipur FIED"],
    focusSector: "Ayush, Tourism & Eco-Tech",
    capitalType: "Seed & Incubation Grant"
  },
  himachalpradesh: {
    id: "himachalpradesh",
    name: "Himachal Pradesh",
    scheme: "Himachal CM Startup Scheme",
    maxGrant: "₹30,000/Month Sustenance + ₹3 Lakhs Incubation Grant",
    subsidy: "Special Interest Subvention for Hill MSMEs",
    incubators: ["IIT Mandi Catalyst", "NIT Hamirpur Incubation", "HPKV Agri-Incubator"],
    focusSector: "CleanTech, Horticulture & High-Altitude Agri",
    capitalType: "Sustenance Fellowship"
  },
  goa: {
    id: "goa",
    name: "Goa",
    scheme: "Goa Startup Policy 2021",
    maxGrant: "Up to ₹10 Lakhs Prototype Grant",
    subsidy: "50% Salary Reimbursement for Local Hires",
    incubators: ["FiiRE (Forum for Innovation)", "BITS Pilani Goa BGIIES", "CIBA Goa"],
    focusSector: "Hospitality Tech, Maritime & Creative Arts",
    capitalType: "Prototype & Salary Subsidy"
  },
  chhattisgarh: {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    scheme: "Chhattisgarh Industrial Policy & Startup Scheme",
    maxGrant: "Up to ₹10 Lakhs Grant Support",
    subsidy: "50% Subsidy on DPR Preparation Costs",
    incubators: ["36Inc Raipur", "NIT Raipur TBI", "IIM Raipur Incubation"],
    focusSector: "Forest Produce, Metal Processing & AgriTech",
    capitalType: "State Grant Support"
  },
  jharkhand: {
    id: "jharkhand",
    name: "Jharkhand",
    scheme: "Jharkhand Startup Policy & Seed Fund",
    maxGrant: "Up to ₹10 Lakhs Innovation Grant",
    subsidy: "Interest Subvention on Working Capital",
    incubators: ["IIT ISM Dhanbad NVCTI", "BIT Mesra STEP", "XLRI Jamshedpur CEL"],
    focusSector: "Mining Tech, Electronics & MSME Clusters",
    capitalType: "State Innovation Grant"
  },
  "jammu-kashmir-ladakh": {
    id: "jammu-kashmir-ladakh",
    name: "Jammu & Kashmir / Ladakh",
    scheme: "J&K Startup Policy & New Central Sector Scheme",
    maxGrant: "Up to ₹20 Lakhs Seed Capital",
    subsidy: "Up to 300% Capital Investment Subsidy",
    incubators: ["JKEDI Srinagar & Jammu", "NIT Srinagar IIEDC", "SMVDU TBIC Katra"],
    focusSector: "Handicrafts, Horticulture & Cold Storage",
    capitalType: "Seed & Capital Subsidy"
  },
  chandigarh: {
    id: "chandigarh",
    name: "Chandigarh",
    scheme: "Chandigarh Startup Policy",
    maxGrant: "Up to ₹5 Lakhs Seed Grant",
    subsidy: "Co-Working Seat Subsidy & Patent Support",
    incubators: ["SPIC Centre of Excellence", "Panjab University CIIPP"],
    focusSector: "IT, Healthcare & BioTech",
    capitalType: "UT Seed Grant"
  },
  "andaman-nicobar": {
    id: "andaman-nicobar",
    name: "Andaman & Nicobar Islands",
    scheme: "Island Development Agency Startup Grant",
    maxGrant: "Up to ₹5 Lakhs Seed Assistance",
    subsidy: "100% Freight Subsidy for Raw Materials",
    incubators: ["Port Blair Innovation Cell", "ANIIMS Incubation Desk"],
    focusSector: "Marine Resources, Eco-Tourism & Solar",
    capitalType: "Island Seed Grant"
  },
  lakshadweep: {
    id: "lakshadweep",
    name: "Lakshadweep",
    scheme: "Lakshadweep Island MSME Support",
    maxGrant: "Up to ₹5 Lakhs Island Grant",
    subsidy: "Island Logistics & Processing Grant",
    incubators: ["Kavaratti Innovation Desk"],
    focusSector: "Fisheries, Coconut Processing & Eco-Tourism",
    capitalType: "Island MSME Grant"
  },
  arunachalpradesh: {
    id: "arunachalpradesh",
    name: "Arunachal Pradesh",
    scheme: "Arunachal Pradesh Entrepreneurship Development Scheme",
    maxGrant: "Up to ₹5 Lakhs Seed Grant",
    subsidy: "Zero Margin Money Support for Tribal Founders",
    incubators: ["Arunachal Innovation Cell Itanagar", "NERIST TBI"],
    focusSector: "Bio-Diversity, Organic Agri & Cultural Crafts",
    capitalType: "State Seed Grant"
  },
  meghalaya: {
    id: "meghalaya",
    name: "Meghalaya",
    scheme: "PRIME Meghalaya Startup Scheme",
    maxGrant: "Up to ₹5 Lakhs Incubation Grant",
    subsidy: "Interest Free Soft Loans up to ₹25 Lakhs",
    incubators: ["PRIME Hub Shillong", "IIM Shillong CED"],
    focusSector: "Spices, Bamboo, Tourism & Creative Tech",
    capitalType: "Soft Loan & Grant"
  },
  manipur: {
    id: "manipur",
    name: "Manipur",
    scheme: "Startup Manipur Policy",
    maxGrant: "Up to ₹10 Lakhs Seed Support",
    subsidy: "Direct Financial Assistance for Rural Ventures",
    incubators: ["Manipur Technology Innovation Hub Imphal", "NIT Manipur TBI"],
    focusSector: "Handloom, Food Processing & IT",
    capitalType: "Seed & Scale Support"
  },
  mizoram: {
    id: "mizoram",
    name: "Mizoram",
    scheme: "Mizoram Startup Mission",
    maxGrant: "Up to ₹5 Lakhs Micro-Grant",
    subsidy: "State Transport & Machinery Subsidy",
    incubators: ["Mizoram University Incubation Centre Aizawl"],
    focusSector: "Horticulture, Bamboo & Handicrafts",
    capitalType: "Micro-Grant"
  },
  nagaland: {
    id: "nagaland",
    name: "Nagaland",
    scheme: "Nagaland Startup Policy",
    maxGrant: "Up to ₹5 Lakhs Seed Fund",
    subsidy: "Full Reimbursement of Stamp Duty",
    incubators: ["YouthNet Incubation Kohima", "NIT Nagaland IIC"],
    focusSector: "Organic Produce, Agro-Forestry & Creative Arts",
    capitalType: "State Seed Fund"
  },
  tripura: {
    id: "tripura",
    name: "Tripura",
    scheme: "Tripura Industrial & Startup Policy",
    maxGrant: "Up to ₹5 Lakhs Seed Grant",
    subsidy: "Comprehensive Power & Capital Subsidies",
    incubators: ["TIT Incubation Centre Agartala", "NIT Agartala TBI"],
    focusSector: "Rubber, Bamboo, Food Tech & ICT",
    capitalType: "State Seed Grant"
  },
  sikkim: {
    id: "sikkim",
    name: "Sikkim",
    scheme: "Sikkim Youth Entrepreneurship Scheme",
    maxGrant: "Up to ₹5 Lakhs Organic Grant",
    subsidy: "100% Organic Certification Reimbursement",
    incubators: ["SMIT Technology Business Incubator Majitar"],
    focusSector: "100% Organic Agriculture, Wellness & Tourism",
    capitalType: "Organic Innovation Grant"
  },
  puducherry: {
    id: "puducherry",
    name: "Puducherry",
    scheme: "Puducherry Startup Policy",
    maxGrant: "Up to ₹5 Lakhs Grant",
    subsidy: "Co-Working Subsidy & Mentorship Support",
    incubators: ["PTBI Pondicherry Tech Business Incubator"],
    focusSector: "French Heritage Tourism, Biotech & Software",
    capitalType: "UT Innovation Grant"
  },
  damandiu: {
    id: "damandiu",
    name: "Daman & Diu",
    scheme: "UT Industrial Incentive Scheme",
    maxGrant: "Up to ₹5 Lakhs MSME Assistance",
    subsidy: "Capital Investment & Interest Subsidies",
    incubators: ["Daman MSME Facilitation Desk"],
    focusSector: "Plastics, Packaging & Pharmaceuticals",
    capitalType: "UT Capital Subsidy"
  },
  dadranagar: {
    id: "dadranagar",
    name: "Dadra & Nagar Haveli",
    scheme: "UT MSME Development Scheme",
    maxGrant: "Up to ₹5 Lakhs MSME Grant",
    subsidy: "Industrial Infrastructure Support",
    incubators: ["Silvassa Industrial Cell"],
    focusSector: "Textiles, Consumer Goods & Engineering",
    capitalType: "Industrial Subsidy"
  }
};

// Auto-tour tour sequence (First "all-india" where whole map is uniform color, then cycles across states)
const TOUR_SEQUENCE = [
  "all-india", // Phase 1: Whole map same color, displays All Central Govt Schemes
  "rajasthan",
  "maharashtra",
  "karnataka",
  "gujarat",
  "delhi",
  "uttarpradesh",
  "tamilnadu",
  "telangana",
  "madhyapradesh",
  "westbengal",
  "kerala",
  "punjab",
  "haryana",
  "andhrapradesh",
  "bihar",
  "odisha",
  "assam",
  "uttarakhand",
  "himachalpradesh",
  "goa"
];



// Key Innovation Hubs with calibrated coordinates for radar beacons
const INNOVATION_HUBS = [
  { id: "rajasthan", label: "Jaipur (HQ)", cx: 486.3, cy: 1049.1, isHQ: true },
  { id: "delhi", label: "Delhi NCR", cx: 761.1, cy: 859.3 },
  { id: "maharashtra", label: "Mumbai", cx: 734.1, cy: 1778.1 },
  { id: "karnataka", label: "Bengaluru", cx: 696.9, cy: 2118.7 },
  { id: "telangana", label: "Hyderabad", cx: 968.7, cy: 1865 },
  { id: "tamilnadu", label: "Chennai", cx: 863.6, cy: 2489.6 },
  { id: "gujarat", label: "Ahmedabad", cx: 269, cy: 1449.8 },
  { id: "westbengal", label: "Kolkata", cx: 1681.7, cy: 1265 },
  { id: "kerala", label: "Kochi", cx: 679.4, cy: 2512.9 }
];


export interface IndiaStateMapProps {
  isHero?: boolean;
  showBreadcrumbs?: boolean;
}

export const IndiaStateMap = ({ isHero = false, showBreadcrumbs = false }: IndiaStateMapProps) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const STEP_DURATION_MS = 3800; // 3.8s per step
  const activeId = hoveredId || TOUR_SEQUENCE[activeStepIndex] || "all-india";
  const isAllIndia = activeId === "all-india";
  const currentStateData = STATES_DATA[activeId] || STATES_DATA.rajasthan;

  // Auto-tour animation: smoothly cycles across states automatically in the background
  // Pauses seamlessly when the user hovers over any state, resuming on mouse leave
  useEffect(() => {
    if (hoveredId !== null) return;

    const timer = setInterval(() => {
      setActiveStepIndex((prevIndex) => (prevIndex + 1) % TOUR_SEQUENCE.length);
    }, STEP_DURATION_MS);

    return () => clearInterval(timer);
  }, [hoveredId]);

  const handleSelectState = (stateId: string) => {
    const idx = TOUR_SEQUENCE.indexOf(stateId);
    if (idx !== -1) {
      setActiveStepIndex(idx);
    } else {
      // If it's a state not in the fast sequence, activate it directly
      setHoveredId(stateId);
    }
  };

  const handleApply = () => {
    if (isAllIndia) {
      openServiceApplyModal({
        serviceTitle: "Central Government Schemes & Grants",
        category: "Central Ministry DPR"
      });
    } else {
      openServiceApplyModal({
        serviceTitle: `${currentStateData.name} State Schemes & Incubation`,
        category: `${currentStateData.name} Network`
      });
    }
  };

  return (
    <section 
      id="incubation-map" 
      className={`relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-slate-50/70 ${
        isHero 
          ? "pt-32 sm:pt-36 lg:pt-40 pb-16 md:pb-24 border-b border-slate-200/80" 
          : "py-20 md:py-28"
      }`}
    >
      {/* Background Decor */}
      <div className="absolute inset-0 bg-radial-gradient from-blue-50/40 via-white to-transparent pointer-events-none" />

      <div className="container-custom relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation when rendered as hero */}
        {showBreadcrumbs && (
          <nav className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-500 mb-6 sm:mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-secondary font-bold">Services Catalog</span>
          </nav>
        )}

        {/* Top Header: Simple, Clean & Punchy */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold font-heading uppercase tracking-wider mb-4 shadow-2xs">
            <Landmark className="w-3.5 h-3.5 text-primary" />
            <span>Pan-India Presence</span>
          </div>

          {isHero ? (
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary font-heading tracking-tight leading-[1.15]">
              Government Schemes &amp; <br className="hidden sm:inline" />
              <span className="text-primary">Grants Across India</span>
            </h1>
          ) : (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary font-heading tracking-tight leading-[1.15]">
              Government Schemes &amp; <br className="hidden sm:inline" />
              <span className="text-primary">Grants Across India</span>
            </h2>
          )}

          <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-xl mx-auto font-body">
            Explore central and state-level funding programs, grants, and incubators to support your business growth.
          </p>
        </div>

        {/* Master Command Center Stage */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 md:p-9 shadow-[0_20px_60px_rgba(15,23,42,0.08)] relative overflow-hidden">
          
          {/* Top Control Bar: Segmented Switcher + All States Jump Selector */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-slate-200/80">
            
            {/* Segmented Mode Selector */}
            <div className="inline-flex p-1 rounded-2xl bg-slate-100/90 border border-slate-200/90 shadow-2xs">
              <button
                onClick={() => {
                  setHoveredId(null);
                  setActiveStepIndex(0); // Index 0 is "all-india"
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all duration-200 cursor-pointer ${
                  isAllIndia
                    ? "bg-primary text-white shadow-sm shadow-primary/30"
                    : "text-slate-600 hover:text-secondary hover:bg-white/60"
                }`}
              >
                <span>🇮🇳 Pan-India Central Schemes</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  isAllIndia ? "bg-white/25 text-white" : "bg-slate-200 text-slate-600"
                }`}>
                  6 Schemes
                </span>
              </button>

              <button
                onClick={() => {
                  setHoveredId(null);
                  if (isAllIndia) setActiveStepIndex(1); // switch to Rajasthan
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all duration-200 cursor-pointer ${
                  !isAllIndia
                    ? "bg-primary text-white shadow-sm shadow-primary/30"
                    : "text-slate-600 hover:text-secondary hover:bg-white/60"
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>State-Wise Schemes</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  !isAllIndia ? "bg-white/25 text-white" : "bg-slate-200 text-slate-600"
                }`}>
                  28 States
                </span>
              </button>
            </div>

            {/* Quick State Jump Dropdown */}
            <div className="flex items-center gap-2.5">
              <label htmlFor="state-jump" className="text-xs text-slate-500 font-bold font-heading hidden sm:inline">
                Jump to State:
              </label>
              <div className="relative">
                <select
                  id="state-jump"
                  value={activeId}
                  onChange={(e) => {
                    setHoveredId(null);
                    handleSelectState(e.target.value);
                  }}
                  className="bg-slate-50 border border-slate-200/90 text-secondary text-xs font-bold font-heading rounded-xl px-3.5 py-2 pr-8 shadow-2xs hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer appearance-none"
                >
                  <option value="all-india">🇮🇳 Pan-India Central Schemes</option>
                  <optgroup label="Key Startup Hubs">
                    <option value="rajasthan">Rajasthan (HQ)</option>
                    <option value="maharashtra">Maharashtra</option>
                    <option value="karnataka">Karnataka</option>
                    <option value="delhi">Delhi NCR</option>
                    <option value="gujarat">Gujarat</option>
                    <option value="tamilnadu">Tamil Nadu</option>
                    <option value="telangana">Telangana</option>
                    <option value="uttarpradesh">Uttar Pradesh</option>
                    <option value="westbengal">West Bengal</option>
                    <option value="kerala">Kerala</option>
                  </optgroup>
                  <optgroup label="All States & Corridors">
                    <option value="andhrapradesh">Andhra Pradesh</option>
                    <option value="assam">Assam</option>
                    <option value="bihar">Bihar</option>
                    <option value="chhattisgarh">Chhattisgarh</option>
                    <option value="goa">Goa</option>
                    <option value="haryana">Haryana</option>
                    <option value="himachalpradesh">Himachal Pradesh</option>
                    <option value="madhyapradesh">Madhya Pradesh</option>
                    <option value="odisha">Odisha</option>
                    <option value="punjab">Punjab</option>
                    <option value="uttarakhand">Uttarakhand</option>
                  </optgroup>
                </select>
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5 rotate-90" />
                </div>
              </div>
            </div>

          </div>

          {/* Center Stage: Interactive Vector Map + Executive Scheme Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* SVG Map Canvas (span 7) */}
            <div className="lg:col-span-7 relative flex flex-col justify-between">
              
              {/* Map Viewport with Floating Status Overlays */}
              <div className="relative w-full max-w-[620px] aspect-[2500/2843] mx-auto select-none flex items-center justify-center p-2 rounded-2xl bg-gradient-to-b from-slate-50/60 to-transparent border border-slate-100">
                
                {/* Floating Live State Pill */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-heading leading-tight">
                      {isAllIndia ? "Sovereign Radar" : "Active Corridor"}
                    </span>
                    <span className="text-xs font-extrabold text-secondary font-heading leading-tight">
                      {isAllIndia ? "🇮🇳 All Central Schemes" : currentStateData.name}
                    </span>
                  </div>
                </div>

                {/* Floating Capital Type Pill */}
                <div className="absolute top-3 right-3 z-10 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 text-[11px] font-bold text-slate-600 shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>{isAllIndia ? "Pan-India Allocation" : currentStateData.capitalType}</span>
                </div>

                <svg
                  viewBox={INDIA_SVG_VIEWBOX}
                  className="w-full h-full drop-shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="surface1">
                    {INDIA_STATE_PATHS.map((st) => {
                      const isStateActive = !isAllIndia && activeId === st.id;
                      const isHovered = hoveredId === st.id;

                      let fillColor = "#E2E8F0"; // Crisp visible slate
                      if (isAllIndia) {
                        fillColor = "#0493B1"; // Logo Cyan across all states
                      } else if (isStateActive) {
                        fillColor = "#0493B1"; // Active State Logo Cyan
                      } else if (isHovered) {
                        fillColor = "#67D5EB"; // Soft teal hover
                      }

                      return (
                        <path
                          key={st.idx}
                          d={st.d}
                          fill={fillColor}
                          stroke="#FFFFFF"
                          strokeWidth={isStateActive ? "4" : (isAllIndia ? "3" : "2.5")}
                          strokeLinejoin="round"
                          className="cursor-pointer transition-colors duration-200"
                          style={{
                            filter: isStateActive 
                              ? "drop-shadow(0 8px 24px rgba(4, 147, 177, 0.45))" 
                              : undefined
                          }}
                          onClick={() => {
                            setHoveredId(null);
                            handleSelectState(st.id);
                          }}
                          onMouseEnter={() => setHoveredId(st.id)}
                          onMouseLeave={() => setHoveredId(null)}
                        >
                          <title>{`${st.name} — Click to inspect schemes & incubators`}</title>
                        </path>
                      );
                    })}
                  </g>

                  {/* Pulsing Innovation Beacons */}
                  <g id="hub-beacons" className="pointer-events-none">
                    {INNOVATION_HUBS.map((hub) => {
                      const isHubActive = !isAllIndia && activeId === hub.id;
                      return (
                        <g key={hub.id}>
                          {/* Outer Pulsing Ping Ring */}
                          <circle
                            cx={hub.cx}
                            cy={hub.cy}
                            r={hub.isHQ ? "46" : "32"}
                            fill={isHubActive ? "#0493B1" : (hub.isHQ ? "#0493B1" : "#0E173C")}
                            opacity="0.3"
                            className="animate-ping"
                            style={{ transformOrigin: `${hub.cx}px ${hub.cy}px` }}
                          />
                          {/* Solid White Halo */}
                          <circle
                            cx={hub.cx}
                            cy={hub.cy}
                            r={hub.isHQ ? "26" : "18"}
                            fill="#FFFFFF"
                            className="drop-shadow-md"
                          />
                          {/* Inner Core Dot */}
                          <circle
                            cx={hub.cx}
                            cy={hub.cy}
                            r={hub.isHQ ? "18" : "11"}
                            fill={isHubActive ? "#0493B1" : (hub.isHQ ? "#0493B1" : (isAllIndia ? "#0493B1" : "#0E173C"))}
                          />
                          {/* Hub Label Badge */}
                          <g transform={`translate(${hub.cx + (hub.cx > 1500 ? -200 : 28)}, ${hub.cy + 10})`}>
                            <rect
                              x="-6"
                              y="-22"
                              width={hub.isHQ ? "165" : "135"}
                              height="32"
                              rx="8"
                              fill={hub.isHQ ? "#0493B1" : (isHubActive ? "#0E173C" : "rgba(255,255,255,0.95)")}
                              stroke={hub.isHQ ? "#0493B1" : (isHubActive ? "#0493B1" : "rgba(203,213,225,0.9)")}
                              strokeWidth="2"
                              className="drop-shadow-sm"
                            />
                            <text
                              x={hub.isHQ ? "76" : "61"}
                              y="-1"
                              textAnchor="middle"
                              fill={hub.isHQ || isHubActive ? "#FFFFFF" : "#0E173C"}
                              fontSize="17"
                              fontWeight="800"
                              fontFamily="system-ui, -apple-system, sans-serif"
                            >
                              {hub.label}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              {/* Quick State Pills Ribbon (Under Map) */}
              <div className="mt-5 pt-4 border-t border-slate-200/80 w-full">
                <div className="flex items-center justify-between gap-2 mb-2 px-1">
                  <span className="text-[11px] font-bold text-slate-500 font-heading uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-primary" />
                    <span>Focus Startup Corridors</span>
                  </span>
                  <span className="text-[11px] text-slate-400 hidden sm:inline font-medium">
                    Click corridor to inspect schemes
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-start gap-1.5 text-xs font-semibold">
                  {[
                    { id: "all-india", label: "🇮🇳 All Central" },
                    { id: "rajasthan", label: "Rajasthan (HQ)" },
                    { id: "maharashtra", label: "Maharashtra" },
                    { id: "karnataka", label: "Karnataka" },
                    { id: "gujarat", label: "Gujarat" },
                    { id: "delhi", label: "Delhi NCR" },
                    { id: "tamilnadu", label: "Tamil Nadu" },
                    { id: "telangana", label: "Telangana" },
                    { id: "uttarpradesh", label: "Uttar Pradesh" },
                    { id: "westbengal", label: "West Bengal" },
                    { id: "kerala", label: "Kerala" },
                  ].map((s) => {
                    const isSelected = activeId === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => {
                          setHoveredId(null);
                          handleSelectState(s.id);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-primary text-white shadow-sm shadow-primary/30 ring-2 ring-primary/20 scale-[1.02]"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-secondary border border-transparent"
                        }`}
                      >
                        {s.id === "rajasthan" && <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Executive Scheme Dossier (span 5) */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              
              <AnimatePresence mode="wait">
                {isAllIndia ? (
                  /* ========================================================= */
                  /* VIEW A: PAN-INDIA CENTRAL SCHEMES DOSSIER                  */
                  /* ========================================================= */
                  <motion.div
                    key="central-schemes-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border-2 border-primary/25 rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-900/5 relative flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                        <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider font-heading">
                          <Landmark className="w-4 h-4 text-primary" />
                          <span>Central Sovereign Allocation</span>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Pan-India Eligibility
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-secondary font-heading leading-tight mb-2">
                        Pan-India Central Schemes
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mb-5 font-body leading-relaxed">
                        Sovereign non-dilutive seed capital, bank credit guarantees, and statutory tax holidays available to all registered Indian startups regardless of geography.
                      </p>

                      {/* 3 Executive Metric Highlights */}
                      <div className="grid grid-cols-3 gap-2 mb-5">
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Max Seed Grant</span>
                          <span className="text-sm font-extrabold text-primary font-heading">Up to ₹20L</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Credit Guarantee</span>
                          <span className="text-sm font-extrabold text-secondary font-heading">₹5 Crores</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Tax Exemption</span>
                          <span className="text-sm font-extrabold text-emerald-600 font-heading">100% (3 Yrs)</span>
                        </div>
                      </div>

                      {/* Schemes List with custom scrollbar */}
                      <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                        {CENTRAL_GOVT_SCHEMES.map((scheme) => (
                          <div
                            key={scheme.id}
                            className="p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-primary/40 hover:bg-blue-50/30 transition-all text-left group"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-bold text-xs sm:text-sm font-heading text-secondary group-hover:text-primary transition-colors leading-snug">
                                {scheme.name}
                              </span>
                              <span className="text-[10px] font-extrabold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md shrink-0">
                                {scheme.grantCeiling}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 font-body mt-1.5 leading-relaxed">
                              {scheme.subsidyBenefit}
                            </p>
                            <div className="text-[10px] text-slate-400 mt-2 font-semibold flex items-center justify-between">
                              <span>Ministry: {scheme.ministry}</span>
                              <span className="text-slate-500 font-bold">{scheme.category}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button with Logo Gradient */}
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <button
                        onClick={handleApply}
                        className="w-full py-3.5 px-6 text-sm font-bold text-white rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                        style={{
                          background: "linear-gradient(90deg, rgba(4, 147, 177, 1) 0%, rgba(14, 23, 60, 1) 100%)"
                        }}
                      >
                        <span>Claim Central Scheme DPR & Seed Grant</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <div className="flex items-center justify-center gap-4 mt-2.5 text-[11px] text-slate-400 font-semibold">
                        <span>✓ 100% Non-Dilutive</span>
                        <span>•</span>
                        <span>✓ Bank-Grade DPR</span>
                        <span>•</span>
                        <span>✓ Free Screening</span>
                      </div>
                    </div>
                  </motion.div>

                ) : (

                  /* ========================================================= */
                  /* VIEW B: STATE-SPECIFIC CORRIDOR SCHEMES & INCUBATORS       */
                  /* ========================================================= */
                  <motion.div
                    key={`state-panel-${currentStateData.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border-2 border-primary/25 rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-900/5 relative flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                        <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider font-heading">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>State Innovation Corridor</span>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                          {currentStateData.maxGrant}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-secondary font-heading leading-tight mb-1">
                        {currentStateData.name} State Schemes
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 mb-5 font-body leading-relaxed">
                        {currentStateData.capitalType} with dedicated regional incubation support.
                      </p>

                      {/* 3 Executive Metric Highlights */}
                      <div className="grid grid-cols-3 gap-2 mb-5">
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Max Capital</span>
                          <span className="text-xs sm:text-sm font-extrabold text-primary font-heading leading-tight block mt-0.5">
                            {currentStateData.maxGrant.split(" ")[2] ? `Up to ${currentStateData.maxGrant.split(" ")[2]}` : "Seed Grant"}
                          </span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Partner TBIs</span>
                          <span className="text-xs sm:text-sm font-extrabold text-secondary font-heading leading-tight block mt-0.5">
                            {currentStateData.incubators.length} Hubs
                          </span>
                        </div>
                        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Capital Type</span>
                          <span className="text-xs sm:text-sm font-extrabold text-emerald-600 font-heading leading-tight block mt-0.5 truncate">
                            Non-Dilutive
                          </span>
                        </div>
                      </div>

                      {/* Details Structured Cards */}
                      <div className="space-y-3 bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-xs font-body">
                        <div>
                          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">
                            Flagship State Policy:
                          </span>
                          <span className="font-extrabold text-secondary text-sm block">
                            {currentStateData.scheme}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-slate-200/70">
                          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1">
                            MSME Interest Subsidy & Exemptions:
                          </span>
                          <span className="font-semibold text-slate-700 block leading-relaxed">
                            {currentStateData.subsidy}
                          </span>
                        </div>

                        <div className="pt-2 border-t border-slate-200/70">
                          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px] block mb-1.5">
                            Verified Incubation Network:
                          </span>
                          <ul className="space-y-1.5">
                            {currentStateData.incubators.map((inc, iIdx) => (
                              <li key={iIdx} className="flex items-center gap-2 text-slate-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span className="font-medium">{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {currentStateData.focusSector && (
                          <div className="pt-2.5 border-t border-slate-200/70 flex items-center gap-1.5 text-xs text-slate-600">
                            <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span>Priority Clusters: <strong className="text-secondary font-bold">{currentStateData.focusSector}</strong></span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* CTA Button with Logo Gradient */}
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <button
                        onClick={handleApply}
                        className="w-full py-3.5 px-6 text-sm font-bold text-white rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                        style={{
                          background: "linear-gradient(90deg, rgba(4, 147, 177, 1) 0%, rgba(14, 23, 60, 1) 100%)"
                        }}
                      >
                        <span>Apply for {currentStateData.name} Incubation & Grant</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <div className="flex items-center justify-center gap-4 mt-2.5 text-[11px] text-slate-400 font-semibold">
                        <span>✓ 100% Non-Dilutive</span>
                        <span>•</span>
                        <span>✓ State DPR Draft</span>
                        <span>•</span>
                        <span>✓ ISMC Defense</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
