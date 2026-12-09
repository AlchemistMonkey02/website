"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronDown, 
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { openServiceApplyModal } from "@/components/sections/ServiceApplyModal";

interface NavbarProps {
  settings?: {
    logoImage?: string;
    logoText?: string;
    logoTextHighlight?: string;
    address?: string;
    phone?: string;
    email?: string;
  } | null;
  categories?: Array<{
    slug?: string;
    name?: string;
  }> | null;
  navbarConfig?: {
    topBar?: { enabled?: boolean; ctaText?: string };
    navItems?: Array<{
      id?: string;
      name: string;
      href: string;
      type?: string;
      hasDropdown?: boolean;
      enabled?: boolean;
      customItems?: Array<{ name: string; href: string }>;
    }>;
    knowledgeBaseDropdownItems?: Array<{ name: string; href: string }>;
    servicesMegaMenu?: typeof servicesMegaMenu;
    licensesMegaMenu?: typeof licensesMegaMenu;
  } | null;
}

// -------------------------------------------------------------
// NAVIGATION DATA (Navy Blue & Pure White Theme)
// -------------------------------------------------------------

// 1. SERVICES (4 Columns)
const servicesMegaMenu = {
  col1: {
    title: "STARTUP REGISTRATION",
    items: [
      "Proprietorship",
      "Partnership",
      "One Person Company",
      "Limited Liability Partnership",
      "Private Limited Company",
      "Public Limited Company",
      "Nidhi Company",
      "Producer Company",
      "Section 8 Company",
      "Trust Registration",
      "Society Registration",
      "Indian Subsidiary",
      "Startup India Registration",
    ]
  },
  col2: {
    group1: {
      title: "DIRECT TAXATION",
      items: [
        "Corporate Tax Advisory & Compliance",
        "International Tax Advisory & Compliance",
        "Transfer Pricing Study & Documentation",
        "Litigation & Representation Assistance",
        "Personal Tax Advisory",
      ]
    },
    group2: {
      title: "GOODS & SERVICE TAX",
      items: [
        "GST Advisory and Compliance Service",
        "GST Litigation Services",
        "GST Registration",
        "GST Returns",
        "GST Annual Return",
        "GST E-Way Bill",
        "LUT in GST",
        "GST Cancellation",
        "GST Registration for Foreigners",
        "GST Refunds",
        "Advance Ruling",
      ]
    }
  },
  col3: {
    group1: {
      title: "ROC COMPLIANCES",
      items: [
        "Annual Compliance for Private Limited Company",
        "Annual Compliance of LLP",
        "Nidhi Company Compliance",
        "Section 8 Company Compliance",
        "NBFC Compliance",
        "Winding Private Limited Company",
        "Closure of LLP",
        "Revival of Struck Off Companies",
      ]
    },
    group2: {
      title: "E-COMMERCE & MARKETPLACES",
      items: [
        "GeM Portal Registration & Services",
        "Amazon Seller Onboarding & Listing",
        "Flipkart Seller Setup & Management",
        "Meesho, Myntra & Limeroad Listing",
        "Ajio, Nykaa & JioMart Onboarding",
        "Zomato & Swiggy Partner Setup",
        "Toing Shop Setup & Listing",
        "Quick Commerce (Blinkit, Zepto, Instamart)",
        "Brand Registry & Trademark Filing",
      ]
    }
  },
  col4: {
    group1: {
      title: "AUDIT & ASSURANCE",
      items: [
        "Statutory Audit",
        "Tax Audit",
        "GST Audit",
      ]
    },
    group2: {
      title: "IT & AI SOLUTIONS",
      items: [
        "Website & Web App Development",
        "Custom E-Commerce Platforms",
        "ERP & CRM Software Solutions",
        "Accounting & Billing Software",
        "AI Agents & Workflow Automation",
        "AI Voice Agents & Calling Bots",
        "WhatsApp Business API & Chatbots",
        "Cloud & SaaS Engineering",
      ]
    },
    group3: {
      title: "GOVT. SCHEMES & GRANTS",
      items: [
        "Startup India Seed Fund (SISFS)",
        "RKVY-RAFTAAR Agri Grant",
        "Agri-Preneur Cohort",
        "PMEGP Subsidy Loan",
        "CGTMSE Collateral-Free Loan",
        "80-IAC Tax Exemption",
      ]
    }
  }
};

// 2. LICENSES (3 Columns, 33 Items)
const licensesMegaMenu = {
  col1: [
    "PROVIDENT FUND REGISTRATION",
    "ESIC REGISTRATION",
    "SHOPS & ESTABLISHMENT REGISTRATION",
    "UDYAM REGISTRATION",
    "NSIC REGISTRATION",
    "FSSAI REGISTRATION/LICENSE",
    "EATING HOUSE LICENSE",
    "TRADEMARK REGISTRATION",
    "IMPORT EXPORT CODE",
    "ISO CERTIFICATION",
    "RERA REGISTRATION",
  ],
  col2: [
    "TRADE LICENSE",
    "PROFESSIONAL TAX",
    "DOT OSP LICENSE",
    "BARCODE REGISTRATION",
    "COPYRIGHT REGISTRATION",
    "DESIGN REGISTRATION",
    "PROVISIONAL PATENT",
    "PATENT REGISTRATION",
    "DRUG LICENSE",
    "PSARA LICENSE",
    "APEDA REGISTRATION",
  ],
  col3: [
    "AYUSH LICENSE",
    "FACTORY LICENSE",
    "LIQUOR LICENSE",
    "FCRA REGISTRATION",
    "BIS REGISTRATION",
    "CE REGISTRATION",
    "FDA CERTIFICATION",
    "GMP CERTIFICATION",
    "MUSIC LICENSE",
    "NOC POLLUTION CONTROL BOARD",
    "FIEO REGISTRATION",
  ]
};

// 3. GST (12 Items)
const gstDropdownItems = [
  "GST Act and Rules",
  "GST Portal",
  "E way bill portal",
  "Acts",
  "Rules",
  "Circulars",
  "Notifications",
  "Forms",
  "Orders",
  "Instructions",
  "HSN Code With Rate",
  "SAC Code",
];

// 4. KNOWLEDGE BASE (7 Items)
const knowledgeBaseDropdownItems = [
  { name: "Government Scheme & Grant Guides", href: "/knowledge-base/government-scheme-grant-guides" },
  { name: "DPR (Detailed Project Report) Templates", href: "/knowledge-base/dpr-detailed-project-report-templates" },
  { name: "Startup India Tax Exemptions (80-IAC)", href: "/knowledge-base/startup-india-tax-exemptions-80-iac" },
  { name: "Angel Tax & Valuation Advisory", href: "/knowledge-base/angel-tax-valuation-advisory" },
  { name: "Due Diligence Checklists", href: "/knowledge-base/due-diligence-checklists" },
  { name: "Corporate Compliance Calendar 2025-26", href: "/knowledge-base/corporate-compliance-calendar-2025-26" },
  { name: "Founder Insights & Articles", href: "/knowledge-base/founder-insights-articles" },
];

export const Navbar = ({ settings, navbarConfig }: NavbarProps) => {
  const address = settings?.address || "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020";
  const phone = settings?.phone || "+91 70231 49122";
  const email = settings?.email || "Contact@venturesnodes.com";
  const logoImage = settings?.logoImage || "/logo.png";
  const logoText = settings?.logoText || "Ventures";
  const logoHighlight = settings?.logoTextHighlight || "Nodes";

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>("SERVICES");
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (menuName: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleServiceClick = (itemTitle: string, groupName: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
    openServiceApplyModal({
      serviceTitle: itemTitle,
      category: groupName,
    });
  };

  const defaultNavItems = [
    { name: "HOME", href: "/", type: "link", enabled: true },
    { name: "ABOUT US", href: "/about", type: "link", enabled: true },
    { name: "FAQS", href: "/faq", type: "link", enabled: true },
    { name: "SERVICES", href: "/funding", type: "mega-services", hasDropdown: true, enabled: true },
    { name: "STARTUP REGISTRATION", href: "/startup-registration", type: "link", enabled: true },
    { name: "FUNDING", href: "/funding", type: "link", enabled: true },
    { name: "LICENSES", href: "/licenses", type: "mega-licenses", hasDropdown: true, enabled: true },
    { name: "KNOWLEDGE BASE", href: "/knowledge-base", type: "dropdown-knowledge", hasDropdown: true, enabled: true },
    { name: "BLOGS", href: "/blog", type: "link", enabled: true },
    { name: "CONTACT US", href: "/contact", type: "link", enabled: true },
  ];

  const navItems = (navbarConfig?.navItems || defaultNavItems).filter(
    (item) => item.enabled !== false
  );
  const kbItems = navbarConfig?.knowledgeBaseDropdownItems || knowledgeBaseDropdownItems;
  const activeServicesMenu = navbarConfig?.servicesMegaMenu || servicesMegaMenu;
  const activeLicensesMenu = navbarConfig?.licensesMegaMenu || licensesMegaMenu;
  const showTopBar = navbarConfig?.topBar?.enabled !== false;
  const topBarCtaText = navbarConfig?.topBar?.ctaText || "Consult an Expert";

  return (
    <header className="fixed left-0 top-0 z-50 w-full font-heading">
      {/* Top Utility Bar (VenturesNodes Navy Theme) */}
      {showTopBar && (
        <div className={cn(
          "hidden lg:block bg-[#0E173C] text-white transition-all duration-300 border-b border-white/10",
          isScrolled ? "h-0 py-0 opacity-0 overflow-hidden" : "py-2.5 opacity-100"
        )}>
          <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 xl:px-8 flex items-center justify-between text-[11.5px] font-medium tracking-wide">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1.5 text-white/80">
                <MapPin className="w-3.5 h-3.5 text-white/90 shrink-0" />
                <span>{address}</span>
              </div>
            </div>
            <div className="flex items-center gap-7">
              <a href={`tel:${phone}`} className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 text-white/90 shrink-0" />
                <span>{phone}</span>
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors border-l border-white/15 pl-6">
                <Mail className="w-3.5 h-3.5 text-white/90 shrink-0" />
                <span>{email}</span>
              </a>
              <button
                onClick={() => openServiceApplyModal({ serviceTitle: "Executive Consultation", category: "Advisory Consultation" })}
                className="ml-2 inline-flex items-center gap-1.5 bg-white text-[#0E173C] hover:bg-slate-100 text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded shadow-sm transition-all cursor-pointer"
              >
                <span>{topBarCtaText}</span>
                <ArrowRight className="w-3 h-3 text-[#0E173C]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Bar (Navy & Pure White Theme) */}
      <div className={cn(
        "w-full bg-white transition-all duration-300 border-b border-slate-200/80 relative",
        isScrolled 
          ? "shadow-[0_8px_30px_rgba(14,23,60,0.10)] py-2.5" 
          : "shadow-[0_4px_16px_rgba(14,23,60,0.04)] py-3.5"
      )}>
        <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 xl:px-8 flex items-center justify-between gap-6 relative">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group z-10">
            {logoImage && (
              <img 
                src={logoImage} 
                alt="VenturesNodes Logo" 
                className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105" 
              />
            )}
            <span className="font-heading font-black text-lg sm:text-xl tracking-tight text-[#0E173C]">
              {logoText}<span className="text-[#0E173C] font-extrabold">{logoHighlight}</span>
            </span>
          </Link>

          {/* Desktop Navigation Links (Centered without overlapping logo) */}
          <nav 
            className="hidden lg:flex flex-1 items-center justify-center gap-1 xl:gap-2 2xl:gap-3 overflow-x-visible z-20"
            onMouseLeave={handleMouseLeave}
          >
            {navItems.map((item) => {
              const isActive = (item.href === "/" && pathname === "/") || (item.href !== "/" && pathname.startsWith(item.href));
              const isHovered = activeDropdown === item.name;

              return (
                <div 
                  key={item.name} 
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.name)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 text-[11px] xl:text-[12px] 2xl:text-[12.5px] font-bold uppercase tracking-wider px-1.5 xl:px-2 2xl:px-2.5 py-2 rounded transition-all duration-150 whitespace-nowrap",
                      isActive || isHovered
                        ? "text-[#0E173C] font-black" 
                        : "text-slate-700 hover:text-[#0E173C]"
                    )}
                  >
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown className={cn(
                        "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
                        isHovered && "rotate-180 text-[#0E173C]"
                      )} />
                    )}
                  </Link>

                  {/* ======================================================== */}
                  {/* MEGA MENU: SERVICES (4 Columns)                           */}
                  {/* ======================================================== */}
                  {item.type === "mega-services" && isHovered && (
                    <div 
                      className={cn(
                        "fixed left-1/2 -translate-x-1/2 w-[96vw] max-w-[1440px] pt-1 z-50 transition-all duration-150",
                        isScrolled ? "top-[56px]" : "top-[94px]"
                      )}
                      onMouseEnter={() => handleMouseEnter("SERVICES")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-[0_25px_60px_rgba(14,23,60,0.18)] border border-slate-200 p-7 xl:p-9 max-h-[82vh] overflow-y-auto">
                        <div className="grid grid-cols-4 gap-8">
                          
                          {/* Column 1: Startup Registration */}
                          <div className="flex flex-col">
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/startup-registration"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col1.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5">
                              {activeServicesMenu.col1.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/startup-registration/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          {/* Column 2: Direct Taxation & GST */}
                          <div className="flex flex-col">
                            {/* Direct Taxation */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/direct-taxation"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col2.group1.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5 mb-6">
                              {activeServicesMenu.col2.group1.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/direct-taxation/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>

                            {/* Goods & Service Tax */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/goods-service-tax"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col2.group2.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5">
                              {activeServicesMenu.col2.group2.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/goods-service-tax/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          {/* Column 3: ROC Compliances & E-Commerce */}
                          <div className="flex flex-col">
                            {/* ROC Compliances */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/roc-compliances"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col3.group1.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5 mb-6">
                              {activeServicesMenu.col3.group1.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/roc-compliances/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>

                            {/* E-Commerce & Marketplaces */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/ecommerce-marketplaces"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col3.group2.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5">
                              {activeServicesMenu.col3.group2.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/ecommerce-marketplaces/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>

                          {/* Column 4: Audit & Assurance & IT & AI Solutions */}
                          <div className="flex flex-col">
                            {/* Audit & Assurance */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/audit-assurance"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col4.group1.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5 mb-6">
                              {activeServicesMenu.col4.group1.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/audit-assurance/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>

                            {/* IT & AI Solutions */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <Link
                                href="/it-ai-solutions"
                                onClick={() => setActiveDropdown(null)}
                                className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C] hover:underline block"
                              >
                                {activeServicesMenu.col4.group2.title}
                              </Link>
                            </div>
                            <ul className="flex flex-col space-y-1.5 mb-6">
                              {activeServicesMenu.col4.group2.items.map((subItem) => {
                                const slug = subItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                return (
                                  <li key={subItem}>
                                    <Link
                                      href={`/it-ai-solutions/${slug}`}
                                      onClick={() => setActiveDropdown(null)}
                                      className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                    >
                                      {subItem}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>

                            {/* Govt. Schemes & Grants */}
                            <div className="border-b-2 border-[#0E173C]/20 pb-2 mb-3">
                              <h3 className="text-[12.5px] font-mono font-bold uppercase tracking-wider text-[#0E173C]">
                                {activeServicesMenu.col4.group3.title}
                              </h3>
                            </div>
                            <ul className="flex flex-col space-y-1.5">
                              {activeServicesMenu.col4.group3.items.map((subItem) => (
                                <li key={subItem}>
                                  <button
                                    onClick={() => handleServiceClick(subItem, "Govt. Schemes & Grants")}
                                    className="text-left text-[12px] xl:text-[12.5px] text-slate-600 hover:text-[#0E173C] hover:font-bold transition-colors cursor-pointer block w-full leading-snug py-0.5"
                                  >
                                    {subItem}
                                  </button>
                                </li>
                              ))}
                              <li>
                                <Link
                                  href="/funding"
                                  onClick={() => setActiveDropdown(null)}
                                  className="text-left text-[12px] xl:text-[12.5px] font-bold text-[#0E173C] hover:underline transition-colors block w-full leading-snug py-1"
                                >
                                  View All 55+ Schemes &rarr;
                                </Link>
                              </li>
                            </ul>
                          </div>

                        </div>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* MEGA MENU: LICENSES (3 Columns, 33 Items)                 */}
                  {/* ======================================================== */}
                  {item.type === "mega-licenses" && isHovered && (
                    <div 
                      className={cn(
                        "fixed left-1/2 -translate-x-1/2 w-[92vw] max-w-[1240px] pt-1 z-50 transition-all duration-150",
                        isScrolled ? "top-[56px]" : "top-[94px]"
                      )}
                      onMouseEnter={() => handleMouseEnter("LICENSES")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-[0_25px_60px_rgba(14,23,60,0.18)] border border-slate-200 p-7 xl:p-9 max-h-[82vh] overflow-y-auto">
                        <div className="grid grid-cols-3 gap-8">
                          
                          {/* Column 1 */}
                          <ul className="flex flex-col space-y-2">
                            {activeLicensesMenu.col1.map((license) => {
                              const slug = license.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                              return (
                                <li key={license}>
                                  <Link
                                    href={`/licenses/${slug}`}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-left text-[12px] xl:text-[12.5px] uppercase font-medium text-slate-700 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                  >
                                    {license}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                          {/* Column 2 */}
                          <ul className="flex flex-col space-y-2">
                            {activeLicensesMenu.col2.map((license) => {
                              const slug = license.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                              return (
                                <li key={license}>
                                  <Link
                                    href={`/licenses/${slug}`}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-left text-[12px] xl:text-[12.5px] uppercase font-medium text-slate-700 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                  >
                                    {license}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                          {/* Column 3 */}
                          <ul className="flex flex-col space-y-2">
                            {activeLicensesMenu.col3.map((license) => {
                              const slug = license.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                              return (
                                <li key={license}>
                                  <Link
                                    href={`/licenses/${slug}`}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-left text-[12px] xl:text-[12.5px] uppercase font-medium text-slate-700 hover:text-[#0E173C] hover:font-bold transition-colors block w-full leading-snug py-0.5"
                                  >
                                    {license}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>

                        </div>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* DROPDOWN: GST (12 Items)                                  */}
                  {/* ======================================================== */}
                  {item.type === "dropdown-gst" && isHovered && (
                    <div 
                      className="absolute left-0 top-full pt-2 z-50 min-w-[240px]"
                      onMouseEnter={() => handleMouseEnter("GST")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-[0_20px_45px_rgba(14,23,60,0.15)] border border-slate-200 p-2.5">
                        <ul className="flex flex-col space-y-0.5">
                          {gstDropdownItems.map((gstItem) => {
                            const slug = gstItem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                            return (
                              <li key={gstItem}>
                                <Link
                                  href={`/gst/${slug}`}
                                  onClick={() => setActiveDropdown(null)}
                                  className="w-full text-left px-3 py-1.5 text-[12.5px] text-slate-700 hover:text-[#0E173C] hover:bg-slate-50 hover:font-semibold rounded-md transition-colors block leading-normal"
                                >
                                  {gstItem}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* DROPDOWN: KNOWLEDGE BASE                                 */}
                  {/* ======================================================== */}
                  {item.type === "dropdown-knowledge" && isHovered && (
                    <div 
                      className="absolute left-0 top-full pt-2 z-50 min-w-[290px]"
                      onMouseEnter={() => handleMouseEnter("KNOWLEDGE BASE")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-white rounded-xl shadow-[0_20px_45px_rgba(14,23,60,0.15)] border border-slate-200 p-2.5">
                        <ul className="flex flex-col space-y-0.5">
                          {knowledgeBaseDropdownItems.map((kb) => (
                            <li key={kb.name}>
                              <Link
                                href={kb.href}
                                onClick={() => setActiveDropdown(null)}
                                className="block px-3 py-2 text-[12.5px] text-slate-700 hover:text-[#0E173C] hover:bg-slate-50 hover:font-semibold rounded-md transition-colors leading-normal"
                              >
                                {kb.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </nav>

          {/* Right Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => openServiceApplyModal({ serviceTitle: "Advisory Consultation", category: "Advisory" })}
              className="bg-[#0E173C] text-white px-3 py-1.5 text-xs font-bold uppercase rounded-md shadow-xs"
            >
              Apply
            </button>
            <button
              className="text-[#0E173C] p-2 hover:bg-slate-100 rounded-md transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* ============================================================= */}
      {/* MOBILE DRAWER WITH CLEAN ACCORDION CATEGORIES                 */}
      {/* ============================================================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-[60] bg-white text-slate-800 flex flex-col h-full"
          >
            {/* Mobile Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-[#0E173C] text-white">
              <div className="flex items-center gap-2">
                {logoImage && (
                  <img src={logoImage} alt="VenturesNodes" className="h-8 w-auto object-contain brightness-0 invert" />
                )}
                <span className="font-heading font-black text-lg uppercase tracking-tight text-white">
                  {logoText}<span className="text-white/80">{logoHighlight}</span>
                </span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-md text-white/80 hover:text-white"
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Scrollable Menu List */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-3">
              {navItems.map((item) => {
                const isExpanded = mobileExpandedSection === item.name;

                if (!item.hasDropdown) {
                  return (
                    <div key={item.name} className="border-b border-slate-100 pb-2">
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-[13.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#0E173C] block py-1"
                      >
                        {item.name}
                      </Link>
                    </div>
                  );
                }

                return (
                  <div key={item.name} className="border-b border-slate-100 pb-2">
                    <button
                      onClick={() => setMobileExpandedSection(isExpanded ? null : item.name)}
                      className="w-full flex items-center justify-between text-left text-[13.5px] font-bold uppercase tracking-wider text-slate-800 hover:text-[#0E173C] py-1"
                    >
                      <span>{item.name}</span>
                      <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", isExpanded && "rotate-180 text-[#0E173C]")} />
                    </button>

                    {/* Expanded Mobile Content */}
                    {isExpanded && (
                      <div className="mt-2 pl-3 border-l-2 border-[#0E173C]/20 space-y-4 pt-1">
                        
                        {/* SERVICES MOBILE ACCORDION */}
                        {item.type === "mega-services" && (
                          <div className="space-y-4 text-xs">
                            {/* Startup Registration */}
                            <div>
                              <Link
                                href="/startup-registration"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="font-bold text-[#0E173C] uppercase mb-1.5 block hover:underline"
                              >
                                {activeServicesMenu.col1.title}
                              </Link>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col1.items.map((sub) => {
                                  const slug = sub.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
                                  return (
                                    <Link
                                      key={sub}
                                      href={`/startup-registration/${slug}`}
                                      onClick={() => setIsMobileMenuOpen(false)}
                                      className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                    >
                                      {sub}
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Direct Taxation */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col2.group1.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col2.group1.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "Direct Taxation")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Goods & Service Tax */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col2.group2.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col2.group2.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "Goods & Service Tax")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* ROC Compliances */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col3.group1.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col3.group1.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "ROC Compliances")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* E-Commerce & Marketplaces */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col3.group2.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col3.group2.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "E-Commerce & Marketplaces")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Audit & Assurance */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col4.group1.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col4.group1.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "Audit & Assurance")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* IT & AI Solutions */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col4.group2.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col4.group2.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "IT & AI Solutions")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Govt. Schemes & Grants */}
                            <div>
                              <p className="font-bold text-[#0E173C] uppercase mb-1.5">{activeServicesMenu.col4.group3.title}</p>
                              <div className="space-y-1 pl-2">
                                {activeServicesMenu.col4.group3.items.map((sub) => (
                                  <button
                                    key={sub}
                                    onClick={() => handleServiceClick(sub, "Govt. Schemes & Grants")}
                                    className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                                  >
                                    {sub}
                                  </button>
                                ))}
                                <Link
                                  href="/funding"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="block text-left font-bold text-[#0E173C] hover:underline py-0.5 w-full"
                                >
                                  View All 55+ Schemes &rarr;
                                </Link>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* LICENSES MOBILE */}
                        {item.type === "mega-licenses" && (
                          <div className="space-y-1 text-xs pl-1 max-h-60 overflow-y-auto">
                            {[...activeLicensesMenu.col1, ...activeLicensesMenu.col2, ...activeLicensesMenu.col3].map((license) => (
                              <button
                                key={license}
                                onClick={() => handleServiceClick(license, "Licenses")}
                                className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full uppercase"
                              >
                                {license}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* GST MOBILE */}
                        {item.type === "dropdown-gst" && (
                          <div className="space-y-1 text-xs pl-1">
                            {gstDropdownItems.map((gstItem) => (
                              <button
                                key={gstItem}
                                onClick={() => handleServiceClick(gstItem, "GST Advisory")}
                                className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                              >
                                {gstItem}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* KNOWLEDGE BASE MOBILE */}
                        {item.type === "dropdown-knowledge" && (
                          <div className="space-y-1 text-xs pl-1">
                            {knowledgeBaseDropdownItems.map((kb) => (
                              <Link
                                key={kb.name}
                                href={kb.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-left text-slate-600 hover:text-[#0E173C] hover:font-bold py-0.5 w-full"
                              >
                                {kb.name}
                              </Link>
                            ))}
                          </div>
                        )}

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Footer CTA */}
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  openServiceApplyModal({ serviceTitle: "Advisory Strategy Consultation", category: "Advisory" });
                }}
                className="w-full bg-[#0E173C] hover:bg-[#162254] text-white py-3 text-xs font-bold uppercase tracking-wider rounded-md text-center shadow-md cursor-pointer transition-colors"
              >
                Book Free Consultation &rarr;
              </button>
              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <span>Direct Helpline:</span>
                <a href={`tel:${phone}`} className="font-bold text-[#0E173C]">{phone}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
