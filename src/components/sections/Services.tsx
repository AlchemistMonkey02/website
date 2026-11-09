"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { 
  ArrowRight, 
  Search, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  PhoneCall, 
  Landmark, 
  HelpCircle,
  TrendingUp,
  Layers,
  X,
  FileText
} from "lucide-react";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";

interface ServiceItem {
  title: string;
  slug?: string;
  subtitle?: string;
  pricing?: string;
  description: string;
  icon?: string;
  category: string;
  benefits?: any[];
}

interface ServicesProps {
  data?: Array<{
    title: string;
    description?: string;
    subtitle?: string;
    pricing?: string;
    icon?: string;
    slug?: { current: string } | string;
    category?: string;
    benefits?: any[];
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

export const Services = ({ data, categories: customCategories, pageContent }: ServicesProps) => {
  const defaultServices: ServiceItem[] = [
    { title: "Agri-Preneur Cohort", slug: "agri-preneur-cohort", subtitle: "Upto ₹20 Lakh Funding", pricing: "Upto ₹20 Lakhs", description: "Specialized funding and mentorship for agricultural startups.", icon: "Sprout", category: "schemes" },
    { title: "Seed Fund", slug: "seed-fund", subtitle: "Upto ₹50 Lakh Grant", pricing: "Upto ₹50 Lakhs", description: "Early-stage financial support for startups under the Startup India Seed Fund Scheme.", icon: "PiggyBank", category: "schemes" },
    { title: "RKVY RAFTAAR", slug: "rkvy-raftaar", subtitle: "Upto ₹50 Lakh Funding", pricing: "Upto ₹50 Lakhs", description: "Remunerative Approaches for Agriculture and Allied Sectors Rejuvenation.", icon: "Tractor", category: "schemes" },
    { title: "Textile Grants", slug: "textile-grants", subtitle: "Central Capital Subsidy", pricing: "Govt Subsidy", description: "Grants and subsidies designed specifically for the modernization of the textile industry.", icon: "Scissors", category: "schemes" },
    { title: "CGTMSE Scheme", slug: "cgtmse-scheme", subtitle: "Collateral-Free Credit", pricing: "Up to ₹5 Cr Guarantee", description: "Credit Guarantee Fund Trust for Micro and Small Enterprises collateral-free credit.", icon: "ShieldCheck", category: "schemes" },
    { title: "Samridh Scheme", slug: "samridh-scheme", subtitle: "MeitY Acceleration", pricing: "Up to ₹40 Lakhs", description: "Startup Accelerators of MeitY for Product Innovation and growth.", icon: "Rocket", category: "schemes" },
    { title: "PMMY Scheme", slug: "pmmy-scheme", subtitle: "Mudra Loan Scheme", pricing: "Up to ₹10 Lakhs", description: "Pradhan Mantri Mudra Yojana for non-corporate small/micro enterprises.", icon: "Landmark", category: "schemes" },
    { title: "PMEGP Scheme", slug: "pmegp-scheme", subtitle: "Credit Linked Subsidy", pricing: "Up to 35% Subsidy", description: "Prime Minister's Employment Generation Programme credit-linked subsidy.", icon: "Briefcase", category: "schemes" },
    
    { title: "Start One Person Company", slug: "start-one-person-company", subtitle: "Fast Track OPC", pricing: "Fast Track 7-10 Days", description: "Register your One Person Company (OPC) easily with our guided legal process.", icon: "User", category: "legal" },
    { title: "Register LLP in 15 Days", slug: "register-llp", subtitle: "Limited Liability", pricing: "15 Days Typical Filing", description: "Form a Limited Liability Partnership (LLP) quickly and efficiently.", icon: "Users", category: "legal" },
    { title: "Section 8 Company", slug: "section-8-company", subtitle: "Non-Profit / NGO", pricing: "Complete Licensing", description: "Register an NGO or non-profit organization legally under Section 8.", icon: "Heart", category: "legal" },
    { title: "Register Private Limited", slug: "register-private-limited", subtitle: "Most Popular for Funding", pricing: "End-to-End Incorporation", description: "Incorporate a Private Limited Company - the most scalable business structure.", icon: "Building", category: "legal" },
    { title: "Register Partnership", slug: "register-partnership", subtitle: "Traditional Firm", pricing: "Complete Deed & Filing", description: "Easy and quick registration for traditional partnership firms.", icon: "Handshake", category: "legal" },
    { title: "Get 12A and 80G", slug: "12a-80g-registration", subtitle: "Tax Exemption for NGOs", pricing: "IT Department Filing", description: "Crucial tax exemption registrations for NGOs, Trusts, and Section 8 Companies.", icon: "FileText", category: "legal" },
    
    { title: "Enhance Credibility ZED", slug: "enhance-credibility-zed", subtitle: "Zero Defect Zero Effect", pricing: "Ministry of MSME", description: "Zero Defect Zero Effect (ZED) certification for MSMEs.", icon: "Award", category: "legal" },
    { title: "ISO Certification", slug: "iso-certification", subtitle: "Global Quality Standards", pricing: "ISO 9001:2015 & More", description: "Get ISO certified to prove your quality management standards globally.", icon: "Globe", category: "legal" },
    { title: "GST Registration", slug: "gst-registered", subtitle: "Tax Compliance", pricing: "3-5 Business Days", description: "Quick and hassle-free Goods and Services Tax (GST) registration.", icon: "Receipt", category: "legal" },
    
    { title: "Manufacturing Funding", slug: "manufacturing-funding", subtitle: "Capital Subsidies", pricing: "Central & State Schemes", description: "Specific funding avenues and capital subsidies tailored for manufacturing.", icon: "Factory", category: "schemes" },
    { title: "Boost Trading Business", slug: "trading-business-boost", subtitle: "Working Capital & OD", pricing: "Institutional Limits", description: "Working capital loans and Overdraft facilities specifically designed for traders.", icon: "TrendingUp", category: "legal" },
    { title: "Labour ID Registration", slug: "labour-id-registration", subtitle: "Statutory Labour Laws", pricing: "Complete Compliance", description: "Ensure complete legal compliance with state and central labour laws.", icon: "HardHat", category: "legal" },

    // IT Services
    { title: "Custom Web Development", slug: "web-development", subtitle: "Enterprise Web Platforms", pricing: "Next.js & Full-Stack", description: "Scalable, high-performance websites tailored to your specific business needs.", icon: "Code", category: "it" },
    { title: "Mobile App Development", slug: "mobile-app-development", subtitle: "iOS & Android", pricing: "Native & Cross-Platform", description: "Native and cross-platform mobile applications for iOS and Android.", icon: "Smartphone", category: "it" },
    { title: "MVP Development", slug: "mvp-development", subtitle: "Rapid Product Launch", pricing: "Launch in 4-8 Weeks", description: "Rapidly build and launch a functioning web or mobile app in 4-8 weeks to validate your idea.", icon: "Rocket", category: "it" },
    { title: "UI/UX Design & Prototyping", slug: "ui-ux-design", subtitle: "Interactive Figma Prototypes", pricing: "Investor Pitch Ready", description: "Design clickable prototypes to pitch investors before writing a single line of code.", icon: "PenTool", category: "it" },
    { title: "Cloud Infrastructure", slug: "cloud-infrastructure", subtitle: "AWS, Azure & GCP", pricing: "Secure & Scalable", description: "Secure and scalable cloud architecture setup using AWS, Azure, or GCP.", icon: "Cloud", category: "it" },
    
    // AI Services
    { title: "Custom AI Chatbots", slug: "custom-ai-chatbots", subtitle: "Enterprise RAG & LLMs", pricing: "Trained on Your Data", description: "Intelligent customer service agents trained directly on your business data.", icon: "Bot", category: "ai" },
    { title: "AI Workflow Automation", slug: "ai-workflow-automation", subtitle: "Process Efficiency", pricing: "Zero Routine Tasks", description: "Automate repetitive tasks and accelerate business processes with AI.", icon: "Cpu", category: "ai" },
    { title: "Predictive Analytics", slug: "predictive-analytics", subtitle: "Machine Learning Models", pricing: "Data Driven Forecasts", description: "Harness machine learning models to forecast trends and customer behavior.", icon: "LineChart", category: "ai" },
    { title: "AI Readiness Audit", slug: "ai-readiness-audit", subtitle: "MSME AI Consulting", pricing: "Strategic Assessment", description: "Consulting for non-tech MSMEs to identify where AI can save time and reduce costs.", icon: "Lightbulb", category: "ai" },
    { title: "Custom AI Voice Agents", slug: "custom-ai-voice-agents", subtitle: "Conversational Telephony", pricing: "Automated Calls", description: "Deploy conversational AI voice calling agents for automated sales and inbound customer support.", icon: "Mic", category: "ai" },
    { title: "AI Powered Ads", slug: "ai-powered-ads", subtitle: "Optimized Creative & Spend", pricing: "High ROAS Campaigns", description: "Optimize ad creatives, spend, and targeting using advanced AI-driven algorithms.", icon: "Megaphone", category: "ai" },

    // Marketing Services
    { title: "Search Engine Optimization (SEO)", slug: "seo-services", subtitle: "Organic Google Rankings", pricing: "Top 3 Rank Strategy", description: "Rank higher on Google and drive organic traffic to your business.", icon: "Search", category: "marketing" },
    { title: "Social Media Management", slug: "social-media", subtitle: "Brand Authority & Reach", pricing: "Multi-Platform Growth", description: "Build brand awareness and engage with your audience across platforms.", icon: "Share2", category: "marketing" },
    { title: "Performance Marketing", slug: "performance-marketing", subtitle: "Paid Google & Meta Ads", pricing: "Targeted ROI Strategy", description: "Data-driven ad campaigns designed to maximize your ROI.", icon: "Target", category: "marketing" },
    { title: "B2B Lead Generation", slug: "b2b-lead-generation", subtitle: "Cold Email & LinkedIn", pricing: "Qualified Pipeline", description: "Automated cold-email systems and LinkedIn outreach to fill your sales pipeline.", icon: "UserPlus", category: "marketing" },
    { title: "Brand Identity Setup", slug: "brand-identity", subtitle: "Logos & Design Systems", pricing: "Complete Brand Kit", description: "Professional logos, brand guidelines, and corporate stationery design.", icon: "Palette", category: "marketing" },
    { title: "Influencer Marketing", slug: "influencer-marketing", subtitle: "KOL Partnerships", pricing: "Targeted Reach", description: "Leverage industry leaders to amplify your brand's reach and credibility.", icon: "Users", category: "marketing" },

    // Legal & Compliance (Additional High Value)
    { title: "DPIIT Startup India Registration", slug: "dpiit-registration", subtitle: "Angel Tax Exemption", pricing: "DPIIT Certificate", description: "The most critical registration for angel tax exemptions and government scheme eligibility.", icon: "Award", category: "legal" },
    { title: "Pitch Deck & Financial Modeling", slug: "pitch-deck-creation", subtitle: "VC & Angel Ready", pricing: "Investor Standard", description: "Professional investor pitch decks and financial runway calculations for raising VC funds.", icon: "PieChart", category: "legal" },
    { title: "Virtual CFO Services", slug: "virtual-cfo", subtitle: "Bookkeeping & Financials", pricing: "Monthly Retainer", description: "Ongoing bookkeeping, tax filing, and financial strategy for growing MSMEs.", icon: "Calculator", category: "legal" },
    { title: "Trademark & IP Registration", slug: "trademark-registration", subtitle: "Brand Protection", pricing: "Official TM Registry", description: "Protect your brand name, logo, and intellectual property legally.", icon: "Shield", category: "legal" }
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
        benefits: item.benefits || []
      }));
    }
    return defaultServices;
  }, [data]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam);
      }
    }
  }, []);

  const categories = useMemo(() => {
    const baseCats: Array<{ id: string; title: string; icon: any; count: number }> = [
      { id: "all", title: "All Services", icon: Layers, count: displayServices.length }
    ];

    const sourceCats = (customCategories && customCategories.length > 0)
      ? customCategories
      : [
          { slug: "schemes", name: "Govt. Schemes & Grants", icon: Landmark },
          { slug: "it", name: "IT Services", icon: LucideIcons.Code },
          { slug: "ai", name: "AI Services", icon: LucideIcons.Bot },
          { slug: "marketing", name: "Marketing & Growth", icon: LucideIcons.TrendingUp },
          { slug: "legal", name: "Legal & Compliance", icon: LucideIcons.ShieldCheck }
        ];

    sourceCats.forEach((c: any) => {
      const cSlug = c.slug || c.id;
      if (!cSlug) return;
      const cTitle = c.name || c.title || cSlug;
      let IconComp = Layers;
      if (typeof c.icon === "string") {
        IconComp = (LucideIcons as any)[c.icon] || Layers;
      } else if (c.icon) {
        IconComp = c.icon;
      }
      const count = displayServices.filter(s => (s.category || 'schemes') === cSlug).length;
      baseCats.push({
        id: cSlug,
        title: cTitle,
        icon: IconComp,
        count
      });
    });

    // Pick up any services whose category hasn't been listed in sourceCats
    displayServices.forEach(s => {
      const sCat = s.category || 'schemes';
      if (!baseCats.some(bc => bc.id === sCat)) {
        baseCats.push({
          id: sCat,
          title: sCat.charAt(0).toUpperCase() + sCat.slice(1),
          icon: Layers,
          count: displayServices.filter(item => (item.category || 'schemes') === sCat).length
        });
      }
    });

    return baseCats;
  }, [customCategories, displayServices]);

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

  const filteredServices = useMemo(() => {
    return displayServices.filter((s) => {
      const matchesCategory = selectedCategory === "all" || (s.category || 'schemes') === selectedCategory;
      const matchesSearch = 
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (s.description && s.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (s.subtitle && s.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (s.pricing && s.pricing.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [displayServices, selectedCategory, searchQuery]);

  const heroBadge = pageContent?.hero?.badge || "Comprehensive Scheme & Advisory Catalog";
  const heroTitle = pageContent?.hero?.title || "Empowering Indian Startups with Strategic Consulting & Grants";
  const heroDesc = pageContent?.hero?.description || "Explore over 50+ government schemes, seed funding initiatives, corporate incorporation services, and enterprise digital solutions designed to fuel your business growth from incubation to scale.";
  const searchPlaceholder = pageContent?.search?.placeholder || "Search all services (e.g. Seed Fund, GST, Mobile App, AI Chatbots, PMEGP)...";

  return (
    <div className="w-full">
      {/* Luxury Dark Gradient Hero */}
      <section className="relative pt-52 sm:pt-56 lg:pt-60 pb-20 bg-[linear-gradient(135deg,rgba(4,147,177,0.75)_0%,#0E173C_40%,#252122_100%)] text-white overflow-hidden border-b border-[#0493B1]/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none" />
        
        <div className="container-custom relative z-10 max-w-7xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-400 mb-8">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="text-primary">Services Catalog</span>
          </nav>

          <div className="max-w-4xl">
            {/* Trust Badges Strip */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-blue-300 border border-primary/30 shadow-sm" data-cms-field="services_hero_badge">
                <Sparkles className="w-3.5 h-3.5" />
                {heroBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Dedicated 1-on-1 Guidance
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <Award className="w-3.5 h-3.5 text-primary" /> 50+ Specialized Schemes
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Pan-India Advisory
              </span>
            </div>

            {/* Headline Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12] mb-6" data-cms-field="services_hero_title">
              {heroTitle}
            </h1>

            {/* Subtitle Description */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 font-body leading-relaxed max-w-3xl mb-10" data-cms-field="services_hero_desc">
              {heroDesc}
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/contact" 
                className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
              >
                <PhoneCall className="w-4 h-4" /> Book Free Strategy Call
              </Link>
              <Link 
                href="/eligibility" 
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                <TrendingUp className="w-4 h-4 text-primary" /> Check Grant Eligibility &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section */}
      <section className="py-12 md:py-20">
        <div className="container-custom max-w-7xl">

          {/* Interactive Search & Filter Control Bar */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200/80 mb-12">
            
            {/* Search Input */}
            <div className="relative mb-6">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-13 pr-12 py-4 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-inner focus:outline-none focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-secondary font-body text-base placeholder:text-slate-400"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-secondary transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => {
                const CatIcon = cat.icon;
                const isActive = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                      isActive 
                        ? "bg-primary text-white shadow-md shadow-primary/25" 
                        : "bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/60"
                    }`}
                  >
                    <CatIcon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-500"}`} />
                    <span>{cat.title}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isActive ? "bg-white/20 text-white" : "bg-white text-slate-600"
                    }`}>
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Results Count Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <h2 className="text-xl md:text-2xl font-bold font-heading text-secondary tracking-tight">
                Showing {filteredServices.length} {filteredServices.length === 1 ? 'Service' : 'Services'}
                {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.title}`}
              </h2>
            </div>
            {searchQuery && (
              <span className="text-xs md:text-sm text-slate-500">
                Filtered by "<span className="font-semibold text-secondary">{searchQuery}</span>"
              </span>
            )}
          </div>

          {/* Empty State */}
          {filteredServices.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/80 p-8">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-secondary font-heading mb-2">No services found</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                We couldn't find any services matching "{searchQuery}". Try searching for terms like "Seed Fund", "GST", "Mobile App", or "PMEGP".
              </p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                className="btn-primary text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((service, index) => {
              const IconComponent = (LucideIcons as any)[service.icon || "Award"] || LucideIcons.Zap;
              const serviceHref = service.slug ? `/services/${service.slug}` : "/services";

              return (
                <motion.div
                  key={service.slug || index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: (index % 6) * 0.05 }}
                  className="group bg-white p-7 rounded-3xl shadow-[0_2px_12px_rgba(7,13,30,0.04)] hover:shadow-[0_20px_40px_rgba(2,132,199,0.12)] transition-all duration-300 border border-slate-200/80 hover:border-sky-300 hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  <div>
                    {/* Header Strip: Icon + Category Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="p-3.5 bg-sky-50/90 border border-sky-100 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200/80 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-colors">
                        {categoryTitleMap[service.category] || (service.category ? service.category.toUpperCase() : 'SERVICE')}
                      </span>
                    </div>

                    {/* Funding / Price Badge */}
                    {service.subtitle && (
                      <div className="mb-2.5">
                        <span className="inline-block text-xs font-bold text-primary font-heading tracking-wide">
                          {service.subtitle}
                        </span>
                      </div>
                    )}

                    {/* Service Title */}
                    <h3 className="text-xl font-bold mb-3 text-secondary font-heading tracking-tight leading-snug group-hover:text-primary transition-colors duration-200">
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
                              <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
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
                        className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all text-center group-hover:bg-sky-50 group-hover:text-primary"
                      >
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        <span>Know More</span>
                      </Link>
                      <Link 
                        href={serviceHref} 
                        className="inline-flex items-center justify-center gap-1 py-3 px-3 rounded-xl bg-secondary hover:bg-primary text-white text-xs font-bold transition-all shadow-sm hover:shadow-md hover:shadow-primary/25 text-center group-hover:bg-primary"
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
          <div className="mt-16 p-8 md:p-14 rounded-3xl bg-[linear-gradient(135deg,#0493B1_0%,#0E173C_45%,#252122_100%)] text-white shadow-2xl relative overflow-hidden border border-[#0493B1]/30">
            <div className="absolute right-0 top-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2 block font-heading">
                Confidential Startup Advisory
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading mb-4 leading-tight">
                Not Sure Which Government Scheme or Incorporation Fits You Best?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 font-body">
                Our startup and legal advisors review your business model, entity classification, and funding stage to map out the relevant grant programs you qualify for based on official eligibility criteria.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link 
                  href="/contact" 
                  className="btn-primary px-8 py-4 text-sm font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                >
                  Schedule Free Consultation &rarr;
                </Link>
                <a 
                  href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20need%20guidance%20on%20which%20scheme%20fits%20my%20startup."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition-all shadow-md shadow-emerald-500/20"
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
