import { PageHero } from "@/components/layout/PageHero";
import { AboutExecutiveStory } from "@/components/sections/AboutExecutiveStory";
import { AboutManifesto } from "@/components/sections/AboutManifesto";
import { AboutLeadership } from "@/components/sections/AboutLeadership";
import { Benefits } from "@/components/sections/Benefits";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageContent, getAllTeamMembers } from "@/lib/cms";
import Link from "next/link";
import { ArrowRight, PhoneCall, MessageCircle } from "lucide-react";

export async function generateMetadata() {
  return await getPageMetadata("about");
}

export default async function AboutPage() {
  const cmsAbout = getPageContent("about", {});
  const teamMembers = getAllTeamMembers();

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About VenturesNodes | Institutional Startup & MSME Advisory",
    "description": "VenturesNodes is a premier startup consultancy firm in Jaipur, Rajasthan, providing bank-grade DPR structuring, DPIIT recognition, central & state grant navigation, and incubator jury pitch coaching.",
    "url": "https://venturesnodes.com/about"
  };

  const aboutStoryData = {
    title: cmsAbout.story?.title || "Empowering Indian Startups Through Sovereign Capital & Rigorous Advisory",
    subtitle: cmsAbout.story?.subtitle || "Institutional Profile & Firm Genesis",
    description: cmsAbout.story?.description || "VenturesNodes was established with a singular mission: to provide Indian entrepreneurs with the institutional caliber of advisory, bank-grade financial engineering, and statutory compliance required to successfully access non-dilutive government capital and scale sustainable enterprises.",
    mission: cmsAbout.story?.mission || "To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding without surrendering promoter equity.",
    vision: cmsAbout.story?.vision || "To be India's most trusted executive startup advisory firm, recognized for research-driven DPR structuring, ethical transparency, and pan-India incubator alignment.",
    headquarters: "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan 302020",
    features: cmsAbout.story?.features || [
      "55+ Central and State Government Scheme Frameworks Navigated",
      "Direct Alignment with 190+ Accredited Technology Business Incubators",
      "Bespoke Niti Aayog & Ministry-Compliant Detailed Project Reports (DPR)",
      "Strict 100% Non-Disclosure (NDA) and Intellectual Property Protection",
      "End-to-End Handholding from Pre-Screening to Tranche Disbursement",
      "Specialized Priority Routing for Tier-2, Tier-3 and Rural Innovators"
    ],
    mainImage: cmsAbout.story?.mainImage || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
  };

  const benefitsData = cmsAbout.benefits || [
    { 
      title: "Bank-Grade Financial Engineering", 
      description: "Our chartered analysts build 3-5 year financial models, unit economics forecasts, and milestone budgets that withstand rigorous incubator scrutiny.", 
      icon: "briefcase" 
    },
    { 
      title: "Pan-India Institutional Reach", 
      description: "Direct liaison with 190+ accredited central and state technology business incubators across Rajasthan, Delhi-NCR, Karnataka, Maharashtra, and beyond.", 
      icon: "globe" 
    },
    { 
      title: "Founder Equity Preservation", 
      description: "Dedicated to non-dilutive sovereign capital (grants and subsidies) so you maintain 100% promoter control without unnecessary early equity loss.", 
      icon: "shield" 
    }
  ];

  const heroTitle = cmsAbout.hero?.title || "About VenturesNodes";

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={aboutSchema} />
      <PageHero title={heroTitle} />
      
      {/* 1. Executive Story & 4 Pillars of Excellence */}
      <AboutExecutiveStory data={aboutStoryData} />

      {/* 2. Institutional Manifesto (What We Stand For vs What We Refuse) */}
      <AboutManifesto />

      {/* 3. Executive Leadership & Advisory Council */}
      <AboutLeadership team={teamMembers} />

      {/* 4. Strategic Institutional Benefits */}
      <Benefits data={benefitsData} />

      {/* 5. Institutional Founder Briefing Callout Section */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-200">
        <div className="container-custom">
          <div className="p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[linear-gradient(135deg,#0493B1_0%,#0E173C_45%,#252122_100%)] text-white shadow-2xl relative overflow-hidden border border-[#0493B1]/30">
            <div className="absolute right-0 top-0 w-96 h-96 bg-[#0493B1]/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-sky-300 font-heading">
                  Confidential Founder Briefing &bull; 100% NDA Protected
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight">
                Work With a Dedicated Startup &amp; Scheme Advisory Desk
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-body">
                Whether you are structuring your initial Private Limited incorporation, preparing for an Incubator Seed Management Committee (ISMC) jury defense, or evaluating your grant eligibility across central and state schemes, our senior partners are here to guide you with uncompromising precision.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link 
                  href="/contact" 
                  className="btn-primary py-4 px-8 text-xs sm:text-sm font-bold !rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Schedule Executive Briefing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a 
                  href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20would%20like%20to%20schedule%20an%20executive%20founder%20briefing%20with%20your%20senior%20advisors."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-emerald-500/20 inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomBlocksRenderer blocks={cmsAbout.custom_blocks} />
    </main>
  );
}
