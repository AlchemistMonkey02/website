import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Clock,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import fs from "fs";
import path from "path";
import { knowledgeArticles } from "@/data/knowledgeBase";
import { ServiceApplyTrigger } from "@/components/sections/ServiceApplyTrigger";

function getCmsKnowledgeArticles(): typeof knowledgeArticles {
  try {
    const filePath = path.join(process.cwd(), "content", "knowledge-base.json");
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((cmsItem: any) => {
          const fallback = knowledgeArticles.find((a) => a.slug === cmsItem.slug);
          return {
            ...(fallback || { sections: [] }),
            ...cmsItem,
          };
        });
      }
    }
  } catch {}
  return knowledgeArticles;
}

export function generateStaticParams() {
  return getCmsKnowledgeArticles().map((article) => ({
    slug: article.slug,
  }));
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getCmsKnowledgeArticles().find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const otherArticles = knowledgeArticles.filter((a) => a.slug !== slug);

  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-28 sm:pt-32 pb-24">
      {/* Article Header */}
      <section className="bg-[#0E173C] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-white/70 mb-6 font-medium">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <Link
              href="/knowledge-base"
              className="hover:text-white transition-colors"
            >
              Knowledge Base
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-white font-semibold truncate">
              {article.title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-mono uppercase tracking-wider text-white/90">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{article.category}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white/75 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </span>
            <span className="text-xs text-white/60">• {article.updatedAt}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black font-heading tracking-tight leading-[1.15] max-w-3xl mb-4">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
            {article.summary}
          </p>
        </div>
      </section>

      {/* Article Body + Sidebar */}
      <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Editorial Article Content */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-7 sm:p-10 shadow-xs space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold font-heading text-[#0E173C] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-[15.5px] text-slate-700 leading-[1.8] font-body"
                  >
                    {para}
                  </p>
                ))}

                {section.keyPoints && section.keyPoints.length > 0 && (
                  <div className="mt-4 bg-slate-50 border border-slate-200/80 rounded-xl p-5 space-y-2.5">
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#0E173C]/70 mb-2">
                      Key Takeaways
                    </p>
                    {section.keyPoints.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0E173C] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </article>

          {/* Right Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#0E173C] text-white rounded-2xl p-7 shadow-lg sticky top-28">
              <h3 className="text-xl font-bold font-heading mb-2">
                Need Expert Guidance?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
                Speak with our senior CA, CS, and startup advisory team regarding{" "}
                {article.title}.
              </p>

              <ServiceApplyTrigger
                serviceData={{
                  serviceTitle: article.title,
                  serviceSlug: article.slug,
                  category: "Knowledge Base Advisory",
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#0E173C] hover:bg-slate-100 font-bold text-sm px-5 py-3.5 rounded-xl transition-all cursor-pointer mb-4"
              >
                <span>Consult an Expert</span>
                <ArrowRight className="w-4 h-4" />
              </ServiceApplyTrigger>

              <a
                href="tel:+917023149122"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm px-5 py-3 rounded-xl transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>+91 70231 49122</span>
              </a>

              <div className="mt-8 pt-6 border-t border-white/15">
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/60 mb-3">
                  More Knowledge Guides
                </p>
                <div className="space-y-2">
                  {otherArticles.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/knowledge-base/${other.slug}`}
                      className="flex items-center justify-between text-xs sm:text-sm text-white/85 hover:text-white py-1.5 transition-colors"
                    >
                      <span className="truncate pr-2">{other.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-white/50 shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
