import type { Metadata } from "next";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      default: "VenturesNodes | Startup Consultancy & Government Grants Advisory",
      template: "%s | VenturesNodes"
    },
    description: "Dedicated Indian startup consultancy specializing in government grants, MSME registration near Jaipur, Startup India, and seed funding.",
    keywords: ["startup grants India", "MSME registration near Jaipur", "Startup India registration", "government grants", "pitch deck consultancy", "startup funding", "PMEGP scheme"],
    authors: [{ name: "VenturesNodes" }],
    creator: "VenturesNodes",
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: "https://venturesnodes.com",
      title: "VenturesNodes | Startup Consultancy & Government Grants Advisory",
      description: "Dedicated Indian startup consultancy specializing in government grants, MSME registration near Jaipur, Startup India, and seed funding.",
      siteName: "VenturesNodes",
    },
    twitter: {
      card: "summary_large_image",
      title: "VenturesNodes | Startup Consultancy & Government Grants Advisory",
      description: "Expert startup consultancy in India for government grants, MSME registration, and business compliance.",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

import { Navbar } from "@/components/layout/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/ui/StickyContact";
import { StartupModal } from "@/components/ui/StartupModal";
import { ServiceApplyModal } from "@/components/sections/ServiceApplyModal";
import { ServiceKnowMoreModal } from "@/components/sections/ServiceKnowMoreModal";
import { getSiteSettings, getAllServiceCategories, getNavbarConfig, getFooterConfig } from "@/lib/cms";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();
  const categories = getAllServiceCategories();
  const navbarConfig = getNavbarConfig();
  const footerConfig = getFooterConfig();

  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col font-body">
        <CustomCursor />

        <Navbar settings={settings} categories={categories} navbarConfig={navbarConfig} />
        {children}
        <Footer settings={settings} footerConfig={footerConfig} />
        <StickyContact settings={settings} />
        <StartupModal settings={settings} />
        <ServiceApplyModal />
        <ServiceKnowMoreModal />
      </body>
    </html>
  );
}

