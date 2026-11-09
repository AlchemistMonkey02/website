import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { getAllServices, getServiceBySlug } from "@/lib/cms";
import { ServiceApplyTrigger } from "@/components/sections/ServiceApplyTrigger";
import { ServiceKnowMoreTrigger } from "@/components/sections/ServiceKnowMoreTrigger";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  PhoneCall, 
  ArrowRight, 
  Clock, 
  TrendingUp, 
  Award, 
  HelpCircle, 
  Layers,
  Landmark,
  Share2,
  Download
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service: any = getServiceBySlug(slug) || servicesData[slug];
  if (!service) return { title: "Service Not Found | VenturesNodes" };

  return {
    title: `${service.title} | VenturesNodes`,
    description: service.description ? service.description.slice(0, 160) : "Expert startup consulting and scheme advisory from VenturesNodes.",
    openGraph: {
      title: `${service.title} | VenturesNodes`,
      description: service.description ? service.description.slice(0, 160) : "Expert startup consulting from VenturesNodes.",
      images: [service.image || "/logo.png"],
    }
  };
}

export function generateStaticParams() {
  const allCmsServices = getAllServices();
  const slugs = new Set([...Object.keys(servicesData), ...allCmsServices.map((s: any) => s.slug)]);
  return Array.from(slugs).map((slug) => ({
    slug: slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service: any = getServiceBySlug(slug) || servicesData[slug];

  if (!service) {
    notFound();
  }

  const allServices = getAllServices();
  const relatedServices = allServices
    .filter((s: any) => s.slug !== slug && (s.category === service.category || !service.category))
    .slice(0, 4);

  // Normalize benefits (with high-value defaults if empty)
  const benefitsList = (service.benefits && service.benefits.length > 0)
    ? service.benefits.map((b: any) => typeof b === 'string' ? { title: b, description: "" } : b)
    : [
        { title: "Direct Grant & Sanction Access", description: "Direct capital disbursement under official non-dilutive government guidelines." },
        { title: "Zero Equity Dilution", description: "Maintain 100% founder ownership while securing non-repayable central capital." },
        { title: "Dedicated Advisory Specialist", description: "One-on-one handholding from preliminary documentation through final committee approval." },
        { title: "Institutional Compliance", description: "Statutory documentation, audit-ready projections, and committee mock presentations." }
      ];

  // Normalize features (with high-value defaults if empty)
  const featuresList = (service.features && service.features.length > 0)
    ? service.features.map((f: any) => typeof f === 'string' ? { title: f, desc: "" } : f)
    : [
        { title: "Scheme Feasibility & Gap Audit", desc: "Thorough audit of your entity classification, stage of innovation, and scheme eligibility." },
        { title: "Pitch Deck & Financial Modeling", desc: "Institutional 3-year milestone model, unit economics, and use-of-funds roadmap." },
        { title: "Government Portal Filing", desc: "Accurate submission on official nodal agency portals ensuring zero rejection on technical grounds." },
        { title: "Presentation & Committee Defense", desc: "Expert guidance for evaluation committee pitch drills and query defense." }
      ];

  // Normalize process steps
  const processSteps = typeof service.process === 'string' && service.process.trim().length > 0
    ? service.process.split(' -> ').map((s: string) => s.trim())
    : ["Eligibility Audit & KYC", "Project Report & DPR Drafting", "Official Portal Submission", "Committee Presentation & Grant Sanction"];

  // Normalize FAQs (with high-value defaults if empty)
  const faqsList = (service.faqs && service.faqs.length > 0)
    ? service.faqs
    : [
        {
          question: `Who is eligible to apply for ${service.title}?`,
          answer: "Early-stage founders, registered MSMEs, LLPs, and Private Limited companies looking for non-dilutive grants, institutional compliance, or growth advisory are eligible. VenturesNodes provides a free pre-screening to verify your fit."
        },
        {
          question: `How long does the ${service.title} process take?`,
          answer: "Depending on the scheme and department, applications typically take between 15 to 45 business days. Our consultants handhold your submission from initial paperwork to final grant sanction."
        },
        {
          question: "Are there any hidden costs or equity requirements?",
          answer: "No. VenturesNodes operates with complete transparency. For government grant schemes, the capital disbursed to your business is 100% non-dilutive."
        },
        {
          question: "What documents are required to begin the advisory process?",
          answer: "We typically require Certificate of Incorporation / Udyam Certificate, Director KYC (PAN & Aadhaar), company bank statement, and a brief business summary. Our advisory team will assist in preparing all missing documents."
        }
      ];

  const documentsList = (service.documents && service.documents.length > 0)
    ? service.documents
    : [
        "Certificate of Incorporation / Udyam Certificate",
        "PAN & Aadhaar Cards of Founders / Directors",
        "Company Bank Account Details & Cancelled Cheque",
        "Investor-Grade Pitch Deck & Executive Summary",
        "3-Year Milestone Model & Use-of-Funds Projection",
        "DPIIT Recognition Certificate (if applicable)"
      ];

  // Fallback Brochure PDF URL and Title with official guidelines
  const brochureUrl = service.brochure_pdf_url || (slug === 'seed-fund'
    ? '/uploads/startup_india_seed_fund_brochure.pdf'
    : '/uploads/venturesnodes_service_guide.pdf');
  const brochureTitle = service.brochure_pdf_name || (slug === 'seed-fund'
    ? 'Startup India Seed Fund Scheme (SISFS) Official Guidelines & Brochure'
    : `${service.title} - Official Guidelines & Service Brochure`);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.description || "Expert startup consulting and scheme advisory from VenturesNodes.",
    "provider": {
      "@type": "Organization",
      "name": "VenturesNodes",
      "url": "https://venturesnodes.com"
    },
    "serviceType": service.category || "Consulting",
    "areaServed": "IN",
    "url": `https://venturesnodes.com/services/${slug}`
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800 antialiased selection:bg-primary/20 selection:text-primary">
      <JsonLd data={serviceSchema} />

      {/* Hero Section */}
      <section className="relative pt-52 sm:pt-56 lg:pt-60 pb-16 md:pb-20 bg-gradient-to-b from-secondary via-[#09102A] to-[#050A1C] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none"></div>
        
        <div className="container-custom relative z-10 max-w-7xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-400 mb-8 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="text-primary truncate" data-cms-field="service_breadcrumb">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-blue-300 border border-primary/30 shadow-sm" data-cms-field="service_subtitle">
                  <Sparkles className="w-3.5 h-3.5" />
                  {service.subtitle || "DPIIT Verified Scheme"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Dedicated 1-on-1 Guidance
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  <Award className="w-3.5 h-3.5 text-primary" /> Pan-India Advisory
                </span>
              </div>

              {/* Service Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-[1.15] mb-5" data-cms-field="service_title">
                {service.title}
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg md:text-xl text-slate-300 font-body leading-relaxed max-w-3xl mb-8" data-cms-field="service_lead">
                {service.description ? service.description.slice(0, 220) + (service.description.length > 220 ? '...' : '') : "End-to-end consulting, grant application structuring, and investor-readiness support by VenturesNodes."}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <ServiceApplyTrigger
                  serviceData={{
                    serviceTitle: service.title,
                    serviceSlug: slug,
                    pricing: service.pricing || service.subtitle,
                    category: service.category
                  }}
                  className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-4 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" /> Apply for this Service
                </ServiceApplyTrigger>
                <Link 
                  href="/eligibility" 
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                >
                  <TrendingUp className="w-4 h-4 text-primary" /> Check Grant Eligibility
                </Link>
              </div>
            </div>

            {/* Quick Spec Matrix Card */}
            <div className="lg:col-span-4">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
                  <Landmark className="w-4 h-4" /> Scheme Specifications
                </h3>
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-slate-400">Funding / Value:</span>
                    <span className="font-bold text-white text-right" data-cms-field="service_pricing">{service.pricing || service.subtitle || "Up to ₹50 Lakhs"}</span>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-slate-400">Processing Window:</span>
                    <span className="font-bold text-emerald-400">15 - 45 Business Days</span>
                  </div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-slate-400">Eligible Entities:</span>
                    <span className="font-bold text-white">Pvt Ltd, LLP, MSME</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Consultancy Mode:</span>
                    <span className="font-bold text-blue-300">1-on-1 Dedicated Advisor</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-12 md:py-20">
        <div className="container-custom max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Main Column (8 Cols) */}
            <div className="lg:col-span-8 space-y-12">

              {/* Service Featured Banner Image */}
              {service.image && (
                <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-white">
                  <div className="relative aspect-[16/9] w-full">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Comprehensive Overview Card */}
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200/80">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-[2px] bg-primary"></span>
                  <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Program Overview</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-secondary mb-6 leading-tight">
                  About {service.title}
                </h2>
                <div className="text-slate-600 text-base md:text-lg leading-relaxed space-y-4 font-body">
                  <p className="whitespace-pre-line" data-cms-field="service_description">
                    {service.description}
                  </p>
                </div>

                {/* Unhighlighted Text-Style Clickable 'Know More' Button: changes color on hover, opens modal on click */}
                <div className="pt-5 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <ServiceKnowMoreTrigger
                    serviceData={{
                      title: service.title,
                      subtitle: service.subtitle,
                      description: service.description,
                      pdfUrl: brochureUrl,
                      pdfName: brochureTitle,
                      pricing: service.pricing || service.subtitle,
                      category: service.category,
                      slug: slug,
                      documents: documentsList
                    }}
                    className="group/km inline-flex items-center gap-2 text-sm sm:text-base font-bold text-primary hover:text-secondary transition-colors duration-200 cursor-pointer"
                  >
                    <span className="underline underline-offset-4 decoration-primary/40 group-hover/km:decoration-secondary">Know More</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/km:translate-x-1" />
                  </ServiceKnowMoreTrigger>
                </div>
              </div>

              {/* Key Deliverables / Features Grid */}
              {featuresList.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <span className="w-8 h-[2px] bg-primary"></span>
                    <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Core Deliverables</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-secondary mb-8">
                    What You Get with VenturesNodes
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {featuresList.map((feat: any, idx: number) => (
                      <div 
                        key={idx}
                        className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col"
                      >
                        <div className="w-10 h-10 rounded-xl bg-sky-50 text-primary flex items-center justify-center font-bold mb-4">
                          0{idx + 1}
                        </div>
                        <h4 className="font-heading font-bold text-secondary text-lg mb-2">
                          {feat.title}
                        </h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {feat.desc || "Comprehensive support and advisory deliverables tailored to statutory guidelines."}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Benefits Bento Box */}
              {benefitsList.length > 0 && (
                <div className="bg-gradient-to-br from-[#0B254C] via-[#0E356D] to-[#0A2244] text-white rounded-3xl p-8 md:p-12 shadow-xl border border-blue-400/25">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2 block">
                    Strategic Advantages
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-8">
                    Key Benefits for Your Startup
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {benefitsList.map((ben: any, idx: number) => (
                      <div key={idx} className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <h5 className="font-bold text-white text-base mb-1">{ben.title}</h5>
                          {ben.description && (
                            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{ben.description}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step-by-Step Execution Process */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-8 h-[2px] bg-primary"></span>
                  <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Consultancy Roadmap</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-secondary mb-8">
                  Step-by-Step Approval Process
                </h3>

                <div className="space-y-4">
                  {processSteps.map((step: string, idx: number) => (
                    <div 
                      key={idx}
                      className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-5 hover:border-primary/40 transition-all"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center font-extrabold text-lg shrink-0 shadow-md shadow-primary/20">
                        0{idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-heading font-bold text-secondary text-base sm:text-lg mb-1">
                          {step}
                        </h4>
                        <p className="text-slate-500 text-xs sm:text-sm">
                          Handled directly by our senior grant specialists ensuring complete regulatory precision.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mandatory Documents Checklist */}
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200/80">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-primary" />
                  <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Documentation</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-secondary mb-6">
                  Documents Required to Apply
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {documentsList.map((doc: any, idx: number) => {
                    const docTitle = typeof doc === 'string' ? doc : (doc.title || doc.name);
                    return (
                      <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs sm:text-sm font-medium text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span>{docTitle}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200/80">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle className="w-4 h-4 text-primary" />
                  <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">FAQs</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-secondary mb-8">
                  Frequently Asked Questions
                </h3>

                <div className="space-y-4">
                  {faqsList.map((faq: any, idx: number) => (
                    <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/70">
                      <h4 className="font-heading font-bold text-secondary text-base mb-2">
                        {faq.question}
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom High-Converting Founder CTA Card */}
              <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-secondary via-[#0C1B2E] to-[#0A1626] text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
                    Zero Risk Advisory
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-4 leading-tight">
                    Ready to Apply for {service.title}?
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                    Let our certified grant and legal specialists evaluate your eligibility, prepare compliant documentation, and present your startup to institutional committees.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <ServiceApplyTrigger 
                      serviceData={{
                        serviceTitle: service.title,
                        serviceSlug: slug,
                        pricing: service.pricing || service.subtitle,
                        category: service.category
                      }}
                      className="btn-primary px-7 py-4 text-sm font-bold rounded-xl shadow-lg shadow-primary/25 cursor-pointer"
                    >
                      Book Free Consultation &rarr;
                    </ServiceApplyTrigger>
                    <a 
                      href="tel:+917023149122" 
                      className="px-6 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center gap-2"
                    >
                      <PhoneCall className="w-4 h-4 text-primary" /> +91 70231 49122
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Sticky Sidebar (4 Cols) */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="sticky top-28 space-y-6">

                {/* Instant Application Card */}
                <div className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200/80">
                  <h4 className="font-heading font-bold text-secondary text-lg mb-2">
                    Apply for this Service
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    Connect with a senior consultant for a confidential 1-on-1 strategy call.
                  </p>

                  <ServiceApplyTrigger 
                    serviceData={{
                      serviceTitle: service.title,
                      serviceSlug: slug,
                      pricing: service.pricing || service.subtitle,
                      category: service.category
                    }}
                    className="block text-center w-full py-3.5 px-4 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-primary/25 mb-4 cursor-pointer"
                  >
                    Schedule Free Consultation &rarr;
                  </ServiceApplyTrigger>

                  <a 
                    href={`https://api.whatsapp.com/send?phone=917023149122&text=${encodeURIComponent(`Hi VenturesNodes, I want to apply for ${service.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm"
                  >
                    <span>💬 Chat on WhatsApp</span>
                  </a>
                </div>

                {/* Know More & Guidelines Card in Sidebar */}
                <div className="bg-gradient-to-br from-slate-900 to-secondary text-white rounded-3xl p-6 border border-white/10 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 text-[#38BDF8] flex items-center justify-center font-extrabold text-xs shadow-md">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-300 block">Scheme Blueprint</span>
                      <h4 className="font-heading font-bold text-white text-sm line-clamp-1" id="sidebar-pdf-brochure-heading">
                        {brochureTitle}
                      </h4>
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed mb-4">
                    Explore eligibility criteria, funding disbursement phases, and download official PDF guidelines.
                  </p>
                  <ServiceKnowMoreTrigger
                    serviceData={{
                      title: service.title,
                      subtitle: service.subtitle,
                      description: service.description,
                      pdfUrl: brochureUrl,
                      pdfName: brochureTitle,
                      pricing: service.pricing || service.subtitle,
                      category: service.category,
                      slug: slug,
                      documents: documentsList
                    }}
                    className="group/km inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-300 hover:text-white transition-colors duration-200 cursor-pointer pt-2"
                  >
                    <span className="underline underline-offset-4 decoration-blue-400/50 group-hover/km:decoration-white">Know More & Download PDF</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/km:translate-x-1" />
                  </ServiceKnowMoreTrigger>
                </div>

                {/* Free Eligibility Assessment Card */}
                <div className="bg-gradient-to-br from-slate-900 to-secondary text-white rounded-3xl p-7 shadow-xl">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                    <TrendingUp className="w-4 h-4" /> Instant Assessment
                  </div>
                  <h4 className="font-heading font-bold text-lg text-white mb-2 leading-snug">
                    Are You Eligible for Grants & Subsidies?
                  </h4>
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">
                    Answer 4 quick questions to get an automated grant feasibility report from our advisory algorithm.
                  </p>
                  <Link 
                    href="/eligibility" 
                    className="block text-center w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    Check Eligibility Now &rarr;
                  </Link>
                </div>

                {/* Related Services in Category */}
                {relatedServices.length > 0 && (
                  <div className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200/80">
                    <h4 className="font-heading font-bold text-secondary text-base uppercase tracking-wider mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary" /> Related Services
                    </h4>
                    <div className="space-y-3">
                      {relatedServices.map((rel: any) => (
                        <Link 
                          key={rel.slug} 
                          href={`/services/${rel.slug}`}
                          className="group block p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                        >
                          <div className="text-xs font-semibold text-primary mb-1">{rel.subtitle || "Govt Scheme"}</div>
                          <div className="text-sm font-bold text-secondary group-hover:text-primary transition-colors flex items-center justify-between">
                            <span>{rel.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Assurance Box */}
                <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-100/80 text-center">
                  <ShieldCheck className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-bold text-secondary text-xs uppercase tracking-wider mb-1">
                    VenturesNodes Assurance
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    100% Confidentiality & Data Security. No hidden costs. Certified DPIIT & Corporate Advisory.
                  </p>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </section>
      <CustomBlocksRenderer blocks={service.custom_blocks} />
    </main>
  );
}

// Fallback services dictionary for static rendering
const servicesData: Record<string, any> = {
  "agri-preneur-cohort": { title: "Agri-Preneur Cohort", subtitle: "Upto ₹20 Lakh Funding", description: "Specialized funding and mentorship for agricultural startups.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["Expert Mentorship", "Seed Funding", "Market Access"], features: [{title:"Agri-Tech Focus", desc:"Dedicated support for agricultural innovation."}], process: "Apply -> Pitch -> Get Funded" },
  "seed-fund": { title: "Seed Fund", subtitle: "Upto ₹25 Lakh Funding", description: "Early-stage financial support for startups under the Startup India Seed Fund Scheme (SISFS).", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["No collateral required", "Easy application process", "Fast disbursement"], features: [{title:"Early Stage Focus", desc:"Perfect for prototype development to market entry phase."}], process: "DPIIT Recognition -> Online Application -> Incubator Pitch -> Funding" },
  "rkvy-raftaar": { title: "RKVY RAFTAAR", subtitle: "Upto ₹50 Lakh Funding", description: "Remunerative Approaches for Agriculture and Allied Sectors Rejuvenation. A scheme to promote agri-entrepreneurship and agribusiness by providing financial support and nurturing the incubation ecosystem.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["High grant amount", "Government backing", "Incubation support"], features: [{title:"Agri-business Innovation", desc:"Specifically targeted at agriculture-based innovative businesses."}], process: "Application submission -> Committee Review -> Grant Approval" },
  "textile-grants": { title: "Textile Grants", subtitle: "Upto ₹2 Cr Funding", description: "Grants and subsidies designed specifically for the modernization and technological upgradation of the textile and jute industry in India.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["Massive capital funding", "Technological upgrade subsidy", "Export promotion"], features: [{title:"Textile Modernization", desc:"Financial assistance for upgrading power looms and machinery."}], process: "Detailed Project Report -> Application -> Inspection -> Disbursement" },
  "cgtmse-scheme": { title: "CGTMSE Scheme", subtitle: "Upto ₹40 Lakh Loan", description: "Credit Guarantee Fund Trust for Micro and Small Enterprises provides collateral-free credit to the micro and small enterprise sector.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["Collateral-free business loan", "Low interest rates", "High approval rate"], features: [{title:"Credit Guarantee", desc:"Government stands as the guarantor for your business loan."}], process: "Bank Application Preparation -> Loan Sanction -> CGTMSE Approval" },
  "samridh-scheme": { title: "Samridh Scheme", subtitle: "Upto ₹25 Lakh Funding", description: "Startup Accelerators of MeitY for Product Innovation, Development and growth to support IT based startups to scale their products.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["IT sector focus", "Accelerator matching", "Market access support"], features: [{title:"Software & IT Ecosystem", desc:"Dedicated for software product startups looking for acceleration."}], process: "MeitY Portal Application -> Selection by Accelerator -> Fund Disbursement" },
  "pmmy-scheme": { title: "PMMY Scheme", subtitle: "Upto ₹50 Lakh Loan", description: "Pradhan Mantri Mudra Yojana for non-corporate, non-farm small/micro enterprises to provide them with easy credit.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["Shishu, Kishore, Tarun loan categories", "Easy access to working capital"], features: [{title:"Micro-finance Priority", desc:"Best suited for small vendors, traders, and service providers."}], process: "Business Plan Prep -> Bank Branch Visit -> Loan Sanction" },
  "pmegp-scheme": { title: "PMEGP Scheme", subtitle: "Upto ₹40 Lakh Loan", description: "Prime Minister's Employment Generation Programme is a credit-linked subsidy scheme to generate employment opportunities.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop", benefits: ["Government margin money subsidy attached", "Employment generation focus"], features: [{title:"Manufacturing & Service Focus", desc:"Ideal for setting up new micro-enterprise projects."}], process: "Online Application -> KVIC/DIC Approval -> Bank Sanction -> Subsidy Claim" },
  "startup-india": { title: "Startup India Registration", subtitle: "DPIIT Recognition", description: "Get recognized by Startup India and unlock access to grants, incubators, and government support like tax exemptions.", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop", benefits: ["Tax Exemption", "Easy Patent Filing", "Government Tenders"], features: [{title:"Official Recognition", desc:"Get your startup officially certified by the government."}], process: "Document Prep -> DPIIT Submission -> Certificate Issuance" },
  "udyam-registration": { title: "MSME Udyam Registration", subtitle: "MSME Recognition", description: "Register your business as an MSME to access collateral-free loans, subsidies, and government tender priority.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop", benefits: ["Collateral Free Loans", "Subsidy on Patents", "Protection against delayed payments"], features: [{title:"MSME Benefits", desc:"Unlock a host of state and central government incentives."}], process: "Aadhaar Verification -> Udyam Portal Submission -> Certificate Generation" }
};
