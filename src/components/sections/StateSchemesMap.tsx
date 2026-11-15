"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Coins, 
  Building2, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Download, 
  ShieldCheck,
  Globe2,
  Compass
} from "lucide-react";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import Link from "next/link";

export interface StateSchemeData {
  id: string;
  name: string;
  policyTitle: string;
  nodalAgency: string;
  maxGrant: string;
  subsidyRate: string;
  incentives: string[];
  incubators: string[];
  headquartersNote: string;
  svgPathId?: string;
}

const STATE_SCHEMES: Record<string, StateSchemeData> = {
  rajasthan: {
    id: "rajasthan",
    name: "Rajasthan",
    policyTitle: "iStart Rajasthan & Mukhyamantri Laghu Udyog Protsahan Yojana (MLUPY)",
    nodalAgency: "Department of Information Technology & Communication (DoITC) & DIC",
    maxGrant: "Up to ₹25 Lakhs (QRate Seed) + ₹1.2 Cr Scale-up",
    subsidyRate: "8% Interest Subsidy on MSME Loans up to ₹10 Crore",
    incentives: [
      "QRate assessment-linked seed grant of ₹5 Lakhs to ₹25 Lakhs without equity",
      "8% interest subvention for manufacturing loans up to ₹25 Lakhs under MLUPY",
      "100% exemption on stamp duty & land conversion charges for recognized units",
      "75% reimbursement of patent registration fees and testing laboratory costs",
      "Zero registration fee and priority vendor empanelment on e-Bazaar procurement"
    ],
    incubators: [
      "Bhamashah Techno Hub (Jaipur - Asia's largest incubation facility)",
      "iStart Nest Centers across Udaipur, Jodhpur, Kota, Bikaner & Bharatpur",
      "MNIT Innovation & Incubation Centre (Jaipur)"
    ],
    headquartersNote: "VenturesNodes Corporate Headquarters is proudly based in Mansarovar, Jaipur."
  },
  maharashtra: {
    id: "maharashtra",
    name: "Maharashtra",
    policyTitle: "Maharashtra State Innovative Startup Policy & Package Scheme of Incentives (PSI)",
    nodalAgency: "Maharashtra State Innovation Society (MSInS)",
    maxGrant: "Up to ₹15 Lakhs Seed Grant + 100% Stamp Duty Waiver",
    subsidyRate: "Up to 5% Interest Subsidy on Term Loans",
    incentives: [
      "Grant of up to ₹15 Lakhs for women & deeptech innovators via MSInS cohorts",
      "100% stamp duty waiver for initial lease agreements and land acquisitions",
      "Reimbursement of up to ₹2 Lakhs per domestic patent and ₹10 Lakhs for international IP",
      "Electricity duty exemption for a period of 5 years from commercial operations",
      "Special allocation quotas for MSMEs in Vidarbha, Marathwada & non-metro clusters"
    ],
    incubators: [
      "SINE IIT Bombay",
      "Venture Center (NCL Pune)",
      "CIE IIIT Hyderabad / SIES Mumbai"
    ],
    headquartersNote: "Full digital and on-site liaison for founders in Mumbai, Pune, Nagpur & Nashik."
  },
  karnataka: {
    id: "karnataka",
    name: "Karnataka",
    policyTitle: "Karnataka Startup Policy 2022-2027 & Elevate 100 Scheme",
    nodalAgency: "Department of Electronics, IT, BT and S&T (KITS)",
    maxGrant: "Up to ₹50 Lakhs Idea2PoC Seed Grant",
    subsidyRate: "100% Reimbursement on State GST for 3 Years",
    incentives: [
      "Flagship ELEVATE scheme offering equity-free grants up to ₹50 Lakhs",
      "Special ₹20 Lakhs un-capped grant for rural, tier-2 (Beyond Bengaluru) startups",
      "100% patent filing reimbursement (up to ₹2 Lakhs domestic, ₹10 Lakhs international)",
      "Subsidy on marketing, international exhibition participation, and cloud credits",
      "Direct fast-track procurement access for state government smart city tenders"
    ],
    incubators: [
      "C-CAMP Bengaluru (Biotechnology & Agritech)",
      "NSRCEL IIM Bangalore",
      "Deshpande Startups (Hubballi - North Karnataka Tier-2 Hub)"
    ],
    headquartersNote: "Dedicated advisory for Bengaluru, Mysuru, Hubballi, and Mangaluru startups."
  },
  gujarat: {
    id: "gujarat",
    name: "Gujarat",
    policyTitle: "Gujarat Industrial Policy 2020 & Scheme for Assistance to Startups",
    nodalAgency: "Industries Commissionerate & i-Hub",
    maxGrant: "Up to ₹30 Lakhs Seed Support + ₹10 Lakhs Sustenance Allowance",
    subsidyRate: "Up to 7% Interest Subsidy on Capital Plant & Machinery",
    incentives: [
      "Seed support up to ₹30 Lakhs for validated prototypes and market trials",
      "Monthly sustenance allowance of ₹20,000 (₹25,000 for women founders) for 1 year",
      "7% interest subsidy on term loans for MSME capital investments up to 7 years",
      "Up to ₹1 Lakh reimbursement for prototype fabrication raw materials",
      "Capital investment subsidy up to 25% of eligible fixed capital investment"
    ],
    incubators: [
      "i-Hub (Ahmedabad Innovation Hub)",
      "CIIE.CO (IIM Ahmedabad)",
      "PDEU IIC & NID Incubation Desk"
    ],
    headquartersNote: "Extensive advisory for manufacturing and trade founders across Ahmedabad, Surat & Vadodara."
  },
  delhi: {
    id: "delhi",
    name: "Delhi NCR",
    policyTitle: "Delhi Startup Policy & Central NCR MSME Cluster Scheme",
    nodalAgency: "Delhi Startup Taskforce & DSIIDC",
    maxGrant: "Up to ₹20 Lakhs Collateral-Free Seed Capital",
    subsidyRate: "Collateral-Free Capital Facilities via Central Mandates",
    incentives: [
      "Financial assistance for prototype testing, cloud infrastructure & patent filing",
      "Empanelment with Delhi government departments for pilot vendor procurement",
      "Subsidized co-working desk allocation across state-run incubation centers",
      "Direct synergy with Startup India National Hub at DPIIT Vanijya Bhawan",
      "Fast-track processing for Section 80-IAC 3-year 100% corporate tax holiday"
    ],
    incubators: [
      "FITT IIT Delhi",
      "Technology Business Incubator (DTU Delhi)",
      "I-Venture @ ISB / AIC-IIITD"
    ],
    headquartersNote: "Rapid 1-day coordination with central ministries at Udyog Bhawan & Vanijya Bhawan."
  },
  uttarpradesh: {
    id: "uttarpradesh",
    name: "Uttar Pradesh",
    policyTitle: "UP Startup Policy 2020 & One District One Product (ODOP) Scheme",
    nodalAgency: "Department of IT & Electronics & StartInUP",
    maxGrant: "Up to ₹7.5 Lakhs Seed Fund + Monthly Sustenance",
    subsidyRate: "Up to 25% Capital Subsidy under ODOP",
    incentives: [
      "Seed funding up to ₹7.5 Lakhs via StartInUP accredited incubators",
      "Monthly sustenance allowance of ₹17,500 for eligible innovators for 1 year",
      "Free incubation access for 1 year across 50+ recognized state TBIs",
      "Up to 25% financial subsidy on project cost under ODOP for artisan & MSME units",
      "Special priority for startups in agriculture, medical health & logistics corridors"
    ],
    incubators: [
      "SIIC IIT Kanpur",
      "TBI IIT BHU Varanasi",
      "BIMTECH AIC Greater Noida"
    ],
    headquartersNote: "Bridging entrepreneurs in Lucknow, Noida, Kanpur, Varanasi & Gorakhpur."
  },
  tamilnadu: {
    id: "tamilnadu",
    name: "Tamil Nadu",
    policyTitle: "Tamil Nadu Startup and Innovation Policy (TANSIM) & TANSEED",
    nodalAgency: "StartupTN (TANSIM)",
    maxGrant: "Up to ₹15 Lakhs Equity-Free TANSEED Grant",
    subsidyRate: "Up to 5% Interest Subvention for Green Technologies",
    incentives: [
      "TANSEED 5.0 seed grant up to ₹15 Lakhs for early-stage proof of concept",
      "Special ₹25 Lakhs matching grant for women, rural, and green-energy startups",
      "Subsidized maker spaces and FabLabs across Chennai, Madurai, Coimbatore & Salem",
      "Government procurement relaxation on prior experience and EMD deposits",
      "Support for brand positioning and international export readiness"
    ],
    incubators: [
      "IITM Incubation Cell (Chennai)",
      "Forge Innovation Ventures (Coimbatore)",
      "AIC RAISE & Anna Incubator"
    ],
    headquartersNote: "Supporting manufacturing, software & SaaS founders across Tamil Nadu."
  },
  telangana: {
    id: "telangana",
    name: "Telangana",
    policyTitle: "Telangana Innovation Policy & T-Fund / WE Hub Framework",
    nodalAgency: "Telangana State Innovation Cell (TSIC) & T-Hub",
    maxGrant: "Up to ₹25 Lakhs Idea-to-PoC Assistance",
    subsidyRate: "100% Reimbursement on Patent Costs",
    incentives: [
      "Access to T-Fund co-investment grants and soft loans for prototype scale",
      "WE Hub dedicated non-dilutive seed fund for women-led enterprises",
      "100% reimbursement of stamp duty and transfer duty paid on purchase/lease of land",
      "25% concession on power tariff for certified MSME industrial clusters",
      "Free cloud infrastructure credits and testing lab access at T-Works"
    ],
    incubators: [
      "T-Hub Hyderabad (World's largest technology incubator)",
      "T-Works Prototyping Center",
      "WE Hub (India's premier state-led women incubator)"
    ],
    headquartersNote: "Active institutional liaison for Hyderabad and Tier-2 Telangana founders."
  }
};

const ALL_STATES_LIST = [
  { id: "rajasthan", name: "Rajasthan", region: "North-West" },
  { id: "maharashtra", name: "Maharashtra", region: "West" },
  { id: "karnataka", name: "Karnataka", region: "South" },
  { id: "gujarat", name: "Gujarat", region: "West" },
  { id: "delhi", name: "Delhi NCR", region: "North" },
  { id: "uttarpradesh", name: "Uttar Pradesh", region: "North" },
  { id: "tamilnadu", name: "Tamil Nadu", region: "South" },
  { id: "telangana", name: "Telangana", region: "South" }
];

export const StateSchemesMap = () => {
  const [activeStateId, setActiveStateId] = useState<string>("rajasthan");

  const activeState = STATE_SCHEMES[activeStateId] || STATE_SCHEMES.rajasthan;

  const handleConsultState = () => {
    openServiceApplyModal({
      serviceTitle: `${activeState.name} State Govt Scheme Advisory`,
      category: `${activeState.name} Schemes`
    });
  };

  return (
    <section id="state-schemes-map" className="py-20 md:py-28 bg-[#0E173C] text-white relative overflow-hidden border-t border-white/10">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-white/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs md:text-sm font-semibold mb-4 tracking-wide uppercase font-heading">
            <Globe2 className="w-3.5 h-3.5 text-white" />
            <span>Pan-India State Policy Network</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading leading-[1.15] mb-5">
            State-Specific Startup &amp; MSME Schemes Across India
          </h2>

          <p className="text-white/70 text-base md:text-lg leading-relaxed font-body">
            Beyond central government grants, each state offers dedicated non-dilutive funds, power subsidies, and stamp duty exemptions. Click any state below to view its official incentives.
          </p>
        </div>

        {/* State Quick Switcher Pills (Horizontal on Desktop / Dropdown on Mobile) */}
        <div className="mb-10">
          {/* Mobile Select */}
          <div className="block lg:hidden mb-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-white/80 font-heading mb-2">
              Select Your State:
            </label>
            <select
              value={activeStateId}
              onChange={(e) => setActiveStateId(e.target.value)}
              className="w-full bg-[#0E173C] border border-white/20 text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-white"
            >
              {ALL_STATES_LIST.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.region})</option>
              ))}
            </select>
          </div>

          {/* Desktop Filter Pills */}
          <div className="hidden lg:flex flex-wrap items-center justify-center gap-2.5">
            {ALL_STATES_LIST.map((st) => {
              const isSelected = activeStateId === st.id;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveStateId(st.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-white shadow-lg shadow-primary/30 border border-primary scale-[1.03]"
                      : "bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700"
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-primary"}`} />
                  <span>{st.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Map & State Details Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-slate-800/50 border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {/* Left Area: High-Precision Interactive SVG Map of India (span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/80 p-6 rounded-2xl border border-slate-700/60 relative">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-heading">
                  Interactive Map of India
                </span>
                <span className="text-[11px] font-semibold text-white bg-white/10 border border-white/20 px-2.5 py-0.5 rounded-md">
                  Active State: {activeState.name}
                </span>
              </div>

              {/* Styled India Map Graphic with Clickable Interactive State Zones */}
              <div className="relative w-full aspect-[4/5] max-h-[460px] mx-auto flex items-center justify-center select-none">
                
                {/* SVG Vector Map Container */}
                <svg
                  viewBox="0 0 500 580"
                  className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Subtle Background Outline of India */}
                  <path
                    d="M170 30 L220 20 L270 50 L310 90 L330 140 L370 160 L440 180 L470 210 L440 240 L380 230 L350 250 L360 300 L320 340 L310 400 L270 480 L250 540 L230 480 L200 420 L160 360 L140 300 L110 260 L120 200 L110 160 L140 120 Z"
                    fill="#0E173C"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    className="opacity-20"
                  />

                  {/* Interactive State Polygons */}
                  {/* 1. Rajasthan */}
                  <path
                    d="M110 150 L180 140 L200 180 L180 240 L120 230 L95 190 Z"
                    fill={activeStateId === "rajasthan" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "rajasthan" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80 hover:opacity-100"
                    onClick={() => setActiveStateId("rajasthan")}
                  >
                    <title>Rajasthan (Click to view policy)</title>
                  </path>
                  <text x="140" y="195" fill={activeStateId === "rajasthan" ? "#0E173C" : "#FFFFFF"} fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Rajasthan
                  </text>

                  {/* 2. Gujarat */}
                  <path
                    d="M90 220 L140 230 L150 280 L100 290 L70 250 Z"
                    fill={activeStateId === "gujarat" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "gujarat" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("gujarat")}
                  >
                    <title>Gujarat (Click to view policy)</title>
                  </path>
                  <text x="110" y="260" fill={activeStateId === "gujarat" ? "#0E173C" : "#FFFFFF"} fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Gujarat
                  </text>

                  {/* 3. Maharashtra */}
                  <path
                    d="M130 290 L210 280 L230 350 L160 370 L120 320 Z"
                    fill={activeStateId === "maharashtra" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "maharashtra" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("maharashtra")}
                  >
                    <title>Maharashtra (Click to view policy)</title>
                  </path>
                  <text x="175" y="330" fill={activeStateId === "maharashtra" ? "#0E173C" : "#FFFFFF"} fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Maharashtra
                  </text>

                  {/* 4. Karnataka */}
                  <path
                    d="M150 380 L210 380 L210 460 L160 450 Z"
                    fill={activeStateId === "karnataka" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "karnataka" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("karnataka")}
                  >
                    <title>Karnataka (Click to view policy)</title>
                  </path>
                  <text x="185" y="420" fill={activeStateId === "karnataka" ? "#0E173C" : "#FFFFFF"} fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Karnataka
                  </text>

                  {/* 5. Delhi NCR */}
                  <circle
                    cx="195"
                    cy="145"
                    r="12"
                    fill={activeStateId === "delhi" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-300 hover:scale-125"
                    onClick={() => setActiveStateId("delhi")}
                  >
                    <title>Delhi NCR (Click to view policy)</title>
                  </circle>
                  <text x="195" y="130" fill={activeStateId === "delhi" ? "#0E173C" : "#FFFFFF"} fontSize="9" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Delhi NCR
                  </text>

                  {/* 6. Uttar Pradesh */}
                  <path
                    d="M205 140 L310 145 L320 210 L220 210 Z"
                    fill={activeStateId === "uttarpradesh" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "uttarpradesh" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("uttarpradesh")}
                  >
                    <title>Uttar Pradesh (Click to view policy)</title>
                  </path>
                  <text x="260" y="180" fill={activeStateId === "uttarpradesh" ? "#0E173C" : "#FFFFFF"} fontSize="10" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Uttar Pradesh
                  </text>

                  {/* 7. Telangana */}
                  <path
                    d="M220 330 L280 330 L270 390 L220 380 Z"
                    fill={activeStateId === "telangana" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "telangana" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("telangana")}
                  >
                    <title>Telangana (Click to view policy)</title>
                  </path>
                  <text x="248" y="360" fill={activeStateId === "telangana" ? "#0E173C" : "#FFFFFF"} fontSize="9" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Telangana
                  </text>

                  {/* 8. Tamil Nadu */}
                  <path
                    d="M190 460 L250 460 L240 540 L195 520 Z"
                    fill={activeStateId === "tamilnadu" ? "#FFFFFF" : "#1E293B"}
                    stroke="#FFFFFF"
                    strokeWidth={activeStateId === "tamilnadu" ? "2.5" : "1"}
                    className="cursor-pointer transition-all duration-300 hover:fill-white/80"
                    onClick={() => setActiveStateId("tamilnadu")}
                  >
                    <title>Tamil Nadu (Click to view policy)</title>
                  </path>
                  <text x="220" y="495" fill={activeStateId === "tamilnadu" ? "#0E173C" : "#FFFFFF"} fontSize="9" fontWeight="bold" textAnchor="middle" className="pointer-events-none font-heading">
                    Tamil Nadu
                  </text>

                  {/* Jaipur HQ Indicator Beacon */}
                  <circle cx="160" cy="180" r="5" fill="#FFFFFF" className="animate-ping opacity-75" />
                  <circle cx="160" cy="180" r="3.5" fill="#FFFFFF" stroke="#0E173C" strokeWidth="1" />
                </svg>

              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between font-body">
              <span>📍 Jaipur Headquarters (HQ) Beacon</span>
              <span className="text-primary font-bold">Click any region to inspect</span>
            </div>
          </div>

          {/* Right Area: Dynamic State Scheme Dossier (span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeState.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* State Tag & Policy Headline */}
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary font-heading bg-primary/10 border border-primary/30 px-3 py-1 rounded-md">
                      {activeState.name} State Framework
                    </span>
                    <span className="text-xs text-white/80">
                      Nodal: {activeState.nodalAgency}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading leading-tight">
                    {activeState.policyTitle}
                  </h3>
                </div>

                {/* Quantum Metric Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <div className="text-[11px] font-bold text-white/70 uppercase tracking-wider font-heading mb-1">
                      Max State Seed Grant
                    </div>
                    <div className="text-lg sm:text-xl font-black text-white font-heading">
                      {activeState.maxGrant}
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <div className="text-[11px] font-bold text-white/70 uppercase tracking-wider font-heading mb-1">
                      Loan &amp; Interest Subsidy
                    </div>
                    <div className="text-lg sm:text-xl font-black text-white font-heading">
                      {activeState.subsidyRate}
                    </div>
                  </div>
                </div>

                {/* Key State Incentives Bullet List */}
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                  <div className="text-xs font-bold text-white/80 uppercase tracking-wider font-heading mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>State Policy Highlights &amp; Statutory Exemptions:</span>
                  </div>
                  <div className="space-y-2.5">
                    {activeState.incentives.map((inc, iIdx) => (
                      <div key={iIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 font-body">
                        <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nodal Incubators in this State */}
                <div className="text-xs text-white/70 space-y-1 font-body">
                  <span className="font-bold text-white uppercase tracking-wider font-heading">
                    Partner State Incubators:
                  </span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeState.incubators.map((incb, ibIdx) => (
                      <span key={ibIdx} className="bg-white/10 text-white border border-white/20 px-2.5 py-1 rounded-md text-xs">
                        🏛️ {incb}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Location Note */}
                <div className="text-xs text-white/80 bg-white/5 border border-white/10 p-3 rounded-xl flex items-center gap-2 font-body">
                  <Compass className="w-4 h-4 text-white shrink-0" />
                  <span>{activeState.headquartersNote}</span>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Bottom Actions */}
            <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleConsultState}
                className="py-3.5 px-6 text-xs sm:text-sm font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer rounded-xl bg-white text-[#0E173C] hover:bg-white/90"
              >
                <span>Apply for {activeState.name} Schemes</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/eligibility"
                className="bg-white/10 hover:bg-white/15 text-white border border-white/20 py-3.5 px-5 rounded-xl text-xs sm:text-sm font-semibold text-center transition"
              >
                Check 28-State Eligibility
              </Link>
            </div>

          </div>

        </div>

        {/* Pan-India Footprint Guarantee */}
        <div className="mt-12 text-center text-xs text-slate-400 max-w-3xl mx-auto flex items-center justify-center gap-2 font-body">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span>
            Don't see your state listed? VenturesNodes provides comprehensive advisory across all 28 Indian States &amp; 8 Union Territories pursuant to state industrial and startup policies.
          </span>
        </div>

      </div>
    </section>
  );
};

