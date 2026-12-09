import { Services } from "@/components/sections/Services";
import { getPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllServices, getAllServiceCategories, getPageContent } from "@/lib/cms";

export async function generateMetadata() {
  return await getPageMetadata("services");
}

interface ServicesPageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const initialCategory = typeof resolvedParams.category === "string" ? resolvedParams.category : undefined;

  const allCmsServices = getAllServices();
  const cmsServices = allCmsServices.filter(
    (s: any) =>
      (s.category === "schemes" || (typeof s.id === "number" && s.id <= 13)) &&
      !String(s.title || "").toLowerCase().includes("registration")
  );
  const cmsCategories = getAllServiceCategories().filter(
    (c: any) => c.slug === "schemes"
  );
  const pageContent = getPageContent("services", {
    hero: {
      badge: "Comprehensive Scheme & Advisory Catalog",
      title: "Empowering Indian Startups with Strategic Consulting & Grants",
      description: "Explore over 50+ government schemes, seed funding initiatives, corporate incorporation services, and enterprise digital solutions designed to fuel your business growth from incubation to scale.",
      trustBadges: [
        "Official Scheme Advisory",
        "Dedicated Founder Handholding",
        "50+ Specialized Services",
        "Transparent & Genuine Support"
      ]
    },
    search: {
      placeholder: "Search all services (e.g. Seed Fund, GST, Mobile App, AI Chatbots, PMEGP)..."
    },
    cta: {
      badge: "Free 1-on-1 Strategy Session",
      title: "Need Guidance Selecting the Best Scheme for Your Business?",
      description: "Our senior startup consultants evaluate your business model, entity type, and funding requirements to match you with the highest-probability government grants and advisory programs.",
      btnText: "Book Free Strategy Call",
      btnLink: "/contact"
    }
  });

  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "VenturesNodes Services Catalog",
    "description": "Explore our expert consulting, government schemes, incubation, incorporation, and corporate advisory services.",
    "url": "https://venturesnodes.com/services"
  };

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <JsonLd data={servicesSchema} />
      <Services 
        data={cmsServices.length > 0 ? cmsServices : null} 
        categories={cmsCategories}
        pageContent={pageContent}
        initialCategory={initialCategory}
      />
    </main>
  );
}
