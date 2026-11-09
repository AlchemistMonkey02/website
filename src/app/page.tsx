import { Hero } from "@/components/sections/Hero";
// import { Stats } from "@/components/sections/Stats";
import { LiveSchemeTicker } from "@/components/sections/LiveSchemeTicker";
import { Incubation } from "@/components/sections/Incubation";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ServicePaths } from "@/components/sections/ServicePaths";
import { GrantMatrix } from "@/components/sections/GrantMatrix";
import { IndiaStateMap } from "@/components/sections/IndiaStateMap";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Blog } from "@/components/sections/Blog";
import { FounderFaq } from "@/components/sections/FounderFaq";
import { FinalBookConsultation } from "@/components/sections/FinalBookConsultation";
import { Reels } from "@/components/sections/Reels";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPageContent, getAllServices, getAllBlogPosts } from "@/lib/cms";

export async function generateMetadata() {
  return await getPageMetadata("home");
}

export default async function Home() {
  const cmsData = getPageContent("home", {});

  // Hardcoded complete data for the home page as default fallback
  const allCmsServices = getAllServices();
  const allCmsBlogs = getAllBlogPosts();
  const servicesList = allCmsServices.length > 0 
    ? allCmsServices.map((s: any) => ({ title: s.title, slug: s.slug }))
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
    process: cmsData.process || [
      { id: "incorporation", title: "Company Setup & Compliance", description: "Launch your business correctly with zero compliance headaches." },
      { id: "grants", title: "Government Grants & Funds", description: "Unlock seed funding and non-dilutive capital for your venture." },
      { id: "strategy", title: "Strategic Consultancy", description: "Expert guidance for pitch decks and scalable business models." },
      { id: "growth", title: "Digital Ecosystem & Scale", description: "Accelerate your market reach with digital transformation." }
    ],
    services: servicesList,
    blogs: allCmsBlogs,
    about: {
      subtitle: cmsData.about?.subtitle || "About VenturesNodes",
      title: cmsData.about?.title || "The Institutional Support Ecosystem for Startups & MSMEs",
      description: cmsData.about?.description || "India's dedicated executive consultancy bridging ambitious entrepreneurs with non-dilutive sovereign capital, statutory corporate structuring, and bank-grade DPRs.",
      aboutUsTitle: cmsData.about?.aboutUsTitle || "Who We Are",
      aboutUsSubtitle: cmsData.about?.aboutUsSubtitle || "Architecting Bharat's Sovereign Growth",
      aboutUs: cmsData.about?.aboutUs || "VenturesNodes is India's dedicated MSME and startup business consulting firm. Based in Jaipur and serving founders across all 28 states, we replace fragmented agents with chartered financial engineering, DPIIT alignment, and verified incubator routing.",
      missionTitle: cmsData.about?.missionTitle || "Our Mission",
      missionSubtitle: cmsData.about?.missionSubtitle || "Democratizing Non-Dilutive Capital",
      mission: cmsData.about?.mission || "To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding, bank-grade DPR approval, and statutory compliance without surrendering promoter equity.",
      visionTitle: cmsData.about?.visionTitle || "Our Vision",
      visionSubtitle: cmsData.about?.visionSubtitle || "India's Most Trusted Advisory Firm",
      vision: cmsData.about?.vision || "To be India's most trusted executive startup advisory firm, recognized for research-driven financial modeling, statutory transparency, ethical pricing, and seamless pan-India incubator alignment.",
      ctaText: cmsData.about?.ctaText || "Schedule Consultation",
      ctaLink: cmsData.about?.ctaLink || "/contact",
      secondaryCtaText: cmsData.about?.secondaryCtaText || "Explore All Services",
      secondaryCtaLink: cmsData.about?.secondaryCtaLink || "/services"
    },
    reels: cmsData.reels || [
      { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/3iZk3zJ2N-8" },
      { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/7N_7T3f_Tf8" },
      { platform: "youtube", videoUrl: "https://www.youtube.com/shorts/3iZk3zJ2N-8" }
    ]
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
        "telephone": "+91-9876543210", // Placeholder, adjust as needed
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar",
          "addressLocality": "Jaipur",
          "addressRegion": "Rajasthan",
          "postalCode": "302020",
          "addressCountry": "IN"
        },
        "description": "VenturesNodes is a dedicated Indian startup consultancy in Mansarovar, Jaipur specializing in government grants, MSME registration, Startup India compliance, and seed funding advisory.",
        "areaServed": "India",
        "priceRange": "$$"
      },
      {
        "@type": "Service",
        "name": "Startup Grants and MSME Registration Consultancy",
        "provider": {
          "@id": "https://venturesnodes.com/#organization"
        },
        "areaServed": {
          "@type": "Country",
          "name": "India"
        },
        "description": "Expert consultation for acquiring government startup grants, completing MSME Udyam registration, and ensuring DPIIT compliance in India."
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
              "text": "Startups in Rajasthan may be eligible for the Mukhyamantri Laghu Udyog Protsahan Yojana, RKVY RAFTAAR, and general MSME subsidies. VenturesNodes, based near Jaipur, provides a free Grant Eligibility Checker to help you identify the right schemes."
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="flex min-h-screen flex-col">
      <JsonLd data={homeSchema} />
      
      {/* 1. Hero Section */}
      <Hero data={cmsData} />
      
      {/* Real-time Central & State Allocation Ticker */}
      <LiveSchemeTicker />

      {/* 2. About Section */}
      <Incubation data={data.about} />

      {/* 3. Why Choose Us Section */}
      <WhyChooseUs data={cmsData.whyChooseUs} />

      {/* 4. Our Services (Consulting Pathways) */}
      <ServicePaths data={data.process} services={data.services} />

      {/* 5. Top Latest Govt Schemes Matrix */}
      <GrantMatrix data={cmsData.grantMatrix} />

      {/* 6. Interactive India SVG Map (Matching Screenshot: Strongest network of Incubation centres in India) */}
      <IndiaStateMap />

      {/* 8. Google Reviews & Founder Testimonials */}
      <GoogleReviews />

      {/* 9. Blog Articles */}
      <Blog data={data.blogs} />

      {/* 10. FAQs Section */}
      <FounderFaq data={cmsData.founderFaq} />

      {/* 11. Last Button: Book Consultation for Free */}
      <FinalBookConsultation data={cmsData.finalCta} />

      {/* Founder Video Bytes */}
      <Reels data={data.reels} />

      {/* CMS Custom Blocks */}
      <CustomBlocksRenderer blocks={cmsData.custom_blocks} />
    </main>
  );
}
