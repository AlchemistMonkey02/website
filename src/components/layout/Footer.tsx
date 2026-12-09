"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck, Download } from "lucide-react";

interface FooterProps {
  settings?: {
    logoImage?: string;
    logoText?: string;
    logoTextHighlight?: string;
    address?: string;
    phone?: string;
    email?: string;
    footerDescription?: string;
    copyrightText?: string;
    disclaimer?: string;
    social_linkedin?: string;
    social_twitter?: string;
    social_instagram?: string;
    social_facebook?: string;
    social_youtube?: string;
  } | null;
  footerConfig?: {
    servicesLinks?: Array<{ name: string; href: string }>;
    popularSchemesLinks?: Array<{ name: string; href: string }>;
    companyLinks?: Array<{ name: string; href: string }>;
  } | null;
}

const SERVICES_LINKS = [
  { name: "Registration", href: "/startup-registration" },
  { name: "Finance & Funding", href: "/funding" },
  { name: "Certifications", href: "/knowledge-base/business-certifications" },
  { name: "Branding", href: "/ecommerce-marketplaces/brand-registry-trademark-filing" },
  { name: "Operations", href: "/it-ai-solutions/erp-crm-software-solutions" },
  { name: "Legal & CA", href: "/direct-taxation" },
  { name: "MSME Benefits", href: "/knowledge-base/msme-benefits" },
  { name: "IPO & Valuation", href: "/knowledge-base/angel-tax-valuation-advisory" }
];

const POPULAR_SCHEMES_LINKS = [
  { name: "PMEGP", href: "/funding/pmegp-scheme" },
  { name: "Mudra Loan", href: "/funding/pmmy-scheme" },
  { name: "CGTMSE", href: "/funding/cgtmse-scheme" },
  { name: "Startup India", href: "/startup-registration/startup-india-registration" },
  { name: "Stand-Up India", href: "/funding" },
  { name: "CLCSS / ZED", href: "/funding/zed-certification" },
  { name: "NIDHI Schemes", href: "/funding/seed-fund" }
];

const COMPANY_LINKS = [
  { name: "About", href: "/about" },
  { name: "Why Choose Us", href: "/why-choose-us" },
  { name: "Success Stories", href: "/projects" },
  { name: "VenturesNodes Insights", href: "/knowledge-base" },
  { name: "Blogs", href: "/blog" },
  { name: "Business Suchna", href: "/knowledge-base" },
  { name: "Careers", href: "/contact" },
  { name: "Contact", href: "/contact" },
  { name: "Case Studies", href: "/projects" }
];

export const Footer = ({ settings, footerConfig }: FooterProps) => {
  const servicesLinks = footerConfig?.servicesLinks && footerConfig.servicesLinks.length > 0 ? footerConfig.servicesLinks : SERVICES_LINKS;
  const popularSchemesLinks = footerConfig?.popularSchemesLinks && footerConfig.popularSchemesLinks.length > 0 ? footerConfig.popularSchemesLinks : POPULAR_SCHEMES_LINKS;
  const companyLinks = footerConfig?.companyLinks && footerConfig.companyLinks.length > 0 ? footerConfig.companyLinks : COMPANY_LINKS;
  const address = settings?.address || "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020";
  const phone = settings?.phone || "+91 70231 49122";
  const email = settings?.email || "Contact@venturesnodes.com";
  const logoImage = settings?.logoImage || "/logo.png";
  const logoText = settings?.logoText || "Ventures ";
  const logoHighlight = settings?.logoTextHighlight || "Nodes";
  const description = settings?.footerDescription || "VenturesNodes is India's premier MSME and startup business consulting firm, guiding entrepreneurs through registrations, government schemes, non-dilutive seed grants, and bank-grade DPR preparation.";
  const copyright = settings?.copyrightText || `© ${new Date().getFullYear()} VenturesNodes. All rights reserved.`;
  const disclaimer = settings?.disclaimer || "VenturesNodes is an independent business consultancy service provider specializing in MSME and startup consultation. We are not associated or in collaboration with any Government/Non-Government Agency / Institutions / Organisation / Department. For service payments, please ensure all transactions are made directly to our official company account.";

  const linkedin = settings?.social_linkedin || "https://linkedin.com/company/venturesnodes";
  const twitter = settings?.social_twitter || "https://twitter.com/venturesnodes";
  const instagram = settings?.social_instagram || "https://instagram.com/venturesnodes";
  const facebook = settings?.social_facebook || "https://facebook.com/venturesnodes";
  const youtube = settings?.social_youtube || "https://youtube.com/@venturesnodes";

  return (
    <footer 
      className="bg-[#0E173C] text-white pt-20 pb-8 overflow-hidden relative border-t border-white/15"
    >
      <div className="container-custom relative z-10">
        
        {/* Main 4-Column Grid (Brand + 3 Navigation Columns from Screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16 pb-12 border-b border-white/15">

          {/* Column 1: Brand & Contact Info (span 4) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2">
              {logoImage && (
                <Image 
                  src={logoImage} 
                  alt="VenturesNodes Logo" 
                  width={140}
                  height={40}
                  className="h-10 w-auto object-contain brightness-0 invert" 
                />
              )}
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                {logoText}<span className="text-white underline decoration-white/30 decoration-2 underline-offset-4">{logoHighlight}</span>
              </span>
            </Link>

            <p className="text-white/80 text-sm leading-relaxed font-body pr-4">
              {description}
            </p>

            {/* Direct Contact Points */}
            <div className="space-y-3 pt-2 text-xs sm:text-sm text-white/90 font-body">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-1" />
                <span className="leading-snug text-white/90">{address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <a href={`tel:${phone}`} className="hover:text-white transition text-white/90">{phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition text-white/90">{email}</a>
              </div>
            </div>

            {/* Social Media Handles */}
            <div className="pt-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-white/80 font-heading mb-3">
                Follow Us
              </div>
              <div className="flex items-center gap-2.5">
                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
                {twitter && (
                  <a
                    href={twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X Twitter"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition shadow-sm"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                )}
                {instagram && (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                )}
                {facebook && (
                  <a
                    href={facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                )}
                {youtube && (
                  <a
                    href={youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Our Services (matching user screenshot) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-base font-bold font-heading text-white tracking-wide">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5 text-white/80 text-sm font-body">
              {servicesLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-white hover:translate-x-0.5 transition-all inline-block">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Popular Schemes (matching user screenshot) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-base font-bold font-heading text-white tracking-wide">
              Popular Schemes
            </h3>
            <ul className="flex flex-col gap-2.5 text-white/80 text-sm font-body">
              {popularSchemesLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-white hover:translate-x-0.5 transition-all inline-block">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link 
                  href="/services" 
                  className="font-bold text-white hover:underline inline-flex items-center gap-1 transition-colors font-heading text-sm"
                >
                  <span>View All Schemes</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company (matching user screenshot) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-base font-bold font-heading text-white tracking-wide">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5 text-white/80 text-sm font-body">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-white hover:translate-x-0.5 transition-all inline-block">
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="/uploads/venturesnodes_service_guide.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 hover:text-white transition-colors inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  <span>Company Profile (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer & Transparency Notice */}
        <div className="pb-8 border-b border-white/15 text-[11px] leading-relaxed text-white/75 font-body">
          <div className="flex items-start gap-2 max-w-5xl">
            <ShieldCheck className="w-4 h-4 text-white shrink-0 mt-0.5" />
            <span>{disclaimer}</span>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/75 font-body">
          <p>{copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/legal/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/legal/terms-conditions" className="hover:text-white transition">Terms &amp; Conditions</Link>
            <Link href="/legal/refund-policy" className="hover:text-white transition">Refund Policy</Link>
            <Link href="/location/jaipur" className="hover:text-white transition">Jaipur Office</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
