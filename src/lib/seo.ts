import { Metadata } from "next";
import fs from "fs";
import path from "path";

// Helper to get absolute canonical URL
function getCanonicalUrl(urlPath: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://venturesnodes.com";
  const cleanPath = urlPath === "home" || urlPath === "/" ? "" : urlPath.startsWith("/") ? urlPath.slice(1) : urlPath;
  return `${baseUrl}/${cleanPath}`;
}

export async function getPageMetadata(slug: string): Promise<Metadata> {
  let canonical = getCanonicalUrl(slug);
  let title = "MSME & Startup Business Consulting in India | VenturesNodes";
  let description = "VenturesNodes is India's premier MSME and startup business consulting firm, providing company registration, PMEGP subsidies, SISFS grants, DPIIT 80-IAC tax holidays, and bank-grade DPR preparation.";
  let keywords = "MSME business consulting in India, startup consulting India, PMEGP subsidy, Startup India Seed Fund, CGTMSE loans, DPIIT 80-IAC, DPR preparation, MSME Udyam, ZED certification";

  if (slug === "why-choose-us") {
    title = "Why Choose Us | VenturesNodes - Institutional Startup & Scheme Advisory";
    description = "Discover why Indian founders choose VenturesNodes over traditional brokers: bank-grade DPR structuring, zero promoter equity dilution, 190+ incubator alignment, and 100% NDA.";
  }

  let robots = "index, follow";
  let ogImage = "/logo.png";
  let geoRegion = "IN-RJ";
  let geoPlacename = "Jaipur, Rajasthan, India";
  let geoPosition = "26.8549;75.7652";

  try {
    const filePath = path.join(process.cwd(), "content", "pages", `${slug}.json`);
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, "utf8");
      const data = JSON.parse(fileContents);

      if (data.seo?.title || data.metaTitle) title = data.seo?.title || data.metaTitle;
      if (data.seo?.description || data.metaDescription) description = data.seo?.description || data.metaDescription;
      if (data.seo?.keywords || data.keywords) keywords = data.seo?.keywords || data.keywords;
      if (data.seo?.canonicalUrl || data.canonicalUrl) canonical = data.seo?.canonicalUrl || data.canonicalUrl;
      if (data.seo?.robots) robots = data.seo.robots;
      if (data.seo?.ogImage) ogImage = data.seo.ogImage;
      if (data.seo?.geoRegion) geoRegion = data.seo.geoRegion;
      if (data.seo?.geoPlacename) geoPlacename = data.seo.geoPlacename;
      if (data.seo?.geoPosition) geoPosition = data.seo.geoPosition;
    }
  } catch (e) {
    console.error(`Error reading ${slug}.json for SEO`, e);
  }

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots,
    other: {
      "geo.region": geoRegion,
      "geo.placename": geoPlacename,
      "geo.position": geoPosition,
      ICBM: geoPosition.replace(";", ", "),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "VenturesNodes",
      images: [
        {
          url: "https://venturesnodes.com/logo.png",
          width: 800,
          height: 600,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "MSME & Startup Business Consulting in India | VenturesNodes",
      description: "VenturesNodes is India's premier MSME and startup business consulting firm, guiding entrepreneurs through registrations, government schemes, grants, and bank-grade DPRs.",
      images: ["https://venturesnodes.com/logo.png"],
    },
  };
}

// Helper to format slug to title case (e.g. iso-certification -> ISO Certification)
function formatSlugToTitle(slug: string): string {
  if (slug === 'iso-certification') return 'ISO Certification';
  if (slug === 'gst-registered') return 'GST Registration';
  if (slug === 'msme-udyam-registration') return 'MSME Udyam Registration';
  if (slug === 'startup-india') return 'Startup India Registration';
  
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export async function getServicePageMetadata(slug: string, imageUrl?: string): Promise<Metadata> {
  const canonical = getCanonicalUrl(`services/${slug}`);
  const title = formatSlugToTitle(slug);
  const finalImage = imageUrl || "https://venturesnodes.com/logo.png";
  
  return {
    title: `${title} Consultancy`,
    description: `Expert ${title} consultation and services in India. Partner with VenturesNodes for seamless compliance, registration, and business execution.`,
    alternates: { canonical },
    robots: "index, follow",
    openGraph: {
      title: `${title} Consultancy | VenturesNodes`,
      description: `Expert ${title} consultation and services in India. Partner with VenturesNodes for seamless compliance.`,
      url: canonical,
      siteName: "VenturesNodes",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: finalImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} Consultancy | VenturesNodes`,
      description: `Expert ${title} consultation and services in India. Partner with VenturesNodes for seamless compliance.`,
      images: [finalImage],
    },
  };
}

export async function getTeamMemberPageMetadata(slug: string): Promise<Metadata> {
  const canonical = getCanonicalUrl(`team/${slug}`);
  const name = formatSlugToTitle(slug);
  return {
    title: `${name} - Expert Consultant`,
    description: `Meet ${name}, a highly skilled consulting and advisory team member at VenturesNodes.`,
    alternates: { canonical },
    robots: "index, follow",
  };
}

export async function getLegalPageMetadata(slug: string): Promise<Metadata> {
  const canonical = getCanonicalUrl(`legal/${slug}`);
  let title = formatSlugToTitle(slug);
  
  if (slug === 'terms-conditions') title = 'Terms & Conditions';
  
  return {
    title: `${title}`,
    description: `Read the ${title} and legal policies for VenturesNodes startup consultancy.`,
    alternates: { canonical },
    robots: "noindex, follow",
  };
}
