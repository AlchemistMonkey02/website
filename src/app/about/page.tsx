import { PageHero } from "@/components/layout/PageHero";
import { AboutExecutiveStory } from "@/components/sections/AboutExecutiveStory";
import { MissionVisionTarget } from "@/components/sections/MissionVisionTarget";
import { AboutManifesto } from "@/components/sections/AboutManifesto";
import { Benefits } from "@/components/sections/Benefits";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageContent } from "@/lib/cms";
import Link from "next/link";
import { ArrowRight, PhoneCall, MessageCircle } from "lucide-react";

export async function generateMetadata() {
  return await getPageMetadata("about");
}

export default async function AboutPage() {
  const cmsAbout = getPageContent("about", {});

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About VenturesNodes | Institutional Startup & MSME Advisory",
    "description": "VenturesNodes is a premier startup consultancy firm in Jaipur, Rajasthan, providing bank-grade DPR structuring, DPIIT recognition, central & state grant navigation, and incubator jury pitch coaching.",
    "url": "https://venturesnodes.com/about"
  };

  const aboutStoryData = {
    title: cmsAbout.story?.title || "Partner With Our Trusted Consultants Today.",
    subtitle: cmsAbout.story?.subtitle || "About Us",
    description: cmsAbout.story?.description || "At Advisor Consulting Company, we are a trusted business consulting firm dedicated to helping businesses thrive and reach their full potential. Our team of experienced consultants brings diverse industry knowledge and expertise in various business disciplines. We prioritize understanding",
    descriptionSecond: cmsAbout.story?.descriptionSecond || "your unique challenges and goals to deliver customized solutions tailored to your specific needs. We are committed to providing exceptional service, innovative strategies, and tangible results for our clients.",
    buttonText: cmsAbout.story?.buttonText || "About Us",
    mission: cmsAbout.story?.mission || "To empower startups and enterprises with strategic guidance, expert solutions, and the right resources to turn business opportunities into measurable progress.",
    vision: cmsAbout.story?.vision || "To become a trusted business advisory partner, helping entrepreneurs and enterprises build, grow, and scale sustainable businesses through innovation and strategic excellence.",
    headquarters: "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan 302020",
    features: cmsAbout.story?.features || [
      "55+ Central and State Government Scheme Frameworks Navigated",
      "Direct Alignment with 190+ Accredited Technology Business Incubators",
      "Bespoke Niti Aayog & Ministry-Compliant Detailed Project Reports (DPR)",
      "Strict 100% Non-Disclosure (NDA) and Intellectual Property Protection",
      "End-to-End Handholding from Pre-Screening to Tranche Disbursement",
      "Specialized Priority Routing for Tier-2, Tier-3 and Rural Innovators"
    ],
    mainImage: cmsAbout.story?.mainImage || "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200",
    pillarsBadge: cmsAbout.story?.pillarsBadge,
    pillarsTitle: cmsAbout.story?.pillarsTitle,
    pillars: cmsAbout.story?.pillars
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
      
      {/* 1. Executive Story (Partner With Our Trusted Consultants Today) */}
      <AboutExecutiveStory data={aboutStoryData} />

      {/* 2. Dual Mandate: Circle Cut in Half (Our Mission & Our Vision) */}
      <MissionVisionTarget 
        mission={aboutStoryData.mission}
        vision={aboutStoryData.vision}
        values={cmsAbout.story?.values}
        foundationBadge={cmsAbout.story?.foundationBadge}
        foundationTitle={cmsAbout.story?.foundationTitle}
        foundationSubtitle={cmsAbout.story?.foundationSubtitle}
      />

      {/* 3. Institutional Manifesto (What We Stand For vs What We Refuse) */}
      <AboutManifesto data={cmsAbout.manifesto} />

      {/* 4. Strategic Institutional Benefits */}
      <Benefits data={benefitsData} header={cmsAbout.benefitsHeader} />

      {/* 5. Institutional Founder Briefing Callout Section */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-200">
        <div className="container-custom">
          <div className="p-8 sm:p-12 lg:p-16 rounded-[32px] bg-[#0E173C] text-white shadow-2xl relative overflow-hidden border border-white/15">
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-white font-heading">
                  {cmsAbout.cta?.badge || "Confidential Founder Briefing • 100% NDA Protected"}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight">
                {cmsAbout.cta?.title || "Work With a Dedicated Startup & Scheme Advisory Desk"}
              </h2>

              <p className="text-white/80 text-sm sm:text-base leading-relaxed font-body">
                {cmsAbout.cta?.description || "Whether you are structuring your initial Private Limited incorporation, preparing for an Incubator Seed Management Committee (ISMC) jury defense, or evaluating your grant eligibility across central and state schemes, our senior partners are here to guide you with uncompromising precision."}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link 
                  href={cmsAbout.cta?.btnLink || cmsAbout.cta?.primaryBtnLink || "/contact"} 
                  className="bg-white text-[#0E173C] hover:bg-white/90 py-4 px-8 text-xs sm:text-sm font-bold !rounded-xl shadow-lg transition-all inline-flex items-center gap-2 font-heading"
                >
                  <PhoneCall className="w-4 h-4 text-[#0E173C]" />
                  <span>{cmsAbout.cta?.btnText || cmsAbout.cta?.primaryBtnText || "Schedule Executive Briefing"}</span>
                  <ArrowRight className="w-4 h-4 text-[#0E173C]" />
                </Link>
                <a 
                  href={cmsAbout.cta?.whatsappUrl || "https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20would%20like%20to%20schedule%20an%20executive%20founder%20briefing%20with%20your%20senior%20advisors."}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-2 font-heading"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{cmsAbout.cta?.whatsappText || "Chat on WhatsApp"}</span>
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
