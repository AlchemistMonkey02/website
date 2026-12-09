import { MetadataRoute } from "next";
import { getAllServices, getAllBlogPosts } from "@/lib/cms";
import { startupRegistrations } from "@/data/startupRegistrations";
import { knowledgeArticles } from "@/data/knowledgeBase";
import { allServiceCategories } from "@/data/allServiceCategories";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://venturesnodes.com";
  const now = new Date();

  const staticPaths = [
    "",
    "about",
    "why-choose-us",
    "funding",
    "startup-registration",
    "knowledge-base",
    "blog",
    "eligibility",
    "faq",
    "contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: p ? `${baseUrl}/${p}` : `${baseUrl}/`,
    lastModified: now,
    changeFrequency: p === "" ? "daily" : "weekly",
    priority: p === "" ? 1.0 : 0.8,
  }));

  // 1. Funding / Schemes
  const fundingEntries: MetadataRoute.Sitemap = getAllServices().map((s: any) => ({
    url: `${baseUrl}/funding/${s.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  // 2. Startup Registration
  const startupRegEntries: MetadataRoute.Sitemap = startupRegistrations.map((s) => ({
    url: `${baseUrl}/startup-registration/${s.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  // 3. All Service Categories & Individual Service Pages
  const categoryEntries: MetadataRoute.Sitemap = allServiceCategories.flatMap((cat) => [
    {
      url: `${baseUrl}/${cat.categorySlug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...cat.items.map((item) => ({
      url: `${baseUrl}/${cat.categorySlug}/${item.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ]);

  // 4. Knowledge Base Articles
  const kbEntries: MetadataRoute.Sitemap = knowledgeArticles.map((a) => ({
    url: `${baseUrl}/knowledge-base/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // 5. Blog Posts
  const blogEntries: MetadataRoute.Sitemap = getAllBlogPosts().map((b: any) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    ...staticEntries,
    ...fundingEntries,
    ...startupRegEntries,
    ...categoryEntries,
    ...kbEntries,
    ...blogEntries,
  ];
}
