import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllBlogPosts } from "@/lib/cms";
import { Calendar, Clock, ArrowRight, Sparkles, BookOpen, ShieldCheck, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Startup & MSME Blog | Grants, Schemes & Funding Guides | VenturesNodes",
  description: "Read in-depth guides on Startup India Seed Fund, MSME Udyam registration in Rajasthan, government grants, and pitch deck strategies from VenturesNodes.",
};

export default function BlogPage() {
  const articles: any[] = getAllBlogPosts();
  const featuredArticle: any = articles[0] || null;
  const regularArticles: any[] = articles.slice(1);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "VenturesNodes Startup Blog",
    "description": "Insights on government grants, MSME registration, and startup funding in India.",
    "url": "https://venturesnodes.com/blog"
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800 antialiased">
      <JsonLd data={schema} />

      {/* Hero Header */}
      <section className="relative pt-52 sm:pt-56 lg:pt-60 pb-20 bg-[linear-gradient(135deg,rgba(4,147,177,0.75)_0%,#0E173C_40%,#252122_100%)] text-white overflow-hidden border-b border-[#0493B1]/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none"></div>
        <div className="container-custom relative z-10 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-blue-300 border border-primary/30 mb-6">
            <BookOpen className="w-3.5 h-3.5" /> Founder Knowledge Base
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.15] mb-6">
            Startup Guides, Govt Schemes & <span className="text-primary">Funding Insights</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-body max-w-3xl mx-auto leading-relaxed">
            Actionable, publication-grade intelligence for Indian founders navigating DPIIT recognition, incubator grants, MSME subsidies, and seed capital.
          </p>
        </div>
      </section>

      {/* Featured & All Articles Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-7xl">

          {/* Featured Article Card */}
          {featuredArticle && (
            <div className="mb-16">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-8 h-[2px] bg-primary"></span>
                <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Featured Guide</span>
              </div>

              <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 hover:border-primary/40 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto">
                  <img 
                    src={featuredArticle.cover_image || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop"} 
                    alt={featuredArticle.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                    {featuredArticle.category || "Government Schemes"}
                  </div>
                </div>

                <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-4">
                      <span>{featuredArticle.published_date}</span>
                      <span>•</span>
                      <span>{featuredArticle.read_time || "7 min read"}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-secondary hover:text-primary transition-colors leading-tight mb-4">
                      <Link href={`/blog/${featuredArticle.slug}`}>
                        {featuredArticle.title}
                      </Link>
                    </h2>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>{featuredArticle.author_name || "VenturesNodes Advisory Council"}</span>
                    </div>
                    <Link 
                      href={`/blog/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-secondary transition-colors"
                    >
                      Read Guide <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Regular Articles Grid */}
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold font-heading text-secondary">
              Latest Articles & Insights
            </h3>
            <span className="text-xs text-slate-500 font-medium">{articles.length} Guides Available</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article: any) => (
              <div 
                key={article.slug} 
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 hover:border-primary/30 transition-all duration-300 flex flex-col group"
              >
                <Link href={`/blog/${article.slug}`} className="block relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={article.cover_image || "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop"} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-secondary/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {article.category || "Consultancy"}
                  </div>
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mb-3">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>{article.published_date}</span>
                    <span>•</span>
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>{article.read_time || "5 min read"}</span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-secondary group-hover:text-primary transition-colors leading-snug mb-3">
                    <Link href={`/blog/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500">{article.author_name || "Advisory Council"}</span>
                    <Link 
                      href={`/blog/${article.slug}`}
                      className="text-primary hover:text-secondary inline-flex items-center gap-1 group/btn"
                    >
                      Read More <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Founder Assistance Banner */}
          <div className="mt-20 p-8 md:p-14 rounded-3xl bg-[linear-gradient(135deg,#0493B1_0%,#0E173C_45%,#252122_100%)] text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#0493B1]/30">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">
                Free Startup Consultation
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-3">
                Need Help Applying for Government Grants or MSME Subsidies?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect with our senior funding consultants to structure your pitch deck, ensure 100% compliance, and unlock institutional grants.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/contact" className="btn-primary px-7 py-3.5 text-sm font-bold shadow-lg shadow-primary/25 !rounded-xl">
                Book Consultation &rarr;
              </Link>
              <a 
                href="https://api.whatsapp.com/send?phone=917023149122&text=Hi%20VenturesNodes%2C%20I%20read%20your%20blog%20and%20need%20expert%20guidance%20on%20startup%20grants."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition-all shadow-md shadow-emerald-500/20"
              >
                💬 Chat on WhatsApp
              </a>
              <Link href="/eligibility" className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all">
                Check Eligibility
              </Link>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
