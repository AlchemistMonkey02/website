import { PageHero } from "@/components/layout/PageHero";
import { CustomBlocksRenderer } from "@/components/sections/CustomBlocksRenderer";
import { getPageMetadata } from "@/lib/seo";
import { getPageContent, getSiteSettings } from "@/lib/cms";

export async function generateMetadata() {
  return await getPageMetadata("location-jaipur");
}

export default function JaipurLocationPage() {
  const cmsLoc = getPageContent("location-jaipur", {});
  const settings = getSiteSettings();

  const heroTitle = cmsLoc.hero?.title || "Startup & MSME Consultant in Jaipur";
  const mainTitle = cmsLoc.title || "Expert Startup Consulting in Jaipur, Rajasthan";
  const description = cmsLoc.description || "Looking for a reliable Startup Consultant in Jaipur? VenturesNodes offers end-to-end guidance for entrepreneurs and MSMEs in Rajasthan. From Startup India registration to securing seed funding and government grants, our local experts are here to help you build an Atmanirbhar Bharat.";

  const servicesList = cmsLoc.servicesList || [
    "Startup India Registration Jaipur: Get recognized by DPIIT with our expert help.",
    "MSME Consultant Jaipur: Udyam registration and compliance made easy for local businesses.",
    "Funding & Grant Assistance: Navigate Rajasthan state grants, RKVY RAFTAAR, and Seed Fund schemes.",
    "Incubation Support: Connect with top incubators in Jaipur and across India."
  ];

  const address = settings.address || cmsLoc.officeDetails?.address || "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan 302020";
  const phone = settings.phone || cmsLoc.officeDetails?.phone || "+91 70231 49122";
  const email = settings.email || cmsLoc.officeDetails?.email || "Contact@venturesnodes.com";

  return (
    <main className="flex min-h-screen flex-col">
      <PageHero 
        title={heroTitle} 
        breadcrumb={[
          { name: "Locations", href: "/location" },
          { name: "Jaipur" }
        ]}
      />
      <section className="section-white py-24">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-bold font-heading text-secondary mb-6">{mainTitle}</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {description}
          </p>

          <h3 className="text-2xl font-bold font-heading text-secondary mb-4">Our Services in Jaipur</h3>
          <ul className="list-disc pl-6 space-y-3 text-muted-foreground mb-8">
            {servicesList.map((item: string, idx: number) => (
              <li key={idx}><strong>{item.split(':')[0]}:</strong>{item.split(':')[1] || ''}</li>
            ))}
          </ul>

          <div className="bg-primary/5 p-8 border-l-4 border-primary rounded-md">
            <h4 className="font-bold text-xl mb-2 text-secondary">Visit Our Jaipur Office</h4>
            <p className="text-muted-foreground leading-relaxed">
              VenturesNodes Business Solution<br />
              {address}<br />
              <br />
              <strong>Contact:</strong> <a href={`tel:${phone}`} className="text-primary">{phone}</a><br />
              <strong>Email:</strong> <a href={`mailto:${email}`} className="text-primary">{email}</a>
            </p>
          </div>
        </div>
      </section>
      <CustomBlocksRenderer blocks={cmsLoc.custom_blocks} />
    </main>
  );
}
