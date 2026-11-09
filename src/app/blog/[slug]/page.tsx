import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/cms";
import { BlogSidebarLeadMagnet } from "@/components/sections/BlogSidebarLeadMagnet";
import { 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  Bookmark, 
  ShieldCheck,
  TrendingUp,
  FileText,
  PhoneCall
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article: any = getBlogPostBySlug(slug);
  if (!article) return { title: "Article Not Found | VenturesNodes" };

  return {
    title: `${article.title || 'Startup Guide'} | VenturesNodes Blog`,
    description: article.excerpt || '',
    openGraph: {
      title: article.title || 'Startup Guide',
      description: article.excerpt || '',
      images: [article.cover_image || "/logo.png"],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title || 'Startup Guide',
      description: article.excerpt || '',
      images: [article.cover_image || "/logo.png"],
    }
  };
}

export function generateStaticParams() {
  const articles = getAllBlogPosts();
  return articles.map((b: any) => ({
    slug: b.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article: any = getBlogPostBySlug(slug);

  if (!article) {
    notFound();
  }

  const allArticles = getAllBlogPosts();
  const relatedArticles = allArticles.filter((a: any) => a.slug !== slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "image": article.cover_image || "https://venturesnodes.com/logo.png",
    "datePublished": article.published_date || "2026-07-15",
    "dateModified": article.published_date || "2026-07-15",
    "author": {
      "@type": "Organization",
      "name": article.author_name || "VenturesNodes Advisory Council"
    },
    "publisher": {
      "@type": "Organization",
      "name": "VenturesNodes",
      "logo": {
        "@type": "ImageObject",
        "url": "https://venturesnodes.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://venturesnodes.com/blog/${slug}`
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800 antialiased selection:bg-primary/20 selection:text-primary">
      <JsonLd data={articleSchema} />

      {/* Top Breadcrumb & Article Header Section */}
      <section className="relative pt-52 sm:pt-56 lg:pt-60 pb-14 md:pb-16 bg-gradient-to-b from-secondary via-[#09102A] to-[#050A1C] text-white overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent pointer-events-none"></div>
        <div className="container-custom relative z-10 max-w-5xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-400 mb-8 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <Link href="/blog" className="hover:text-white transition-colors">Blog & Guides</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="text-primary truncate">{article.category || "Consultancy"}</span>
          </nav>

          {/* Category Pill & Read Time */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/20 text-blue-300 border border-primary/30 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              {article.category || "Government Schemes"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <Clock className="w-3.5 h-3.5 text-primary" />
              {article.read_time || "6 min read"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/10">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              {article.published_date || "2026-07-15"}
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-[1.2] mb-6">
            {article.title}
          </h1>

          {/* Article Excerpt */}
          <p className="text-lg md:text-xl text-slate-300 font-body leading-relaxed max-w-4xl mb-8">
            {article.excerpt}
          </p>

          {/* Author Strip */}
          <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-blue-400 p-[2px] shadow-lg shrink-0">
                <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-white font-bold text-base">
                  VN
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-white font-bold text-sm md:text-base">
                  <span>{article.author_name || "VenturesNodes Advisory Council"}</span>
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {article.author_role || "DPIIT Certified Startup & Grant Specialists"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2 hidden sm:inline-block">Share:</span>
              <a 
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title + ' - ' + `https://venturesnodes.com/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 border border-white/10 flex items-center justify-center transition-all"
                title="Share on WhatsApp"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a 
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://venturesnodes.com/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-blue-500/20 text-slate-300 hover:text-blue-400 border border-white/10 flex items-center justify-center transition-all"
                title="Share on LinkedIn"
              >
                <span className="font-bold text-xs">in</span>
              </a>
              <Link 
                href="/contact"
                className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/25"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout with Sticky Sidebar */}
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Content Area (8 Cols) */}
            <article className="lg:col-span-8">
              {/* Featured Cover Image */}
              {article.cover_image && (
                <div className="mb-10 rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-white">
                  <div className="relative aspect-[16/9] w-full">
                    <img 
                      src={article.cover_image} 
                      alt={article.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {/* Main Prose Content */}
              <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 shadow-sm border border-slate-200/80 article-body">
                <style dangerouslySetInnerHTML={{ __html: `
                  .article-body .lead-text {
                    font-size: 1.2rem;
                    line-height: 1.8;
                    color: #1E293B;
                    font-weight: 500;
                    margin-bottom: 2rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 1px solid #E2E8F0;
                  }
                  .article-body .key-takeaways {
                    background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%);
                    border-left: 5px solid #05A5C7;
                    border-radius: 16px;
                    padding: 24px 28px;
                    margin: 28px 0 36px 0;
                    box-shadow: 0 4px 15px rgba(5, 165, 199, 0.08);
                  }
                  .article-body .key-takeaways h4 {
                    font-size: 1.15rem;
                    font-weight: 800;
                    color: #0369A1;
                    margin-bottom: 14px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                  }
                  .article-body .key-takeaways ul {
                    list-style: none;
                    padding-left: 0;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                  }
                  .article-body .key-takeaways li {
                    position: relative;
                    padding-left: 26px;
                    font-size: 0.95rem;
                    color: #334155;
                    line-height: 1.6;
                  }
                  .article-body .key-takeaways li::before {
                    content: '✓';
                    position: absolute;
                    left: 0;
                    color: #05A5C7;
                    font-weight: 900;
                  }
                  .article-body h2 {
                    font-size: 1.75rem;
                    font-weight: 800;
                    color: #0F172A;
                    margin-top: 40px;
                    margin-bottom: 18px;
                    line-height: 1.3;
                    letter-spacing: -0.02em;
                    padding-bottom: 8px;
                    border-bottom: 2px solid #F1F5F9;
                  }
                  .article-body h3 {
                    font-size: 1.35rem;
                    font-weight: 700;
                    color: #1E293B;
                    margin-top: 28px;
                    margin-bottom: 14px;
                  }
                  .article-body p {
                    font-size: 1.05rem;
                    line-height: 1.85;
                    color: #475569;
                    margin-bottom: 20px;
                  }
                  .article-body .table-responsive {
                    width: 100%;
                    overflow-x: auto;
                    margin: 28px 0;
                    border-radius: 12px;
                    border: 1px solid #E2E8F0;
                  }
                  .article-body table.funding-table {
                    width: 100%;
                    border-collapse: collapse;
                    text-align: left;
                    font-size: 0.95rem;
                  }
                  .article-body table.funding-table th {
                    background: #0F172A;
                    color: #FFFFFF;
                    padding: 14px 18px;
                    font-weight: 700;
                    font-size: 0.88rem;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                  }
                  .article-body table.funding-table td {
                    padding: 14px 18px;
                    border-bottom: 1px solid #E2E8F0;
                    color: #334155;
                  }
                  .article-body table.funding-table tr:last-child td {
                    border-bottom: none;
                  }
                  .article-body table.funding-table tr:hover td {
                    background: #F8FAFC;
                  }
                  .article-body .badge-amount {
                    display: inline-block;
                    padding: 4px 10px;
                    border-radius: 6px;
                    font-weight: 800;
                    background: #DCFCE7;
                    color: #166534;
                    font-size: 0.9rem;
                  }
                  .article-body .styled-list {
                    padding-left: 20px;
                    margin: 20px 0 28px 0;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                  }
                  .article-body .styled-list li {
                    font-size: 1.02rem;
                    line-height: 1.7;
                    color: #334155;
                  }
                  .article-body .styled-numbered-list {
                    padding-left: 24px;
                    margin: 20px 0 28px 0;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                  }
                  .article-body .styled-numbered-list li {
                    font-size: 1.02rem;
                    line-height: 1.7;
                    color: #334155;
                  }
                  .article-body .callout {
                    border-radius: 14px;
                    padding: 20px 24px;
                    margin: 28px 0;
                    font-size: 0.98rem;
                    line-height: 1.7;
                  }
                  .article-body .callout-tip {
                    background: #F0FDF4;
                    border: 1px solid #BBF7D0;
                    border-left: 5px solid #22C55E;
                    color: #166534;
                  }
                  .article-body .callout-warning {
                    background: #FEF2F2;
                    border: 1px solid #FECACA;
                    border-left: 5px solid #EF4444;
                    color: #991B1B;
                  }
                  .article-body .step-card {
                    display: flex;
                    gap: 18px;
                    background: #F8FAFC;
                    border: 1px solid #E2E8F0;
                    border-radius: 16px;
                    padding: 20px;
                    margin-bottom: 16px;
                    transition: transform 0.2s, box-shadow 0.2s;
                  }
                  .article-body .step-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
                    border-color: #05A5C7;
                  }
                  .article-body .step-num {
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: #05A5C7;
                    color: #FFFFFF;
                    font-weight: 800;
                    font-size: 1.1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    shrink: 0;
                  }
                  .article-body .step-body h4 {
                    font-size: 1.1rem;
                    font-weight: 800;
                    color: #0F172A;
                    margin-bottom: 6px;
                  }
                  .article-body .step-body p {
                    margin-bottom: 0;
                    font-size: 0.95rem;
                    color: #64748B;
                    line-height: 1.6;
                  }
                  .article-body .faq-item {
                    background: #F8FAFC;
                    border: 1px solid #E2E8F0;
                    border-radius: 14px;
                    padding: 18px 22px;
                    margin-bottom: 14px;
                  }
                  .article-body .faq-item h5 {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: #0F172A;
                    margin-bottom: 8px;
                  }
                  .article-body .faq-item p {
                    margin-bottom: 0;
                    font-size: 0.95rem;
                    color: #475569;
                  }
                `}} />

                <div dangerouslySetInnerHTML={{ __html: article.content }} />

                {/* Founder Endnote Box */}
                <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-secondary to-[#0C1B2E] text-white shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2 block">
                      Consultant's Advisory Note
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-heading mb-3">
                      Need End-to-End Support for Startup India Seed Fund?
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl">
                      VenturesNodes consultants assist in drafting investor-grade pitch decks, preparing 3-year milestone models, and training founders for Incubator Seed Management Committee (ISMC) interviews.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link 
                        href="/contact" 
                        className="btn-primary inline-flex items-center gap-2 text-sm font-bold px-6 py-3"
                      >
                        Apply with VenturesNodes <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link 
                        href="/eligibility" 
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
                      >
                        Check Grant Eligibility
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Author Bio Card */}
                <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-sky-400 p-[2px] shadow-md shrink-0">
                    <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center text-white font-extrabold text-lg">
                      VN
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading font-bold text-slate-900 text-base sm:text-lg">
                        {article.author_name || "VenturesNodes Advisory Council"}
                      </h4>
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-primary/10 text-primary">Verified</span>
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3">
                      The VenturesNodes Advisory Council brings together legal advisors, scheme consultants, and financial strategists providing dedicated guidance to early-stage founders navigating DPIIT registration, SISFS tranches, MSME subsidies, and seed capital throughout India with complete transparency.
                    </p>
                    <div className="flex items-center gap-4 text-xs font-semibold text-primary">
                      <Link href="/about" className="hover:underline">Meet the Team &rarr;</Link>
                      <Link href="/services" className="hover:underline">Explore 55+ Services &rarr;</Link>
                    </div>
                  </div>
                </div>

                {/* Back to Blog Navigation */}
                <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap justify-between items-center gap-4">
                  <Link 
                    href="/blog" 
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-primary transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to Knowledge Base
                  </Link>
                  <Link 
                    href="/contact" 
                    className="text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    Have Questions? Talk to a Consultant &rarr;
                  </Link>
                </div>
              </div>
            </article>

            {/* Right Sticky Sidebar (4 Cols) */}
            <aside className="lg:col-span-4 space-y-8">
              
              {/* Table of Contents Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 sticky top-28">
                <h3 className="font-heading font-bold text-slate-900 text-base uppercase tracking-wider mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-primary" /> Table of Contents
                </h3>
                <nav className="flex flex-col space-y-2.5 text-sm text-slate-600 font-medium">
                  <a href="#overview" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    1. Overview & Funding Tranches
                  </a>
                  <a href="#eligibility" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    2. Eligibility Criteria
                  </a>
                  <a href="#incubator-selection" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    3. Choosing the Right Incubator
                  </a>
                  <a href="#step-by-step" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    4. Step-by-Step Blueprint
                  </a>
                  <a href="#rejection-reasons" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    5. Common Rejection Reasons
                  </a>
                  <a href="#faq" className="hover:text-primary transition-colors flex items-center gap-2 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span>
                    6. Frequently Asked Questions
                  </a>
                </nav>

                {/* High-Converting Gated Lead Magnet Card */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <BlogSidebarLeadMagnet 
                    category={article.category} 
                    articleTitle={article.title} 
                  />
                </div>

                {/* Direct Consultation Phone Box */}
                <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-center">
                  <div className="text-xs font-semibold text-slate-500 mb-1">Need Immediate Advice?</div>
                  <a 
                    href="tel:+917023149122" 
                    className="text-sm font-bold text-secondary hover:text-primary transition-colors flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-primary" /> +91 70231 49122
                  </a>
                </div>
              </div>

            </aside>
          </div>

          {/* Related Articles Showcase */}
          {relatedArticles.length > 0 && (
            <div className="mt-20 pt-14 border-t border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-primary font-heading font-bold uppercase tracking-widest text-xs">Continue Reading</span>
                  <h3 className="text-2xl md:text-3xl font-bold font-heading text-secondary mt-1">Related Founder Guides</h3>
                </div>
                <Link href="/blog" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                  View All Guides &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedArticles.map((rel: any) => (
                  <Link 
                    key={rel.slug} 
                    href={`/blog/${rel.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-200/80 transition-all p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs text-slate-400 font-medium mb-3">
                        <span className="text-primary font-bold uppercase">{rel.category}</span>
                        <span>•</span>
                        <span>{rel.read_time || "5 min read"}</span>
                      </div>
                      <h4 className="text-lg font-bold font-heading text-secondary group-hover:text-primary transition-colors leading-snug mb-3">
                        {rel.title}
                      </h4>
                      <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary">
                      <span>Read Guide</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
