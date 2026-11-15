"use client";

import React from "react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  Lightbulb, 
  PhoneCall,
  ExternalLink
} from "lucide-react";

export interface CustomBlock {
  id?: string;
  type: "heading" | "paragraph" | "image" | "image_text" | "cta" | "cards_grid" | "notice" | "video" | "raw_html";
  
  // Heading fields
  heading?: string;
  badge?: string;
  subtitle?: string;
  level?: "h1" | "h2" | "h3" | "h4";
  alignment?: "left" | "center" | "right";

  // Paragraph fields
  text?: string;
  lead?: boolean;

  // Image fields
  imageUrl?: string;
  imageAlt?: string;
  caption?: string;
  aspectRatio?: "16/9" | "21/9" | "4/3" | "auto";

  // Image + Text Split
  imagePosition?: "left" | "right";
  btnText?: string;
  btnLink?: string;

  // CTA fields
  title?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;

  // Cards Grid
  gridColumns?: 2 | 3 | 4;
  cards?: Array<{
    title: string;
    description: string;
    icon?: string;
    badge?: string;
    link?: string;
  }>;

  // Notice / Alert
  noticeType?: "info" | "success" | "warning" | "tip";
  noticeTitle?: string;
  noticeMessage?: string;

  // Video
  videoUrl?: string;

  // Raw HTML
  htmlContent?: string;
}

interface CustomBlocksRendererProps {
  blocks?: CustomBlock[] | null;
  className?: string;
}

export const CustomBlocksRenderer: React.FC<CustomBlocksRendererProps> = ({ blocks, className = "" }) => {
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return <div id="ventures-custom-blocks" className="empty-blocks" />;
  }

  return (
    <div id="ventures-custom-blocks" className={`w-full flex flex-col gap-12 md:gap-16 py-8 md:py-14 ${className}`}>
      {blocks.map((block, idx) => {
        const key = block.id || `custom-block-${idx}`;

        // 1. HEADING BLOCK
        if (block.type === "heading") {
          const alignClass = 
            block.alignment === "center" ? "text-center mx-auto" :
            block.alignment === "right" ? "text-right ml-auto" : "text-left";
          const HeadingTag = block.level || "h2";

          return (
            <section key={key} className="w-full">
              <div className="container-custom max-w-7xl">
                <div className={`max-w-3xl ${alignClass}`}>
                  {block.badge && (
                    <div className="mb-3.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                        <Sparkles className="w-3 h-3" />
                        {block.badge}
                      </span>
                    </div>
                  )}
                  <HeadingTag className={`font-extrabold font-heading text-secondary tracking-tight ${
                    HeadingTag === "h1" ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12]" :
                    HeadingTag === "h2" ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight" :
                    HeadingTag === "h3" ? "text-xl sm:text-2xl md:text-3xl leading-snug" :
                    "text-lg sm:text-xl font-bold"
                  }`}>
                    {block.heading}
                  </HeadingTag>
                  {block.subtitle && (
                    <p className="mt-3.5 text-base sm:text-lg text-slate-600 font-body leading-relaxed">
                      {block.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </section>
          );
        }

        // 2. PARAGRAPH / TEXT BLOCK
        if (block.type === "paragraph") {
          return (
            <section key={key} className="w-full">
              <div className="container-custom max-w-7xl">
                <div className={`max-w-4xl mx-auto font-body text-slate-700 leading-relaxed whitespace-pre-line ${
                  block.lead ? "text-lg sm:text-xl md:text-2xl font-medium text-slate-800" : "text-base sm:text-lg"
                }`}>
                  {block.text}
                </div>
              </div>
            </section>
          );
        }

        // 3. IMAGE BLOCK
        if (block.type === "image" && block.imageUrl) {
          const aspect = 
            block.aspectRatio === "21/9" ? "aspect-[21/9]" :
            block.aspectRatio === "4/3" ? "aspect-[4/3]" :
            block.aspectRatio === "auto" ? "auto" : "aspect-[16/9]";

          return (
            <section key={key} className="w-full">
              <div className="container-custom max-w-7xl">
                <figure className="relative w-full overflow-hidden rounded-3xl border border-slate-200 shadow-md bg-slate-100 group">
                  <div className={`w-full ${aspect} relative overflow-hidden`}>
                    <img 
                      src={block.imageUrl} 
                      alt={block.imageAlt || "VenturesNodes Feature"} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  {block.caption && (
                    <figcaption className="p-3.5 text-center text-xs sm:text-sm text-slate-500 font-medium bg-white border-t border-slate-100">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              </div>
            </section>
          );
        }

        // 4. IMAGE + TEXT SPLIT
        if (block.type === "image_text") {
          const isRight = block.imagePosition === "right";

          return (
            <section key={key} className="w-full py-6">
              <div className="container-custom max-w-7xl">
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${isRight ? "" : "lg:flex-row-reverse"}`}>
                  {/* Image Column */}
                  <div className={`lg:col-span-6 ${isRight ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-900 group">
                      <img 
                        src={block.imageUrl || "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80"} 
                        alt={block.imageAlt || block.heading || "Feature Image"} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Text Column */}
                  <div className={`lg:col-span-6 ${isRight ? "lg:order-1" : "lg:order-2"}`}>
                    {block.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        {block.badge}
                      </span>
                    )}
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-secondary tracking-tight leading-tight mb-5">
                      {block.heading}
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed mb-8 whitespace-pre-line">
                      {block.text}
                    </p>
                    {block.btnText && (
                      <div>
                        {block.btnLink === "apply-modal" ? (
                          <button
                            type="button"
                            data-open-apply-modal="true"
                            className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-primary/25"
                          >
                            <PhoneCall className="w-4 h-4" /> {block.btnText}
                          </button>
                        ) : (
                          <Link
                            href={block.btnLink || "/contact"}
                            className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-primary/25"
                          >
                            {block.btnText} <ArrowRight className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        }

        // 5. CALL TO ACTION (CTA) BLOCK
        if (block.type === "cta") {
          return (
            <section key={key} className="w-full py-4">
              <div className="container-custom max-w-7xl">
                <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 bg-[#0E173C] text-white border border-white/15 shadow-2xl">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

                  <div className="relative z-10 max-w-3xl mx-auto text-center">
                    {block.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white/80 border border-white/15 mb-6">
                        <Sparkles className="w-3.5 h-3.5" />
                        {block.badge}
                      </span>
                    )}
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight mb-5">
                      {block.title || "Ready to Take Your Venture to the Next Level?"}
                    </h3>
                    <p className="text-base sm:text-lg text-white/70 font-body leading-relaxed mb-8 max-w-2xl mx-auto">
                      {block.description || "Connect with our senior advisory team to unlock grants, seed funding, and corporate transformation."}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                      {block.primaryBtnText && (
                        block.primaryBtnLink === "apply-modal" ? (
                          <button
                            type="button"
                            data-open-apply-modal="true"
                            className="inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-xl bg-white text-[#0E173C] hover:bg-white/90 shadow-xl"
                          >
                            <PhoneCall className="w-4 h-4" /> {block.primaryBtnText}
                          </button>
                        ) : (
                          <Link
                            href={block.primaryBtnLink || "/contact"}
                            className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-xl shadow-xl shadow-primary/30"
                          >
                            {block.primaryBtnText} <ArrowRight className="w-4 h-4" />
                          </Link>
                        )
                      )}

                      {block.secondaryBtnText && (
                        <Link
                          href={block.secondaryBtnLink || "/eligibility"}
                          className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                        >
                          {block.secondaryBtnText}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        // 6. CARDS GRID BLOCK
        if (block.type === "cards_grid" && block.cards && block.cards.length > 0) {
          const colClass = 
            block.gridColumns === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" :
            block.gridColumns === 2 ? "grid-cols-1 md:grid-cols-2" :
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

          return (
            <section key={key} className="w-full py-4">
              <div className="container-custom max-w-7xl">
                {(block.heading || block.subtitle) && (
                  <div className="text-center max-w-3xl mx-auto mb-12">
                    {block.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-3">
                        {block.badge}
                      </span>
                    )}
                    {block.heading && (
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-secondary tracking-tight mb-4">
                        {block.heading}
                      </h3>
                    )}
                    {block.subtitle && (
                      <p className="text-base sm:text-lg text-slate-600 font-body">
                        {block.subtitle}
                      </p>
                    )}
                  </div>
                )}

                <div className={`grid ${colClass} gap-6 md:gap-8`}>
                  {block.cards.map((card, cIdx) => {
                    const CardIcon = (LucideIcons as any)[card.icon || "Sparkles"] || Sparkles;

                    return (
                      <div
                        key={cIdx}
                        className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-[0_2px_12px_rgba(7,13,30,0.04)] hover:shadow-xl hover:border-[#0E173C]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-5">
                            <div className="w-12 h-12 rounded-2xl bg-[#0E173C] text-white flex items-center justify-center">
                              <CardIcon className="w-6 h-6" />
                            </div>
                            {card.badge && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                                {card.badge}
                              </span>
                            )}
                          </div>
                          <h4 className="text-xl font-bold font-heading text-secondary mb-3 tracking-tight">
                            {card.title}
                          </h4>
                          <p className="text-sm text-slate-600 font-body leading-relaxed mb-6">
                            {card.description}
                          </p>
                        </div>
                        {card.link && (
                          <Link 
                            href={card.link}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E173C] hover:opacity-75 transition-colors"
                          >
                            Explore Details <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        }

        // 7. NOTICE / ALERT BANNER
        if (block.type === "notice") {
          const type = block.noticeType || "info";
          const styles = {
            info: { bg: "bg-[#0E173C]/5 border-[#0E173C]/15 text-[#0E173C]", icon: Info, iconColor: "text-[#0E173C]" },
            success: { bg: "bg-[#0E173C]/5 border-[#0E173C]/15 text-[#0E173C]", icon: CheckCircle2, iconColor: "text-[#0E173C]" },
            warning: { bg: "bg-[#0E173C]/5 border-[#0E173C]/15 text-[#0E173C]", icon: AlertTriangle, iconColor: "text-[#0E173C]" },
            tip: { bg: "bg-[#0E173C]/5 border-[#0E173C]/15 text-[#0E173C]", icon: Lightbulb, iconColor: "text-[#0E173C]" }
          }[type] || { bg: "bg-[#0E173C]/5 border-[#0E173C]/15 text-[#0E173C]", icon: Info, iconColor: "text-[#0E173C]" };

          const NoticeIcon = styles.icon;

          return (
            <section key={key} className="w-full">
              <div className="container-custom max-w-7xl">
                <div className={`p-6 sm:p-8 rounded-3xl border ${styles.bg} flex items-start gap-4 shadow-sm`}>
                  <NoticeIcon className={`w-6 h-6 shrink-0 mt-0.5 ${styles.iconColor}`} />
                  <div>
                    {block.noticeTitle && (
                      <h4 className="text-base sm:text-lg font-bold font-heading mb-1.5">
                        {block.noticeTitle}
                      </h4>
                    )}
                    <p className="text-sm sm:text-base leading-relaxed font-body">
                      {block.noticeMessage}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          );
        }

        // 8. VIDEO EMBED BLOCK
        if (block.type === "video" && block.videoUrl) {
          // Convert YouTube standard or Shorts URL to embed URL
          let embedUrl = block.videoUrl;
          if (embedUrl.includes("youtube.com/shorts/")) {
            embedUrl = embedUrl.replace("youtube.com/shorts/", "youtube.com/embed/");
          } else if (embedUrl.includes("watch?v=")) {
            embedUrl = embedUrl.replace("watch?v=", "embed/");
          } else if (embedUrl.includes("youtu.be/")) {
            embedUrl = embedUrl.replace("youtu.be/", "www.youtube.com/embed/");
          }

          return (
            <section key={key} className="w-full py-4">
              <div className="container-custom max-w-5xl">
                {block.heading && (
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-secondary text-center mb-6">
                    {block.heading}
                  </h3>
                )}
                <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900">
                  <iframe
                    src={embedUrl}
                    title={block.heading || "VenturesNodes Video"}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
          );
        }

        // 9. RAW HTML BLOCK
        if (block.type === "raw_html" && block.htmlContent) {
          return (
            <section key={key} className="w-full py-4">
              <div className="container-custom max-w-7xl">
                <div dangerouslySetInnerHTML={{ __html: block.htmlContent }} />
              </div>
            </section>
          );
        }

        return null;
      })}
    </div>
  );
};

