import { PageHero } from "@/components/layout/PageHero";
import { PricingCard } from "@/components/ui/PricingCard";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllPricingPlans, getPageContent } from "@/lib/cms";

export async function generateMetadata() {
  return await getPageMetadata("pricing");
}

const fallbackPlans = [
  {
    tier: "Starter Plan",
    price: "₹4,999",
    period: "One-time",
    features: [
      { text: "Startup India DPIIT Recognition", included: true },
      { text: "MSME Udyam Registration", included: true },
      { text: "Government Scheme Eligibility Report", included: true },
      { text: "Dedicated Consultant Support", included: true },
      { text: "Pitch Deck & Financial Modeling", included: false },
      { text: "Incubator Presentation Coaching", included: false },
    ],
    isPopular: false,
  },
  {
    tier: "Growth Accelerator",
    price: "₹14,999",
    period: "One-time",
    features: [
      { text: "All Starter Plan Features", included: true },
      { text: "Startup India Seed Fund (SISFS) Application", included: true },
      { text: "Professional 12-Slide Pitch Deck Prep", included: true },
      { text: "3-Year Financial Model & Valuation Sheet", included: true },
      { text: "Incubator Matching & Pitch Rehearsals", included: true },
      { text: "Post-Sanction Compliance Guidance", included: true },
    ],
    isPopular: true,
  },
  {
    tier: "Enterprise / Scale",
    price: "₹29,999",
    period: "One-time",
    features: [
      { text: "Complete Pvt Ltd Company Incorporation", included: true },
      { text: "High-Value Grant Applications (RKVY / Textile / Samridh)", included: true },
      { text: "Comprehensive Detailed Project Report (DPR)", included: true },
      { text: "Direct VC & Angel Network Outreach", included: true },
      { text: "1-on-1 Virtual CFO Advisory", included: true },
      { text: "Priority 24/7 WhatsApp Hotline", included: true },
    ],
    isPopular: false,
  },
];

export default async function PricingPage() {
  const cmsPlans = getAllPricingPlans();
  const plans = cmsPlans.length > 0 
    ? cmsPlans.map((p: any) => ({
        tier: p.tier_name || p.tier,
        price: p.price,
        period: p.period,
        features: p.features || [],
        isPopular: Boolean(p.is_popular ?? p.isPopular)
      }))
    : fallbackPlans;

  const cmsPage = getPageContent("pricing", {});
  const heroTitle = cmsPage.hero?.title || "Pricing Plans";

  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "VenturesNodes Pricing",
    "description": "Affordable and transparent pricing plans for startup consultation and services.",
    "url": "https://venturesnodes.com/pricing"
  };

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={pricingSchema} />
      <PageHero title={heroTitle} />
      
      <section className="section-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Pricing Tables</span>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary font-heading uppercase tracking-tight mb-8">
              Transparent <span className="text-primary">Pricing</span> Packages
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We offer structured consulting packages designed to meet the unique stages of Indian startups and MSMEs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12 py-10">
            {plans.map((plan: any, idx: number) => (
              <PricingCard key={idx} {...plan} index={idx} />
            ))}
          </div>

          {/* Enterprise Lead Magnet Consultation Banner */}
          <div className="mt-20 p-8 sm:p-12 bg-gradient-to-r from-secondary via-[#081224] to-secondary rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10 text-white shadow-xl">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2 block font-heading">
                Tailored Advisory Mandates
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Need a Custom Scheme Retainer or DPR Architecture?
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed font-body">
                For growing ventures, manufacturing units, and Section 8 non-profits, our advisors prepare tailored Detailed Project Reports (DPRs) and guide you through state subsidy applications.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a 
                href="/contact" 
                className="btn-primary py-3.5 px-6 text-xs sm:text-sm font-bold !rounded-xl shadow-lg shadow-primary/25 whitespace-nowrap"
              >
                Request Custom Proposal &rarr;
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20need%20a%20custom%20advisory%20proposal%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold transition-all whitespace-nowrap shadow-md shadow-emerald-500/20"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
      <CustomBlocksRenderer blocks={cmsPage?.custom_blocks} />
    </main>
  );
}
