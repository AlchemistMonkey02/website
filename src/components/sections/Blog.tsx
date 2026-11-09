"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const fallbackPosts = [
  {
    slug: "secure-startup-india-seed-fund",
    title: "How to Secure the Startup India Seed Fund in 2026",
    category: "Government Schemes",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop",
    excerpt: "A comprehensive guide for Indian founders to navigate the Startup India Seed Fund Scheme (SISFS) and secure up to ₹50 Lakhs."
  },
  {
    slug: "msme-udyam-registration-rajasthan",
    title: "Step-by-Step Guide to MSME Udyam Registration in Rajasthan",
    category: "MSME Registration",
    image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop",
    excerpt: "Everything you need to know about registering your MSME in Rajasthan, finding a consultant near Jaipur, and unlocking state subsidies."
  },
  {
    slug: "pitch-deck-checklist-indian-startups",
    title: "The Ultimate Pitch Deck Checklist for Indian Startups",
    category: "Fundraising",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
    excerpt: "Learn what Indian angel investors and VCs are looking for in a pitch deck before you start your funding rounds."
  },
];

interface BlogProps {
  data?: Array<{
    slug?: string;
    title: string;
    category?: string;
    image?: any;
    cover_image?: string;
    excerpt?: string;
  }> | null;
}

export const Blog = ({ data }: BlogProps) => {
  const displayPosts = data && data.length > 0
    ? data.slice(0, 3).map(item => ({
        slug: item.slug || "secure-startup-india-seed-fund",
        title: item.title,
        category: item.category || "Insights",
        excerpt: item.excerpt || "",
        image: typeof item.cover_image === "string" && item.cover_image
          ? item.cover_image
          : (typeof item.image === "string" ? item.image : (item.image?.url || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop"))
      }))
    : fallbackPosts;

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-primary"></span>
              <span className="text-primary font-heading font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Founder Knowledge Base
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-secondary">
              Latest Insights & <span className="text-primary">Startup Guides</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-secondary transition-colors"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 hover:border-primary/30 transition-all duration-500 flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="block relative overflow-hidden aspect-[16/10]">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-primary text-white px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-md">
                  {post.category}
                </div>
              </Link>
              
              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors leading-snug font-heading line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>

                {post.excerpt && (
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-2 font-body">
                    {post.excerpt}
                  </p>
                )}
                
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-sm font-bold text-primary group-hover:text-secondary transition-colors"
                    aria-label={`Read guide: ${post.title}`}
                  >
                    Read Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
