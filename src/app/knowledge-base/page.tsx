import React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { knowledgeArticles } from "@/data/knowledgeBase";

export default function KnowledgeBaseIndexPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] pt-32 sm:pt-36 pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0E173C]/70 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>KNOWLEDGE BASE</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-heading text-[#0E173C] leading-tight tracking-tight">
            Founder Guides, Playbooks &amp;{" "}
            <span className="text-[#0E173C]/85">Statutory Insights</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-600 font-body leading-relaxed">
            In-depth articles on government grants, DPR financial modeling, 80-IAC tax
            exemptions, due diligence, and corporate compliance.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {knowledgeArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/knowledge-base/${article.slug}`}
              className="group bg-white rounded-2xl border border-slate-200/90 p-7 shadow-[0_6px_24px_rgba(14,23,60,0.04)] hover:shadow-[0_16px_40px_rgba(14,23,60,0.10)] hover:border-[#0E173C]/40 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0E173C]/5 text-[#0E173C]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="text-lg font-bold font-heading text-[#0E173C] mb-2.5 group-hover:underline leading-snug">
                {article.title}
              </h2>

              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed mb-6 flex-1">
                {article.summary}
              </p>

              <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#0E173C] group-hover:gap-2.5 transition-all">
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
