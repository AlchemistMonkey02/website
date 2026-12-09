import { notFound } from "next/navigation";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceApplyTrigger } from "@/components/sections/ServiceApplyTrigger";
import { ServiceKnowMoreTrigger } from "@/components/sections/ServiceKnowMoreTrigger";
import { startupRegistrations } from "@/data/startupRegistrations";
import {
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  FileText,
  PhoneCall,
  ArrowRight,
  Clock,
  Users,
  Award,
  Layers,
} from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = startupRegistrations.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found | VenturesNodes" };

  return {
    title: `${service.title} | Startup Registration | VenturesNodes`,
    description: service.description.slice(0, 160),
    openGraph: {
      title: `${service.title} | VenturesNodes`,
      description: service.description.slice(0, 160),
      images: [service.image || "/logo.png"],
    },
  };
}

export function generateStaticParams() {
  return startupRegistrations.map((s) => ({
    slug: s.slug,
  }));
}

export default async function StartupRegistrationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = startupRegistrations.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = startupRegistrations
    .filter((s) => s.slug !== slug)
    .slice(0, 4);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: "VenturesNodes",
      url: "https://venturesnodes.com",
    },
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-28 sm:pt-32 pb-20">
      <JsonLd data={serviceSchema} />

      {/* Top Navy Hero Section */}
      <section className="bg-[#0E173C] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/70 mb-6 font-medium">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <Link
              href="/startup-registration"
              className="hover:text-white transition-colors"
            >
              Startup Registration
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-white font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-white/90 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Startup Registration &amp; Incorporation</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black font-heading tracking-tight leading-[1.12] mb-4">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mb-8">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <ServiceApplyTrigger
                  serviceData={{
                    serviceTitle: service.title,
                    serviceSlug: service.slug,
                    category: "Startup Registration",
                  }}
                  className="inline-flex items-center gap-2 bg-white text-[#0E173C] hover:bg-slate-100 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" />
                </ServiceApplyTrigger>

                <ServiceKnowMoreTrigger
                  serviceData={{
                    title: service.title,
                    slug: service.slug,
                    category: "Startup Registration",
                    subtitle: service.timeline,
                    description: service.description,
                  }}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Quick Overview</span>
                </ServiceKnowMoreTrigger>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                      Estimated Timeline
                    </p>
                    <p className="text-sm font-bold text-white">
                      {service.timeline}
                    </p>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                  <Users className="w-5 h-5 text-white/80 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-white/60">
                      Ideal For
                    </p>
                    <p className="text-sm font-semibold text-white/95">
                      {service.idealFor}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Deliverables */}
            <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0E173C] text-white flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-heading text-[#0E173C]">
                    Key Deliverables &amp; Benefits
                  </h2>
                  <p className="text-xs text-slate-500">
                    Complete end-to-end registration package
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0E173C] shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents Required */}
            <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0E173C] text-white flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-heading text-[#0E173C]">
                    Documents Required
                  </h2>
                  <p className="text-xs text-slate-500">
                    Keep these digital copies ready for fast filing
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {service.documentsRequired.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-sm text-slate-700"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#0E173C] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4-Step Process */}
            <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0E173C] text-white flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold font-heading text-[#0E173C]">
                    Incorporation Process
                  </h2>
                  <p className="text-xs text-slate-500">
                    Transparent milestone-driven execution
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.steps.map((step, index) => (
                  <div
                    key={step}
                    className="p-5 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <span className="inline-block text-[11px] font-mono font-bold text-[#0E173C]/60 uppercase mb-1.5">
                      Step 0{index + 1}
                    </span>
                    <p className="text-sm font-bold text-[#0E173C] leading-snug">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#0E173C] text-white rounded-2xl p-7 shadow-lg sticky top-28">
              <h3 className="text-xl font-bold font-heading mb-2">
                Ready to Register?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
                Speak with our CA &amp; CS advisory team for {service.title}{" "}
                incorporation, tax structuring, and post-setup compliance.
              </p>

              <ServiceApplyTrigger
                serviceData={{
                  serviceTitle: service.title,
                  serviceSlug: service.slug,
                  category: "Startup Registration",
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#0E173C] hover:bg-slate-100 font-bold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer mb-4"
              >
                <span>Start {service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </ServiceApplyTrigger>

              <a
                href="tel:+917023149122"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm px-5 py-3 rounded-xl transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>+91 70231 49122</span>
              </a>

              {/* Related Registrations */}
              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60 mb-3">
                  Other Registrations
                </p>
                <div className="space-y-2">
                  {relatedServices.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/startup-registration/${rel.slug}`}
                      className="flex items-center justify-between text-xs sm:text-sm text-white/85 hover:text-white py-1.5 transition-colors"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white/50" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
