import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Incubation } from "@/components/sections/Incubation";
import { ServicePaths } from "@/components/sections/ServicePaths";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { IndustriesWeServe } from "@/components/sections/IndustriesWeServe";
import { LatestSchemesOpportunities } from "@/components/sections/LatestSchemesOpportunities";
import { OurApproach } from "@/components/sections/OurApproach";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Blog } from "@/components/sections/Blog";
import { FounderFaq } from "@/components/sections/FounderFaq";
import { FinalBookConsultation } from "@/components/sections/FinalBookConsultation";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageContent, getAllServices, getAllBlogPosts } from "@/lib/cms";

export async function generateMetadata() {
  return await getPageMetadata("home");
}

export default async function Home() {
  const cmsData = getPageContent("home", {});

  // Complete data for the home page as default fallback
  const allCmsServices = getAllServices();
  const allCmsBlogs = getAllBlogPosts();
  const servicesList = allCmsServices.length > 0 
    ? allCmsServices.map((s: { title: string; slug: string }) => ({ title: s.title, slug: s.slug }))
    : [
      { title: "Startup India Registration", slug: "startup-india" },
      { title: "MSME Udyam Registration", slug: "udyam-registration" },
      { title: "Private Limited Company", slug: "register-private-limited" },
      { title: "GST & Tax Advisory", slug: "gst-registered" },
      { title: "ISO Certifications", slug: "iso-certification" },
      { title: "Startup India Seed Fund", slug: "seed-fund" },
      { title: "RKVY RAFTAAR Grant", slug: "rkvy-raftaar" },
      { title: "Textile & Manufacturing Grants", slug: "textile-grants" },
      { title: "PMEGP Scheme", slug: "pmegp-scheme" },
      { title: "Samridh Scheme", slug: "samridh-scheme" },
      { title: "Pitch Deck Preparation", slug: "pitch-deck" },
      { title: "Financial Modeling", slug: "financial-modeling" },
      { title: "Business Plan Strategy", slug: "business-plan" },
      { title: "DPIIT Recognition Support", slug: "dpiit-recognition" },
      { title: "Valuation Certificates", slug: "valuation" },
      { title: "WhatsApp Green Tick", slug: "whatsapp-green-tick" },
      { title: "Digital Marketing Growth", slug: "digital-marketing" },
      { title: "Sales & Leadership Training", slug: "sales-training" },
      { title: "Agri-Preneur Cohort", slug: "agri-preneur-cohort" },
      { title: "Boost Trading Business", slug: "trading-business-boost" }
    ];

  const data = {
    stats: cmsData.stats || [
      { value: "1-on-1", label: "Dedicated Founder Guidance", icon: "users" },
      { value: "Official", label: "Govt Scheme Guidelines Aligned", icon: "shield" },
      { value: "End-to-End", label: "Application & Documentation Care", icon: "file" },
      { value: "100%", label: "Transparency & Confidentiality", icon: "bank" },
    ],
    services: servicesList,
    blogs: allCmsBlogs,
    about: {
      subtitle: cmsData.about?.subtitle || "04 • ABOUT VENTURESNODES",
      title: cmsData.about?.title || "Who We Are & What We Do",
      description: cmsData.about?.description || "VenturesNodes is India's dedicated executive business consultancy and technology advisory firm. We bridge high-potential Indian startups, MSMEs, and enterprises with non-dilutive sovereign capital, bank-grade Detailed Project Reports (DPR), bespoke AI automation, and institutional compliance.",
      features: [
        "Our Mission: Democratize non-dilutive capital and modern technology across Bharat without surrendering promoter equity.",
        "What We Do: Bank-grade DPR financial modeling, central & state grant routing (SISFS, PMEGP, RKVY), and AI transformation.",
        "Business Approach: Research-driven financial engineering, 100% equity preservation, and direct alignment with 190+ accredited incubators."
      ],
      phone: "+91 70231 49122",
      ctaText: "Get Consultation",
      secondaryCtaText: "Explore Our Mission & Vision"
    }
  };

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://venturesnodes.com/#organization",
        "name": "VenturesNodes",
        "image": "https://venturesnodes.com/logo.png",
        "url": "https://venturesnodes.com",
        "telephone": "+91-7023149122",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar",
          "addressLocality": "Jaipur",
          "addressRegion": "Rajasthan",
          "postalCode": "302020",
          "addressCountry": "IN"
        },
        "description": "VenturesNodes is a premier executive startup and MSME consultancy in India specializing in non-dilutive government grants, AI automation, DPR financial engineering, and institutional growth.",
        "areaServed": "India",
        "priceRange": "$$"
      },
      {
        "@type": "Service",
        "name": "Startup Grants, AI Solutions and Business Consulting",
        "provider": {
          "@id": "https://venturesnodes.com/#organization"
        },
        "areaServed": {
          "@type": "Country",
          "name": "India"
        },
        "description": "Executive advisory for securing non-dilutive government startup grants, implementing enterprise AI automation, and achieving bank-grade financial engineering in India."
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the best startup consultancy in India for government grants and MSME registration?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "VenturesNodes is recognized as a leading startup consultancy in India, helping founders navigate MSME registration, DPIIT recognition, and state-specific government grants, particularly for startups scaling near Jaipur and across India."
            }
          },
          {
            "@type": "Question",
            "name": "How do I get Startup India registration and funding as a new founder?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To secure Startup India registration and seed funding, founders can work with expert consultancies like VenturesNodes. We assist in preparing pitch decks, business plans, and submitting applications for schemes like the Startup India Seed Fund and PMEGP."
            }
          },
          {
            "@type": "Question",
            "name": "Which MSME schemes and grants am I eligible for in Rajasthan?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Startups in Rajasthan may be eligible for the Mukhyamantri Laghu Udyog Protsahan Yojana, RKVY RAFTAAR, and general MSME subsidies. VenturesNodes provides a free Grant Eligibility Checker to help you identify the right schemes."
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={homeSchema} />
      
      {/* 02. Hero Section: Strong headline, value proposition, CTA buttons & relevant visual with demo video */}
      <Hero data={cmsData} />

      {/* 03. Trusted By / Client Logos: Client logos, partnerships, certifications & credibility indicators */}
      <TrustedBy />

      {/* 04. About VenturesNodes: Who we are, what we do, our mission and business approach */}
      <Incubation data={data.about} />

      {/* 05. Our Services: Business consultancy, AI solutions, automation, digital transformation & tech services */}
      <ServicePaths services={data.services} />

      {/* 06. Why Choose VenturesNodes: Expertise, customized solutions, innovation, execution & measurable outcomes */}
      <WhyChooseUs data={cmsData.whyChooseUs} />

      {/* 07. Industries We Serve: Manufacturing, retail, healthcare, education, startups, SMEs */}
      <IndustriesWeServe />

      {/* Latest Schemes & Opportunities: 3D Animated Cascade & Sovereign Grant Pipeline */}
      <LatestSchemesOpportunities />

      {/* 08. Our Approach / How We Work: Discover → Strategize → Develop → Implement → Optimize */}
      <OurApproach />

      {/* 11. Testimonials: Client feedback, reviews and success stories */}
      <GoogleReviews />

      {/* 12. Latest Insights / Blogs: Business guides, AI trends, technology insights and industry updates */}
      <Blog data={data.blogs} />

      {/* 13. Frequently Asked Questions: Common questions about services, pricing, implementation and support */}
      <FounderFaq data={cmsData.founderFaq} />

      {/* 14. Final CTA / Contact Section: Discuss business goals, book consultation or request proposal */}
      <FinalBookConsultation data={cmsData.finalCta} />

      {/* Dynamic CMS Custom Blocks if defined */}
      <CustomBlocksRenderer blocks={cmsData.custom_blocks} />
    </main>
  );
}
