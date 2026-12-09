"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  PhoneCall, 
  Landmark, 
  TrendingUp,
  FileText,
  Search,
  X,
  RotateCcw,
  Building2,
  MapPin,
  Rocket,
  Briefcase,
  Filter
} from "lucide-react";
import Link from "next/link";
import { IndiaStateMap } from "@/components/sections/IndiaStateMap";

interface ServiceItem {
  title: string;
  slug?: string;
  subtitle?: string;
  pricing?: string;
  description: string;
  icon?: string;
  category: string;
  benefits?: any[];
  industries?: string[];
  states?: string[];
  stages?: string[];
  startupTypes?: string[];
}

interface ServicesProps {
  initialCategory?: string;
  data?: Array<{
    title: string;
    description?: string;
    subtitle?: string;
    pricing?: string;
    icon?: string;
    slug?: { current: string } | string;
    category?: string;
    benefits?: any[];
    industries?: string[];
    states?: string[];
    stages?: string[];
    startupTypes?: string[];
  }> | null;
  categories?: Array<{
    id?: string;
    slug?: string;
    name?: string;
    title?: string;
    icon?: any;
    subtitle?: string;
    description?: string;
    display_order?: number;
    is_active?: number;
  }> | null;
  pageContent?: any;
}

export const INDUSTRY_OPTIONS = [
  { value: "all", label: "All Industries" },
  { value: "agri", label: "Agriculture & AgriTech" },
  { value: "manufacturing", label: "Manufacturing & Industrial" },
  { value: "tech", label: "Technology, SaaS & AI" },
  { value: "health", label: "Healthcare & BioTech" },
  { value: "retail", label: "Retail, D2C & Commerce" },
  { value: "textiles", label: "Textiles & Apparel" },
  { value: "energy", label: "Clean Energy, EV & Climate" },
  { value: "services", label: "Professional Services & Trading" }
];

export const STATE_OPTIONS = [
  { value: "all", label: "All India (Central Schemes)" },
  { value: "rajasthan", label: "Rajasthan (iStart & RKVY)" },
  { value: "maharashtra", label: "Maharashtra (MSInS)" },
  { value: "gujarat", label: "Gujarat (Vibrant Scheme)" },
  { value: "karnataka", label: "Karnataka (Elevate 100)" },
  { value: "delhi", label: "Delhi NCR" },
  { value: "tamil_nadu", label: "Tamil Nadu (TANSEED)" },
  { value: "uttar_pradesh", label: "Uttar Pradesh (STARTINUP)" },
  { value: "telangana", label: "Telangana (T-Hub / WE-Hub)" },
  { value: "other", label: "Other States & UTs" }
];

export const STAGE_OPTIONS = [
  { value: "all", label: "All Startup Stages" },
  { value: "ideation", label: "Ideation & Proof of Concept (PoC)" },
  { value: "early", label: "Early Stage & Prototype (Seed)" },
  { value: "growth", label: "Growth & Commercial Scaling" },
  { value: "enterprise", label: "Established MSME & Enterprise" }
];

export const STARTUP_TYPE_OPTIONS = [
  { value: "all", label: "All Startup & Entity Types" },
  { value: "dpiit", label: "DPIIT Recognized Startup" },
  { value: "msme", label: "MSME / Udyam Enterprise" },
  { value: "pvt_ltd", label: "Private Limited Company" },
  { value: "llp", label: "LLP / Partnership Firm" },
  { value: "proprietor", label: "Sole Proprietor / OPC" },
  { value: "ngo", label: "Section 8 / NGO / Trust" }
];

export const Services = ({ data, categories: customCategories, pageContent, initialCategory = "all" }: ServicesProps) => {
  const defaultServices: ServiceItem[] = [
    // Flagship Central Grant Schemes
    {
      title: "Startup India Seed Fund Scheme (SISFS)",
      slug: "seed-fund",
      subtitle: "Upto ₹50 Lakh Grant & Debt",
      pricing: "Upto ₹50 Lakhs",
      description: "Early-stage financial support for prototype development, proof-of-concept testing, and market entry via accredited incubators.",
      icon: "PiggyBank",
      category: "schemes",
      industries: ["all", "tech", "agri", "manufacturing", "health", "retail", "energy"],
      states: ["all"],
      stages: ["ideation", "early"],
      startupTypes: ["dpiit", "pvt_ltd", "llp"]
    },
    {
      title: "RKVY RAFTAAR Agri-Grants",
      slug: "rkvy-raftaar",
      subtitle: "Upto ₹25 - ₹50 Lakhs Grant",
      pricing: "Upto ₹50 Lakhs",
      description: "Direct Ministry of Agriculture grant-in-aid for innovation in food processing, cold-chain, smart farming, and precision agri-tech.",
      icon: "Tractor",
      category: "schemes",
      industries: ["agri"],
      states: ["all", "rajasthan", "maharashtra", "gujarat", "uttar_pradesh"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["all", "dpiit", "msme", "pvt_ltd"]
    },
    {
      title: "Agri-Preneur Incubation Cohort",
      slug: "agri-preneur-cohort",
      subtitle: "Upto ₹20 Lakh Seed Funding",
      pricing: "Upto ₹20 Lakhs",
      description: "Hands-on DPR preparation, business mentoring, and equity-free incubation grant access for agri-business entrepreneurs.",
      icon: "Sprout",
      category: "schemes",
      industries: ["agri"],
      states: ["all", "rajasthan", "gujarat", "maharashtra"],
      stages: ["ideation", "early"],
      startupTypes: ["all", "proprietor", "pvt_ltd", "llp"]
    },
    {
      title: "PMEGP 35% Credit Linked Subsidy",
      slug: "pmegp-scheme",
      subtitle: "Upto 35% Capital Subsidy",
      pricing: "Up to ₹50 Lakh Project",
      description: "Prime Minister's Employment Generation Programme collateral-free loan with 15% to 35% government back-ended subsidy.",
      icon: "Briefcase",
      category: "schemes",
      industries: ["all", "manufacturing", "services", "retail", "textiles", "agri"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["all", "proprietor", "msme", "llp", "pvt_ltd"]
    },
    {
      title: "CGTMSE Collateral-Free Credit",
      slug: "cgtmse-scheme",
      subtitle: "Up to ₹5 Cr Bank Guarantee",
      pricing: "Up to ₹5 Cr Limit",
      description: "Institutional debt sanction facilitation with 85% sovereign risk clearance for micro and small manufacturing and services units.",
      icon: "ShieldCheck",
      category: "schemes",
      industries: ["all", "manufacturing", "services", "retail", "tech"],
      states: ["all"],
      stages: ["early", "growth", "enterprise"],
      startupTypes: ["msme", "pvt_ltd", "llp", "proprietor"]
    },
    {
      title: "MeitY SAMRIDH Accelerator Grant",
      slug: "samridh-scheme",
      subtitle: "Up to ₹40 Lakhs Matching Grant",
      pricing: "Up to ₹40 Lakhs",
      description: "Government matched capital program for high-growth software, AI, and hardware startups with verified customer traction.",
      icon: "Rocket",
      category: "schemes",
      industries: ["tech"],
      states: ["all", "karnataka", "delhi", "maharashtra", "telangana"],
      stages: ["early", "growth"],
      startupTypes: ["dpiit", "pvt_ltd"]
    },
    {
      title: "PMMY Mudra Institutional Loan",
      slug: "pmmy-scheme",
      subtitle: "Up to ₹10 Lakhs Collateral-Free",
      pricing: "Shishu, Kishore & Tarun",
      description: "Structured bank credit facilitation for small manufacturing shops, service vendors, and micro retail trading entities.",
      icon: "Landmark",
      category: "schemes",
      industries: ["all", "services", "retail", "manufacturing"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["proprietor", "msme", "llp"]
    },
    {
      title: "Textile Modernization Grant (ATUFS)",
      slug: "textile-grants",
      subtitle: "10% - 15% Capital Investment Subsidy",
      pricing: "Ministry of Textiles Subsidy",
      description: "Capital investment subsidies and technological upgradation assistance for spinning, weaving, and garment manufacturing units.",
      icon: "Scissors",
      category: "schemes",
      industries: ["textiles", "manufacturing"],
      states: ["all", "gujarat", "maharashtra", "rajasthan", "tamil_nadu"],
      stages: ["growth", "enterprise"],
      startupTypes: ["msme", "pvt_ltd"]
    },

    // State-Specific Pioneer Grants
    {
      title: "iStart Rajasthan Startup Grant",
      slug: "istart-rajasthan",
      subtitle: "Upto ₹25 Lakhs Sustenance & Scale",
      pricing: "Govt of Rajasthan Fund",
      description: "Direct equity-free seed grant, monthly sustenance allowance, and incubation infrastructure for Rajasthan-registered startups.",
      icon: "Award",
      category: "schemes",
      industries: ["all", "tech", "agri", "manufacturing", "services", "energy"],
      states: ["rajasthan"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["dpiit", "pvt_ltd", "llp"]
    },
    {
      title: "Maharashtra MSInS Innovation Grant",
      slug: "maharashtra-msins",
      subtitle: "Upto ₹15 Lakhs Seed Grant",
      pricing: "Maharashtra State Innovation",
      description: "Maharashtra State Innovation Society (MSInS) proof-of-concept funding and intellectual property reimbursement support.",
      icon: "Award",
      category: "schemes",
      industries: ["all", "tech", "manufacturing", "health", "energy"],
      states: ["maharashtra"],
      stages: ["ideation", "early"],
      startupTypes: ["dpiit", "pvt_ltd"]
    },
    {
      title: "Gujarat Startup Assistance Scheme",
      slug: "gujarat-startup-scheme",
      subtitle: "Upto ₹30 Lakhs Seed & Sustenance",
      pricing: "Govt of Gujarat Subsidy",
      description: "Seed funding, product development support, and patent assistance under the Gujarat Industrial Policy for regional founders.",
      icon: "Award",
      category: "schemes",
      industries: ["all", "manufacturing", "tech", "textiles", "health"],
      states: ["gujarat"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["dpiit", "pvt_ltd", "msme"]
    },
    {
      title: "Karnataka Elevate 100 Scheme",
      slug: "karnataka-elevate-100",
      subtitle: "Upto ₹50 Lakhs Grant-in-Aid",
      pricing: "Karnataka Innovation Dept",
      description: "Prestigious non-dilutive grant-in-aid, tier-1 incubator placement, and government pilot opportunities for Karnataka tech startups.",
      icon: "Rocket",
      category: "schemes",
      industries: ["tech", "health", "energy"],
      states: ["karnataka"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["dpiit", "pvt_ltd"]
    },
    {
      title: "Tamil Nadu TANSEED Grant",
      slug: "tamil-nadu-tanseed",
      subtitle: "₹10 - ₹15 Lakhs Innovation Fund",
      pricing: "StartupTN Official Fund",
      description: "Early-stage innovation grant by StartupTN targeting scalable, technology-driven ventures headquartered in Tamil Nadu.",
      icon: "Award",
      category: "schemes",
      industries: ["all", "tech", "manufacturing", "agri"],
      states: ["tamil_nadu"],
      stages: ["ideation", "early"],
      startupTypes: ["dpiit", "pvt_ltd"]
    },
    {
      title: "START IN UP Capital Support",
      slug: "up-startinup",
      subtitle: "₹5 Lakhs Sustenance + ₹7.5L Seed",
      pricing: "Uttar Pradesh Startup Policy",
      description: "Direct monthly sustenance assistance, prototype grant, and free incubation access for ventures recognized under Startup Uttar Pradesh.",
      icon: "Award",
      category: "schemes",
      industries: ["all", "agri", "tech", "manufacturing"],
      states: ["uttar_pradesh"],
      stages: ["ideation", "early"],
      startupTypes: ["dpiit", "pvt_ltd"]
    },

    // Corporate Incorporation & Legal Registrations
    {
      title: "Private Limited Company Incorporation",
      slug: "register-private-limited",
      subtitle: "Most Preferred for Funding & DPIIT",
      pricing: "Complete SPICe+ Filing",
      description: "End-to-end MCA incorporation including DIN, digital signatures, PAN, TAN, standard MOA/AOA, and corporate bank account.",
      icon: "Building",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["pvt_ltd", "dpiit"]
    },
    {
      title: "DPIIT Startup India Recognition",
      slug: "dpiit-registration",
      subtitle: "3-Year Tax Holiday & Angel Tax Waiver",
      pricing: "DPIIT Certificate",
      description: "Official government recognition under Startup India for Section 80-IAC tax holidays, patent rebates, and government tender exemptions.",
      icon: "Award",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["ideation", "early"],
      startupTypes: ["dpiit", "pvt_ltd", "llp"]
    },
    {
      title: "Register LLP in 15 Days",
      slug: "register-llp",
      subtitle: "Limited Liability & Tax Efficiency",
      pricing: "End-to-End Filing",
      description: "Fast-track Limited Liability Partnership incorporation with comprehensive partnership deed drafting and MCA registration.",
      icon: "Users",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["ideation", "early"],
      startupTypes: ["llp"]
    },
    {
      title: "Start One Person Company (OPC)",
      slug: "start-one-person-company",
      subtitle: "Single Founder Corporate Entity",
      pricing: "7-10 Days Processing",
      description: "Form an OPC with complete limited liability protection for solo entrepreneurs without requiring multiple directors.",
      icon: "User",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["ideation"],
      startupTypes: ["proprietor", "pvt_ltd"]
    },
    {
      title: "Section 8 Non-Profit Company",
      slug: "section-8-company",
      subtitle: "NGO & CSR Funding Vehicle",
      pricing: "Central License Filing",
      description: "Register an NGO, foundation, or non-profit entity with corporate governance structure to qualify for CSR funding and grants.",
      icon: "Heart",
      category: "legal",
      industries: ["all", "health", "services"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["ngo"]
    },
    {
      title: "12A & 80G Tax Exemption Certificates",
      slug: "12a-80g-registration",
      subtitle: "50% Tax Deduction for Donors",
      pricing: "Income Tax Portal Filing",
      description: "Essential registrations for NGOs and Section 8 entities enabling tax exemptions on earnings and donor tax write-offs.",
      icon: "FileText",
      category: "legal",
      industries: ["all", "services"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["ngo"]
    },
    {
      title: "ZED Certification for MSMEs",
      slug: "enhance-credibility-zed",
      subtitle: "Up to 80% Ministry Subsidy",
      pricing: "Bronze, Silver & Gold",
      description: "Zero Defect Zero Effect certification to unlock bank loan interest subsidies, export concessions, and government procurement preferences.",
      icon: "Award",
      category: "legal",
      industries: ["manufacturing", "textiles", "energy"],
      states: ["all"],
      stages: ["growth", "enterprise"],
      startupTypes: ["msme", "pvt_ltd"]
    },
    {
      title: "ISO 9001:2015 Quality Certification",
      slug: "iso-certification",
      subtitle: "Global Quality Benchmarks",
      pricing: "ISO Audit & Certificate",
      description: "Achieve globally recognized quality management system compliance required for enterprise procurement and international exports.",
      icon: "Globe",
      category: "legal",
      industries: ["all", "manufacturing", "tech", "textiles"],
      states: ["all"],
      stages: ["growth", "enterprise"],
      startupTypes: ["msme", "pvt_ltd"]
    },
    {
      title: "GST Registration & Advisory",
      slug: "gst-registered",
      subtitle: "Statutory Tax Compliance",
      pricing: "3-5 Business Days",
      description: "Seamless Goods and Services Tax (GST) registration, state jurisdictional clearance, and input tax credit planning.",
      icon: "Receipt",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["all"],
      startupTypes: ["all"]
    },
    {
      title: "Trademark & IP Registration",
      slug: "trademark-registration",
      subtitle: "Brand Name & Logo Protection",
      pricing: "50% Rebate for Startups",
      description: "Filing and fast-track defense for trademarks, design patents, and copyright under the official intellectual property registry.",
      icon: "Shield",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["all"],
      startupTypes: ["all"]
    },
    {
      title: "Bank-Grade DPR & Financial Modeling",
      slug: "business-plan",
      subtitle: "Bank Sanction & Committee Ready",
      pricing: "Detailed Financial Projection",
      description: "10-year projected financials, DSCR debt metrics, sensitivity charts, and project cost breakups calibrated for institutional approval.",
      icon: "PieChart",
      category: "legal",
      industries: ["all"],
      states: ["all"],
      stages: ["ideation", "early", "growth"],
      startupTypes: ["all"]
    },

    // Technology, AI & Full-Stack Solutions
    {
      title: "Custom Enterprise Web Platforms",
      slug: "web-development",
      subtitle: "Next.js, Node & Cloud Native",
      pricing: "High-Performance Architecture",
      description: "Scalable web portals, high-security transaction platforms, and custom digital backends engineered for commercial throughput.",
      icon: "Code",
      category: "it",
      industries: ["all", "tech", "retail", "health", "services"],
      states: ["all"],
      stages: ["ideation", "early", "growth", "enterprise"],
      startupTypes: ["all"]
    },
    {
      title: "Mobile App Engineering (iOS & Android)",
      slug: "mobile-app-development",
      subtitle: "React Native & Native Flutter",
      pricing: "App Store & Play Store Launch",
      description: "Smooth cross-platform mobile apps with offline capability, secure payment gateways, and real-time backend synchronization.",
      icon: "Smartphone",
      category: "it",
      industries: ["all", "tech", "retail", "health"],
      states: ["all"],
      stages: ["early", "growth"],
      startupTypes: ["all"]
    },
    {
      title: "Rapid MVP Development for Founders",
      slug: "mvp-development",
      subtitle: "Live in Market within 4-6 Weeks",
      pricing: "Investor Validated MVP",
      description: "Fast-track engineering to build and validate your core product hypothesis with actual users before pitching institutional angels.",
      icon: "Rocket",
      category: "it",
      industries: ["tech", "retail", "health", "agri"],
      states: ["all"],
      stages: ["ideation", "early"],
      startupTypes: ["all", "dpiit", "pvt_ltd"]
    },
    {
      title: "Custom Domain AI Chatbots & RAG",
      slug: "custom-ai-chatbots",
      subtitle: "Enterprise RAG & Proprietary LLMs",
      pricing: "Trained on Company Knowledge",
      description: "Autonomous customer assistance bots and internal enterprise intelligence engines trained on your private organizational documents.",
      icon: "Bot",
      category: "ai",
      industries: ["all", "tech", "services", "retail", "manufacturing"],
      states: ["all"],
      stages: ["early", "growth", "enterprise"],
      startupTypes: ["all"]
    },
    {
      title: "Autonomous AI Voice Calling Agents",
      slug: "custom-ai-voice-agents",
      subtitle: "Multilingual Telephony Bots",
      pricing: "Automated Inbound & Outbound",
      description: "Human-like conversational AI telephony agents for automated sales lead qualification, payment reminders, and customer support.",
      icon: "Mic",
      category: "ai",
      industries: ["services", "retail", "tech", "health"],
      states: ["all"],
      stages: ["early", "growth", "enterprise"],
      startupTypes: ["all"]
    },
    {
      title: "AI Workflow & Robotic Process Automation",
      slug: "ai-workflow-automation",
      subtitle: "Zero Routine Manual Workflows",
      pricing: "Custom RPA Pipelines",
      description: "Automate complex invoice matching, CRM lead syncing, vendor verification, and reporting tasks with end-to-end intelligent automation.",
      icon: "Cpu",
      category: "ai",
      industries: ["all", "manufacturing", "services", "retail"],
      states: ["all"],
      stages: ["early", "growth", "enterprise"],
      startupTypes: ["all"]
    },
    {
      title: "Cloud DevOps & Kubernetes Infrastructure",
      slug: "cloud-infrastructure",
      subtitle: "AWS, Azure & Google Cloud",
      pricing: "99.99% Uptime SLA",
      description: "Resilient auto-scaling server architecture, CI/CD automated deployment pipelines, and SOC2 bank-grade security configurations.",
      icon: "Cloud",
      category: "it",
      industries: ["tech", "services", "retail"],
      states: ["all"],
      stages: ["growth", "enterprise"],
      startupTypes: ["pvt_ltd", "msme"]
    },
    {
      title: "High-ROAS Performance Growth Engineering",
      slug: "performance-marketing",
      subtitle: "Meta, Google & LinkedIn Ads",
      pricing: "Conversion Rate Optimization",
      description: "Data-driven customer acquisition campaigns, ad creative testing, and multi-channel retargeting designed for measurable ROI.",
      icon: "Target",
      category: "marketing",
      industries: ["all", "retail", "services", "tech"],
      states: ["all"],
      stages: ["early", "growth", "enterprise"],
      startupTypes: ["all"]
    }
  ];

  const displayServices: ServiceItem[] = useMemo(() => {
    if (data && data.length > 0) {
      return data.map((item: any) => ({
        title: item.title,
        description: item.description || "Expert business growth strategy and registration services.",
        subtitle: item.subtitle || item.pricing || "DPIIT Verified Scheme",
        pricing: item.pricing || item.subtitle || "Govt Approved",
        icon: item.icon || "Award",
        slug: typeof item.slug === "object" ? item.slug?.current : item.slug,
        category: item.category || "schemes",
        benefits: item.benefits || [],
        industries: item.industries || ["all"],
        states: item.states || ["all"],
        stages: item.stages || ["all"],
        startupTypes: item.startupTypes || ["all"]
      }));
    }
    return defaultServices;
  }, [data]);

  // Dynamic filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "all");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedStage, setSelectedStage] = useState("all");
  const [selectedStartupType, setSelectedStartupType] = useState("all");

  // Comprehensive multi-facet filtering logic
  const filteredServices = useMemo(() => {
    return displayServices.filter((service) => {
      // 0. Category Filter (e.g. schemes, ai, it, marketing, legal)
      if (selectedCategory && selectedCategory !== "all") {
        if (service.category && service.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
      }

      // 1. Search Query (Title, Description, Subtitle, Pricing, Category)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery = 
          service.title.toLowerCase().includes(q) ||
          (service.description && service.description.toLowerCase().includes(q)) ||
          (service.subtitle && service.subtitle.toLowerCase().includes(q)) ||
          (service.pricing && service.pricing.toLowerCase().includes(q)) ||
          (service.category && service.category.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      // 2. Industry Sector Filter
      if (selectedIndustry !== "all") {
        const itemInds = service.industries || ["all"];
        const matchesInd = itemInds.includes("all") || itemInds.includes(selectedIndustry);
        if (!matchesInd) return false;
      }

      // 3. State / Jurisdiction Filter
      if (selectedState !== "all") {
        const itemStates = service.states || ["all"];
        const matchesState = itemStates.includes("all") || itemStates.includes(selectedState);
        if (!matchesState) return false;
      }

      // 4. Startup Stage Filter
      if (selectedStage !== "all") {
        const itemStages = service.stages || ["all"];
        const matchesStage = itemStages.includes("all") || itemStages.includes(selectedStage);
        if (!matchesStage) return false;
      }

      // 5. Startup / Entity Type Filter
      if (selectedStartupType !== "all") {
        const itemTypes = service.startupTypes || ["all"];
        const matchesType = itemTypes.includes("all") || itemTypes.includes(selectedStartupType);
        if (!matchesType) return false;
      }

      return true;
    });
  }, [displayServices, searchQuery, selectedCategory, selectedIndustry, selectedState, selectedStage, selectedStartupType]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || 
    (selectedCategory && selectedCategory !== "all") ||
    selectedIndustry !== "all" || 
    selectedState !== "all" || 
    selectedStage !== "all" || 
    selectedStartupType !== "all"
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedIndustry("all");
    setSelectedState("all");
    setSelectedStage("all");
    setSelectedStartupType("all");
  };

  const categoryTitleMap = useMemo(() => {
    const map: Record<string, string> = {
      schemes: 'Govt Grant',
      it: 'IT Solution',
      ai: 'AI Solution',
      marketing: 'Growth',
      legal: 'Legal & IP'
    };
    if (customCategories) {
      customCategories.forEach((c: any) => {
        const slug = c.slug || c.id;
        const name = c.subtitle || c.name || c.title;
        if (slug && name) map[slug] = name;
      });
    }
    return map;
  }, [customCategories]);

  const heroBadge = pageContent?.hero?.badge || "Comprehensive Scheme & Advisory Catalog";
  const heroTitle = pageContent?.hero?.title || "Empowering Indian Startups with Strategic Consulting & Grants";
  const heroDesc = pageContent?.hero?.description || "Explore over 50+ government schemes, seed funding initiatives, corporate incorporation services, and enterprise digital solutions designed to fuel your business growth from incubation to scale.";

  return (
    <div className="w-full">
      {/* Services Hero: Full Interactive India State Map & Central Schemes Command Center */}
      <IndiaStateMap isHero={true} showBreadcrumbs={true} />

      {/* Main Catalog Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="container-custom max-w-7xl">

          {/* ============================================================= */}
          {/* SMART FILTER PANEL: SEARCH, INDUSTRY, STATE, STAGE & STARTUP TYPE */}
          {/* ============================================================= */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-[0_8px_30px_rgba(14,23,60,0.06)] mb-12">
            
            {/* Header Lockup */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/10 text-[#0E173C] text-xs font-bold uppercase tracking-wider font-heading mb-1.5">
                  <Filter className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>Government Scheme Navigator</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#0E173C] tracking-tight">
                  Find the Best Matching Government Scheme
                </h3>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-[#0E173C] bg-[#0E173C]/5 hover:bg-[#0E173C] hover:text-white border border-[#0E173C]/20 transition-all font-heading cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>

            {/* 1. Full-Width Search Bar */}
            <div className="relative mb-5">
              <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-[#0E173C] w-5 h-5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by scheme name, grant, or subsidy (e.g. Seed Fund, PMEGP, RKVY, CGTMSE, 35% subsidy)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 sm:pl-13 pr-12 py-3.5 sm:py-4 rounded-2xl border border-slate-200 bg-white shadow-xs focus:outline-none focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 text-sm sm:text-base font-body text-[#0E173C] transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#0E173C] transition-colors cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* 2. 4 Targeted Dropdown Selectors Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Filter 1: Industry */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 font-heading flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>Industry Sector</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-[#0E173C] font-semibold text-xs sm:text-[13px] focus:outline-none focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 transition-all cursor-pointer appearance-none"
                  >
                    {INDUSTRY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Filter 2: State / Jurisdiction */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 font-heading flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>State / Location</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-[#0E173C] font-semibold text-xs sm:text-[13px] focus:outline-none focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 transition-all cursor-pointer appearance-none"
                  >
                    {STATE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Filter 3: Startup Stage */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 font-heading flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>Startup Stage</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-[#0E173C] font-semibold text-xs sm:text-[13px] focus:outline-none focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 transition-all cursor-pointer appearance-none"
                  >
                    {STAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Filter 4: Startup / Entity Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 font-heading flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>Startup / Entity Type</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedStartupType}
                    onChange={(e) => setSelectedStartupType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-[#0E173C] font-semibold text-xs sm:text-[13px] focus:outline-none focus:border-[#0E173C] focus:ring-4 focus:ring-[#0E173C]/10 transition-all cursor-pointer appearance-none"
                  >
                    {STARTUP_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

            </div>

            {/* 3. Active Filter Badges Strip */}
            {hasActiveFilters && (
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-500 uppercase tracking-wider mr-1 font-heading">
                  Active Filters:
                </span>

                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E173C] text-white font-semibold">
                    Keyword: "{searchQuery}"
                    <button onClick={() => setSearchQuery("")} className="hover:opacity-75 cursor-pointer ml-1">✕</button>
                  </span>
                )}

                {selectedIndustry !== "all" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E173C] text-white font-semibold">
                    Industry: {INDUSTRY_OPTIONS.find(o => o.value === selectedIndustry)?.label}
                    <button onClick={() => setSelectedIndustry("all")} className="hover:opacity-75 cursor-pointer ml-1">✕</button>
                  </span>
                )}

                {selectedState !== "all" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E173C] text-white font-semibold">
                    State: {STATE_OPTIONS.find(o => o.value === selectedState)?.label}
                    <button onClick={() => setSelectedState("all")} className="hover:opacity-75 cursor-pointer ml-1">✕</button>
                  </span>
                )}

                {selectedStage !== "all" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E173C] text-white font-semibold">
                    Stage: {STAGE_OPTIONS.find(o => o.value === selectedStage)?.label}
                    <button onClick={() => setSelectedStage("all")} className="hover:opacity-75 cursor-pointer ml-1">✕</button>
                  </span>
                )}

                {selectedStartupType !== "all" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#0E173C] text-white font-semibold">
                    Type: {STARTUP_TYPE_OPTIONS.find(o => o.value === selectedStartupType)?.label}
                    <button onClick={() => setSelectedStartupType("all")} className="hover:opacity-75 cursor-pointer ml-1">✕</button>
                  </span>
                )}
              </div>
            )}

          </div>

          {/* Section Results Count Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0E173C]" />
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#0E173C] tracking-tight">
                Showing {filteredServices.length} {filteredServices.length === 1 ? 'Program' : 'Programs'} &amp; Services
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-body">
              {filteredServices.length} of {displayServices.length} total institutional solutions
            </div>
          </div>

          {/* Empty State when no results match */}
          {filteredServices.length === 0 && (
            <div className="text-center py-16 px-6 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-2xl mx-auto my-8">
              <div className="w-16 h-16 rounded-2xl bg-[#0E173C]/5 border border-[#0E173C]/10 flex items-center justify-center text-[#0E173C] mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0E173C] font-heading mb-2">
                No matching programs found
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-md mx-auto font-body">
                We couldn't find any programs matching your selected criteria. Try adjusting your filters or connect with a senior advisor for a personalized consultation.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 rounded-xl bg-[#0E173C] text-white text-xs sm:text-sm font-bold font-heading hover:bg-[#0E173C]/90 transition-all cursor-pointer shadow-sm"
                >
                  Reset All Filters
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl bg-white border border-[#0E173C]/30 text-[#0E173C] text-xs sm:text-sm font-bold font-heading hover:bg-[#0E173C]/5 transition-all"
                >
                  Book 1-on-1 Consultation &rarr;
                </Link>
              </div>
            </div>
          )}

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service, index) => {
              const IconComponent = (LucideIcons as any)[service.icon || "Award"] || LucideIcons.Zap;
              const serviceHref = service.slug ? `/funding/${service.slug}` : "/funding";

              return (
                <motion.div
                  key={service.slug || index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: (index % 6) * 0.05 }}
                  className="group bg-white p-7 rounded-3xl shadow-[0_2px_12px_rgba(14,23,60,0.04)] hover:shadow-[0_20px_40px_rgba(14,23,60,0.12)] transition-all duration-300 border border-slate-200/80 hover:border-[#0E173C]/40 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    {/* Header Strip: Icon + Category Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="p-3.5 bg-[#0E173C]/5 border border-[#0E173C]/10 rounded-2xl text-[#0E173C] group-hover:bg-[#0E173C] group-hover:text-white transition-all duration-300 shadow-sm">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200/80 group-hover:bg-[#0E173C]/10 group-hover:text-[#0E173C] group-hover:border-[#0E173C]/20 transition-colors">
                        {categoryTitleMap[service.category] || (service.category ? service.category.toUpperCase() : 'SERVICE')}
                      </span>
                    </div>

                    {/* Funding / Price Badge */}
                    {service.subtitle && (
                      <div className="mb-2.5">
                        <span className="inline-block text-xs font-bold text-[#0E173C] font-heading tracking-wide">
                          {service.subtitle}
                        </span>
                      </div>
                    )}

                    {/* Service Title */}
                    <h3 className="text-xl font-bold mb-3 text-[#0E173C] font-heading tracking-tight leading-snug group-hover:text-[#0E173C] transition-colors duration-200">
                      <Link href={serviceHref}>
                        {service.title}
                      </Link>
                    </h3>
                    
                    {/* Service Description */}
                    <p className="text-slate-600 text-sm leading-relaxed mb-6 font-body">
                      {service.description}
                    </p>

                    {/* Benefit Tags */}
                    {service.benefits && service.benefits.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {service.benefits.slice(0, 2).map((ben: any, bIdx: number) => {
                          const benText = typeof ben === 'string' ? ben : ben.title;
                          return (
                            <span key={bIdx} className="inline-flex items-center gap-1 text-[11.5px] px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/60 text-slate-600 font-medium">
                              <CheckCircle2 className="w-3 h-3 text-[#0E173C] shrink-0" />
                              <span className="truncate max-w-[150px]">{benText}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* High-Converting Action Buttons: Know More & Apply Now */}
                  <div className="pt-5 border-t border-slate-100 mt-auto">
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link 
                        href={serviceHref} 
                        className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all text-center group-hover:bg-[#0E173C]/5 group-hover:text-[#0E173C]"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#0E173C]" />
                        <span>Know More</span>
                      </Link>
                      <Link 
                        href={serviceHref} 
                        className="inline-flex items-center justify-center gap-1 py-3 px-3 rounded-xl bg-[#0E173C] hover:bg-[#0E173C]/90 text-white text-xs font-bold transition-all shadow-sm hover:shadow-md hover:shadow-[#0E173C]/25 text-center"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Founder Consultation Banner */}
          <div className="mt-16 p-8 md:p-14 rounded-3xl bg-[#0E173C] text-white shadow-2xl relative overflow-hidden border border-white/15">
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-white/80 mb-2 block font-heading">
                Confidential Startup Advisory
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading mb-4 leading-tight">
                Not Sure Which Government Scheme or Incorporation Fits You Best?
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 font-body">
                Our startup and legal advisors review your business model, entity classification, and funding stage to map out the relevant grant programs you qualify for based on official eligibility criteria.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link 
                  href="/contact" 
                  className="bg-white text-[#0E173C] hover:bg-white/90 px-8 py-4 text-sm font-bold rounded-xl shadow-lg transition-all font-heading"
                >
                  Schedule Free Consultation &rarr;
                </Link>
                <a 
                  href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20need%20guidance%20on%20which%20scheme%20fits%20my%20startup."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all font-heading"
                >
                  <span>💬 Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
