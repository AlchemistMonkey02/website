import fs from 'fs';
import path from 'path';

// Server-side JSON content reader for Next.js build and SSR
export function getCmsJson<T = any>(relativePath: string, fallback: T): T {
  try {
    const fullPath = path.join(process.cwd(), 'content', relativePath);
    if (fs.existsSync(fullPath)) {
      const data = fs.readFileSync(fullPath, 'utf8');
      return JSON.parse(data) as T;
    }
  } catch (err) {
    console.error(`[CMS] Error reading content/${relativePath}:`, err);
  }
  return fallback;
}

export function getSiteSettings() {
  return getCmsJson('site_settings.json', {
    site_title: "VenturesNodes | Expert Startup Consultation",
    tagline: "A Focused Startup Consultancy",
    logo_text: "Ventures ",
    logo_text_highlight: "Nodes",
    logo_image: "/logo.png",
    favicon_image: "/icon.jpg",
    phone: "+91 70231 49122",
    whatsapp: "+91 70231 49122",
    whatsapp_message: "Hi VenturesNodes, I would like to know more about your services.",
    email: "Contact@venturesnodes.com",
    address: "312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020",
    working_hours: "Monday - Saturday: 9:30 AM - 6:30 PM",
    header_cta_text: "Book Consultation",
    header_cta_link: "/contact",
    footer_description: "We guide and consult Indian startups and MSMEs to build an Atmanirbhar Bharat.",
    footer_copyright: "© 2026 VenturesNodes. All rights reserved.",
    footer_disclaimer: "VenturesNodes is a consultancy service provider specializing in startup consultation. We are not associated or in collaboration with any Government/Non-Government Agency / Institutions / Organisation / Department. For service payments, please ensure all transactions are made directly to our official company account.",
    modal_enabled: "1",
    modal_delay_ms: "3000",
    modal_title: "Get Expert Startup Guidance",
    modal_subtitle: "Connect with our senior consultants for government schemes, DPIIT registration, and funding.",
    modal_badge: "Incubation Support 2026",
    modal_cta_text: "Claim Free Consultation",
    modal_footer_link: "/about"
  });
}

export function getPageContent(slug: string, fallback: any = {}) {
  return getCmsJson(`pages/${slug}.json`, fallback);
}

export function getNavbarConfig() {
  return getCmsJson('navbar.json', null);
}

export function getFooterConfig() {
  return getCmsJson('footer.json', null);
}

export function getAllCategoryPages() {
  return getCmsJson('service_categories_pages.json', null);
}

export function getStartupRegistrations() {
  return getCmsJson('startup_registrations.json', null);
}

export function getAllServices() {
  return getCmsJson('services.json', []);
}

export function getAllServiceCategories() {
  return getCmsJson('service_categories.json', [
    { slug: 'schemes', name: 'Govt. Schemes & Grants', subtitle: 'Central & State Subsidies', description: 'Central and state government financial schemes, grants, and subsidies.', icon: 'Landmark', display_order: 1, is_active: 1 },
    { slug: 'it', name: 'IT & Digital Services', subtitle: 'Web, Mobile & Cloud Platforms', description: 'Custom full-stack web platforms, mobile apps, and cloud infrastructure.', icon: 'Code', display_order: 2, is_active: 1 },
    { slug: 'ai', name: 'AI & Automation', subtitle: 'Chatbots, RAG & Agents', description: 'Custom AI chatbots, workflow automation, and voice calling agents.', icon: 'Bot', display_order: 3, is_active: 1 },
    { slug: 'marketing', name: 'Marketing & Growth', subtitle: 'SEO, Ads & B2B Leads', description: 'Performance marketing, SEO, B2B lead generation, and brand systems.', icon: 'TrendingUp', display_order: 4, is_active: 1 },
    { slug: 'legal', name: 'Legal & Compliance', subtitle: 'Incorporation, DPIIT & IP', description: 'Company incorporation, DPIIT registration, GST, and IP protection.', icon: 'ShieldCheck', display_order: 5, is_active: 1 }
  ]);
}

export function getServiceBySlug(slug: string) {
  const all = getAllServices();
  return all.find((s: any) => s.slug === slug) || null;
}

export function getAllBlogPosts() {
  return getCmsJson('blog.json', []);
}

export function getBlogPostBySlug(slug: string) {
  const all = getAllBlogPosts();
  return all.find((b: any) => b.slug === slug) || null;
}

export function getAllFaqs() {
  return getCmsJson('faqs.json', []);
}

export function getAllPricingPlans() {
  return getCmsJson('pricing.json', []);
}

import { allServiceCategories, ServiceCategoryData } from '@/data/allServiceCategories';

export function getAllTeamMembers() {
  return getCmsJson('team.json', []);
}

export function getCmsServiceCategory(categorySlug: string): ServiceCategoryData | null {
  const base = allServiceCategories.find((c) => c.categorySlug === categorySlug);
  if (!base) return null;

  const cmsCats = getCmsJson<any[]>('service_categories.json', []);
  const cmsCat = Array.isArray(cmsCats)
    ? cmsCats.find((c: any) => c.slug === categorySlug)
    : null;

  const cmsServices = getCmsJson<any[]>('services.json', []);
  const allForCat = Array.isArray(cmsServices)
    ? cmsServices.filter((s: any) => s.category === categorySlug)
    : [];

  let mergedItems: ServiceCategoryData['items'] = [];
  if (allForCat.length > 0) {
    for (const s of allForCat) {
      if (s.is_active !== undefined && Number(s.is_active) !== 1) continue;
      const baseMatch = base.items.find((m) => m.slug === s.slug);
      if (baseMatch) {
        mergedItems.push({
          ...baseMatch,
          title: s.title || baseMatch.title,
          description: s.description || baseMatch.description,
          image: s.image || baseMatch.image,
          pdfUrl: s.brochure_pdf_url || baseMatch.pdfUrl,
          pdfName: s.brochure_pdf_name || baseMatch.pdfName,
        });
      } else if (s.slug && s.title) {
        mergedItems.push({
          slug: s.slug,
          title: s.title,
          description: s.description || `Professional ${s.title} advisory and execution.`,
          image: s.image || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
          timeline: s.timeline || "5-10 Working Days",
          idealFor: s.subtitle || "Startups & MSMEs",
          deliverables: Array.isArray(s.deliverables) ? s.deliverables : ["Dedicated Expert Guidance", "Fast-Track Execution", "100% Compliance"],
          documentsRequired: Array.isArray(s.documents) ? s.documents : ["PAN & Aadhaar", "Business Registration Proof"],
          steps: Array.isArray(s.process) ? s.process : ["Consultation & Audit", "Documentation", "Filing & Delivery"],
          pdfUrl: s.brochure_pdf_url || undefined,
          pdfName: s.brochure_pdf_name || undefined,
        });
      }
    }
  } else {
    mergedItems = [...base.items];
  }

  return {
    ...base,
    categoryTitle: cmsCat?.name || base.categoryTitle,
    heroTitle: cmsCat?.subtitle || base.heroTitle,
    heroHighlight: cmsCat?.subtitle ? "" : base.heroHighlight,
    heroDescription: cmsCat?.description || base.heroDescription,
    items: mergedItems,
  };
}

