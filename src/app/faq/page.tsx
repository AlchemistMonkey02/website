import { PageHero } from "@/components/layout/PageHero";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllFaqs, getPageContent } from "@/lib/cms";
import Link from "next/link";
import { ArrowRight, HelpCircle, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import { Faq3DCharacter } from "@/components/ui/Faq3DCharacter";

export async function generateMetadata() {
  return await getPageMetadata("faq");
}

const fallbackFaqs = [
  {
    question: "What types of business structures can I register with VenturesNodes?",
    answer: "We provide end-to-end registration services for Private Limited Companies (Pvt Ltd), Limited Liability Partnerships (LLP), One Person Companies (OPC), Section 8 Companies (NGOs), Partnership Firms, and Sole Proprietorships. Our expert consultants handle all DSC, DIN, name approvals, and SPICe+ Ministry filings."
  },
  {
    question: "How does VenturesNodes help in securing startup government funding like the Seed Fund Scheme?",
    answer: "We assist startups in obtaining DPIIT Recognition, drafting detailed project reports (DPRs), preparing pitch decks, choosing appropriate government schemes (like the Startup India Seed Fund, RKVY RAFTAAR, or Samridh Scheme), and navigating incubator presentation rounds successfully."
  },
  {
    question: "What is the RKVY RAFTAAR scheme, and is my agribusiness eligible?",
    answer: "RKVY RAFTAAR is a flagship government grant offering up to ₹20 Lakhs to ₹50 Lakhs for agribusinesses, agricultural startups, and allied activities. If your startup introduces innovation, smart farming, food tech, or post-harvest value addition, you are highly eligible! We guide you step-by-step from screening to grant sanction."
  },
  {
    question: "How long does it typically take to incorporate a Private Limited Company?",
    answer: "The entire incorporation process typically takes between 7 to 12 business days. This timeframe includes obtaining digital signatures (DSC), securing name approval via the MCA, and receiving the official Certificate of Incorporation (COI) along with PAN and TAN."
  },
  {
    question: "What are ZED and ISO Certifications, and why does my business need them?",
    answer: "ZED (Zero Defect Zero Effect) is an MSME rating certification indicating high manufacturing standards with minimal environmental footprint, unlocking substantial capital subsidies. ISO Certifications (like ISO 9001, 14001) demonstrate global operational quality. Both are crucial for bidding on government tenders and earning customer trust."
  },
  {
    question: "Do I need a commercial physical office address to register a company in India?",
    answer: "Yes, you must declare a registered office address during incorporation. However, it does not have to be commercial; you can legally use a residential address (like your home) with a recent utility bill and NOC, or set up a virtual office space with our assistance."
  }
];

export default async function FAQPage() {
  const cmsFaqs = getAllFaqs();
  const faqs = cmsFaqs.length > 0 ? cmsFaqs : fallbackFaqs;
  const cmsPage = getPageContent("faq", {});

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f: any) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  const heroTitle = cmsPage.hero?.title || "Frequently Asked Questions";

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <JsonLd data={faqSchema} />
      <PageHero title={heroTitle} />
      
      <section className="py-20 md:py-28 bg-white overflow-hidden border-t border-[#0E173C]/10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Visual Advisory Card with Pondering Character */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <Faq3DCharacter maxWidth="w-full max-w-[440px]" />

              {/* Direct Help Callout */}
              <div className="p-8 bg-[#0E173C] rounded-2xl text-white shadow-xl border border-[#0E173C]">
                <h3 className="font-heading text-xl font-bold mb-2 text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-white" />
                  Still Have Questions?
                </h3>
                <p className="text-white/80 text-sm mb-6 leading-relaxed font-body">
                  Our dedicated venture advisory team is ready to analyze your eligibility and guide you step-by-step.
                </p>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 bg-white text-[#0E173C] hover:bg-white/90 font-heading font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl transition-all shadow-md"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Accordion Side */}
            <div className="lg:col-span-7">
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0E173C]/5 border border-[#0E173C]/20 text-[#0E173C] text-xs font-semibold mb-3 tracking-wide uppercase font-heading">
                  <HelpCircle className="w-3.5 h-3.5 text-[#0E173C]" />
                  <span>Common Questions</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0E173C] font-heading tracking-tight mb-4">
                  Find Your Answers Here
                </h2>
                <p className="text-[#0E173C]/70 text-base leading-relaxed font-body">
                  Explore clear, verified answers to common questions regarding startup sovereign grants, SISFS, DPIIT recognition, and corporate compliance.
                </p>
              </div>
              
              <FAQAccordion items={faqs} />
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
